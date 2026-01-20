const path = require('path')
const fs = require('fs')
const Fuse = require('fuse.js')

const docs_dir = path.join(__dirname, '..', '..', 'docs', 'kb_es')
if (!fs.existsSync(docs_dir)) {
  console.error('No docs/kb_es folder found at', docs_dir)
  process.exit(1)
}

const files = fs.readdirSync(docs_dir).filter(f => f.endsWith('.md'))
const docs = files.map(f => {
  const raw = fs.readFileSync(path.join(docs_dir, f), 'utf8')
  const title_match = raw.match(/^#\s*(.*)/m)
  const title = title_match ? title_match[1].trim() : f
  return { id: f, title, text: raw }
})

const fuse = new Fuse(docs, { keys: ['title', 'text'], includeScore: true, threshold: 0.4 })

const queries = [
  'ingeniería de instrucciones',
  '¿Cómo ejecuto el proyecto localmente?',
  'entrega proyecto',
]

queries.forEach(q => {
  console.log('\n=== Query:', q)
  const res = fuse.search(q, { limit: 3 })
  res.forEach(r => {
    console.log('- ', r.item.id, 'score:', (1 - (r.score || 0)).toFixed(2))
    console.log('  snippet:', r.item.text.substring(0, 200).replace(/\n/g, ' '))
  })
})
