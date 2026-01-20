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
const { GoogleGenerativeAI } = require("@google/generative-ai")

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
const gemini_api_key = config.gemini_api_key || ""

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

// Configuración de OpenRouter (para chat general)
// Configuración de Gemini (para chat general)
if (gemini_api_key) {
  console.log("✅ Google Gemini configurado para Chat General")
} else {
  console.warn("⚠️ gemini_api_key no encontrada. Chat General usará fallback.")
}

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

// POST /api/kb-search - búsqueda SOLO en IA-UNETI.md
app.post('/api/kb-search', (req, res) => {
  try {
    const Fuse = require('fuse.js')
    const docs_dir = path.join(__dirname, '..', 'docs')

    // 1. Cargar IA-UNETI.md (Base principal)
    const kb_file = path.join(docs_dir, 'IA-UNETI.md')
    const documents = []

    if (fs.existsSync(kb_file)) {
      const raw = fs.readFileSync(kb_file, 'utf8')
      documents.push({
        id: 'IA-UNETI.md',
        title: 'Documento Principal - IA UNETI',
        text: raw
      })
    }

    // 2. Cargar archivos modulares de kb_es (FAQs, guías prácticas)
    const kb_es_dir = path.join(docs_dir, 'kb_es')
    if (fs.existsSync(kb_es_dir)) {
      const files = fs.readdirSync(kb_es_dir).filter(f => f.endsWith('.md'))
      for (const f of files) {
        const content = fs.readFileSync(path.join(kb_es_dir, f), 'utf8')
        documents.push({
          id: f,
          title: f.replace('.md', '').replace(/_/g, ' ').toUpperCase(),
          text: content
        })
      }
    }

    if (documents.length === 0) {
      console.warn('⚠️ No se encontraron documentos de conocimiento (.md)')
      return res.json([])
    }

    const fuse = new Fuse(documents, {
      keys: ['title', 'text'],
      includeScore: true,
      threshold: 0.4
    })

    const q = String(req.body?.q || '')
    const limit = Number(req.body?.limit || 3)
    if (!q) return res.json([])

    const results = fuse.search(q, { limit }).map(r => ({
      title: r.item.title,
      snippet: r.item.text.substring(0, 300).replace(/\n/g, ' '),
      path: r.item.id,
      score: 1 - (r.score || 0)
    }))

    return res.json(results)
  } catch (error) {
    console.error('Error en /api/kb-search:', error)
    return res.status(500).json({ error: 'Error interno en KB search' })
  }
})

/**
 * POST /api/chat-general
 * Chat general abierto usando OpenRouter AI - Responde a cualquier pregunta
 * Body:
 * - text: string (pregunta del usuario)
 * - history?: array (historial de conversación para contexto)
 */
/**
 * POST /api/chat-general
 * Chat general abierto usando Google Gemini (Direct API)
 * Body:
 * - text: string (pregunta del usuario)
 * - history?: array (historial de conversación para contexto)
 */
app.post("/api/chat-general", async (req, res) => {
  try {
    const text = String(req.body?.text || "").trim()
    const history = req.body?.history || []

    if (!text) {
      return res.status(400).json({ error: "Falta 'text' en el body" })
    }

    if (!gemini_api_key) {
      return res.json({
        reply: "El Chat General no está configurado (Falta gemini_api_key en config.json).",
        source: "fallback"
      })
    }

    const genAI = new GoogleGenerativeAI(gemini_api_key);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Preparar historial para Gemini (role user/model)
    const chatHistory = history.map(msg => ({
      role: (msg.role === 'assistant' || msg.role === 'ai') ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    const chat = model.startChat({
      history: chatHistory,
      generationConfig: {
        maxOutputTokens: 800,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage(text);
    const response = await result.response;
    const reply = response.text();

    // Log (opcional)
    console.log(`Gemini respondió (${reply.length} chars)`)

    return res.json({
      reply: reply,
      source: "gemini",
      model: "gemini-pro"
    })

  } catch (error) {
    console.error("Error en /api/chat-general (Gemini):", error)
    return res.status(500).json({
      error: "Error interno consultando Gemini",
      details: error.message
    })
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

