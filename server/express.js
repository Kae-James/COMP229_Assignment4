import express from 'express'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

import userRoutes from './routes/user.routes.js'
import authRoutes from './routes/auth.routes.js'
import contactRoutes from './routes/contact.routes.js'
import projectRoutes from './routes/project.routes.js'
import qualificationRoutes from './routes/qualification.routes.js'

const app = express()

// 1. Middleware
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(compress())
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors())

// 2. Routes
app.use('/', userRoutes)
app.use('/', authRoutes)
app.use('/', contactRoutes)
app.use('/', projectRoutes)
app.use('/', qualificationRoutes)

// API health check
app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to My Portfolio application.' })
})

// Serve the built React app (after "npm run build" in /client) so one port runs everything
// (found relative to this file, so it works no matter which folder the server is started from)
const distDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'client', 'dist')
if (fs.existsSync(distDir)) {
  // Performance: Vite puts a content hash in every file name under /assets,
  // so those files can be cached by the browser for a year. index.html is never cached
  // so a new deployment shows up on the next refresh.
  app.use('/assets', express.static(path.join(distDir, 'assets'), { maxAge: '1y', immutable: true }))
  app.use(express.static(distDir, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('index.html')) res.setHeader('Cache-Control', 'no-cache')
    }
  }))
  app.get(/^\/(?!api|auth).*/, (req, res) => {
    res.setHeader('Cache-Control', 'no-cache')
    res.sendFile(path.join(distDir, 'index.html'))
  })
} else {
  app.get('/', (req, res) => res.json({ message: 'Welcome to My Portfolio application.' }))
}

// 3. Error handler
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    res.status(401).json({ error: err.name + ': ' + err.message })
  } else if (err) {
    res.status(400).json({ error: err.name + ': ' + err.message })
    console.log(err)
  }
})

export default app
