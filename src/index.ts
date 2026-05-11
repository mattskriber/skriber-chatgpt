import express from 'express'
import cors from 'cors'
import { dictateRouter } from './routes/dictate'
import { templatesRouter } from './routes/templates'
import { notesRouter } from './routes/notes'
import { authMiddleware } from './middleware/auth'
import { rateLimitMiddleware } from './middleware/rate-limit'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json({ limit: '100kb' }))

// Health check (no auth required)
app.get('/api/health', (_req, res) => {
  res.json({ status: 'healthy', version: '1.0.0' })
})

// OpenAPI schema (no auth required — ChatGPT fetches this)
app.get('/openapi.yaml', (_req, res) => {
  res.sendFile('openapi.yaml', { root: process.cwd() })
})

// Authenticated routes
app.use('/api', authMiddleware, rateLimitMiddleware)
app.use('/api/dictate', dictateRouter)
app.use('/api/templates', templatesRouter)
app.use('/api/notes', notesRouter)

app.listen(PORT, () => {
  console.log(`Skriber ChatGPT API running on port ${PORT}`)
})

export default app
