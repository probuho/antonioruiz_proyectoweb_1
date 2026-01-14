/**
 * server.js
 *
 * Backend mínimo (Node.js + Express) para consultar Dialogflow ES de forma segura.
 *
 * IMPORTANTE:
 * - NO uses el JSON de la cuenta de servicio en el frontend.
 * - Este backend es el que habla con Dialogflow.
 *
 * Configuración:
 * - Copia node_backend/config_example.json -> node_backend/config.json
 * - Ajusta "google_application_credentials" a la ruta del JSON
 */

const fs = require("fs")
const path = require("path")
const express = require("express")
const cors = require("cors")
const dialogflow = require("@google-cloud/dialogflow")

// ============================================
// Cargar configuración (sin inventar valores)
// ============================================

function load_config() {
  const config_path = path.join(__dirname, "config.json")

  if (!fs.existsSync(config_path)) {
    throw new Error(
      "Falta node_backend/config.json. Crea una copia desde node_backend/config_example.json"
    )
  }

  const raw = fs.readFileSync(config_path, "utf8")
  return JSON.parse(raw)
}

const config = load_config()

// Variables esperadas en config.json
const port = Number(config.port || 3001)
const dialogflow_project_id = config.dialogflow_project_id
const google_application_credentials = config.google_application_credentials

if (!dialogflow_project_id) {
  throw new Error('Falta "dialogflow_project_id" en node_backend/config.json')
}

if (!google_application_credentials) {
  throw new Error(
    'Falta "google_application_credentials" en node_backend/config.json'
  )
}

// Ruta absoluta al JSON (para Windows/Linux/macOS)
const credentials_path = path.isAbsolute(google_application_credentials)
  ? google_application_credentials
  : path.join(__dirname, google_application_credentials)

if (!fs.existsSync(credentials_path)) {
  throw new Error(
    `No se encontró el archivo de credenciales en: ${credentials_path}`
  )
}

// Google client libraries usan esta variable de entorno
process.env.GOOGLE_APPLICATION_CREDENTIALS = credentials_path

// ============================================
// App Express
// ============================================

const app = express()

// Permitir llamadas desde el frontend (archivos locales o servidor local)
app.use(cors())
app.use(express.json({ limit: "256kb" }))

// Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ ok: true })
})

// Ruta raíz informativa para evitar 'Cannot GET /' y facilitar verificación
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Dialogflow proxy activo', health: '/api/health' })
})

// POST /api/kb-search - búsqueda simple en `docs/kb_es/` usando Fuse.js
app.post('/api/kb-search', (req, res) => {
  try {
    const Fuse = require('fuse.js')
    const docs_dir = path.join(__dirname, '..', 'docs', 'kb_es')
    if (!fs.existsSync(docs_dir)) return res.json([])

    const files = fs.readdirSync(docs_dir).filter(f => f.endsWith('.md'))
    const docs = files.map(f => {
      const raw = fs.readFileSync(path.join(docs_dir, f), 'utf8')
      const title_match = raw.match(/^#\s*(.*)/m)
      const title = title_match ? title_match[1].trim() : f
      return { id: f, title, text: raw }
    })

    const fuse = new Fuse(docs, { keys: ['title', 'text'], includeScore: true, threshold: 0.4 })
    const q = String(req.body?.q || '')
    const limit = Number(req.body?.limit || 3)
    if (!q) return res.json([])

    const results = fuse.search(q, { limit }).map(r => ({ title: r.item.title, snippet: r.item.text.substring(0, 300).replace(/\n/g, ' '), path: r.item.id, score: 1 - (r.score || 0) }))
    return res.json(results)
  } catch (error) {
    console.error('Error en /api/kb-search:', error)
    return res.status(500).json({ error: 'Error interno en KB search' })
  }
})

/**
 * POST /api/chat
 * Body:
 * - text: string (pregunta del usuario)
 * - session_id?: string (opcional; si no viene, se genera en el cliente)
 */
app.post("/api/chat", async (req, res) => {
  try {
    const text = String(req.body?.text || "").trim()
    const session_id = String(req.body?.session_id || "").trim()

    if (!text) {
      return res.status(400).json({ error: "Falta 'text' en el body" })
    }

    // Dialogflow ES: SessionsClient + detectIntent
    const sessions_client = new dialogflow.SessionsClient()

    const safe_session_id =
      session_id || `web_${Date.now()}_${Math.floor(Math.random() * 100000)}`

    const session_path = sessions_client.projectAgentSessionPath(
      dialogflow_project_id,
      safe_session_id
    )

    const request = {
      session: session_path,
      queryInput: {
        text: {
          text,
          // Idioma: tú ya lo tienes en español en Dialogflow, así que lo fijamos a "es"
          languageCode: "es",
        },
      },
    }

    const responses = await sessions_client.detectIntent(request)
    const result = responses?.[0]?.queryResult

    const fulfillment_text = result?.fulfillmentText || ""

    const confidence = Number(result?.intentDetectionConfidence || 0)
    const intent_name = String(result?.intent?.displayName || "").trim()

    // Registrar telemetría básica en node_backend/logs/qa_log.jsonl
    try {
      const logs_dir = path.join(__dirname, 'logs')
      if (!fs.existsSync(logs_dir)) fs.mkdirSync(logs_dir)
      const log_path = path.join(logs_dir, 'qa_log.jsonl')
      const log_entry = {
        timestamp: new Date().toISOString(),
        question: text,
        attempts: ['dialogflow'],
        chosen_source: 'dialogflow',
        intent: intent_name,
        confidence: confidence,
        response_text: fulfillment_text,
      }
      fs.appendFileSync(log_path, JSON.stringify(log_entry) + '\n')
    } catch (e) {
      console.error('No se pudo escribir el log de QA:', e)
    }

    return res.json({
      reply: fulfillment_text,
      session_id: safe_session_id,
      confidence: confidence,
      intent: intent_name,
    })
  } catch (error) {
    console.error("Error en /api/chat:", error)
    return res.status(500).json({
      error: "Error interno consultando Dialogflow",
    })
  }
})

app.listen(port, () => {
  console.log(`Dialogflow proxy activo en http://localhost:${port}`)
  console.log(`Health: http://localhost:${port}/api/health`)
})

