import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import nodemailer from 'nodemailer'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 1))
app.use(helmet())
app.use(express.json({ limit: '16kb' }))

const PORT = Number(process.env.PORT || 2027)
const CONTACT_TO = process.env.CONTACT_TO_EMAIL || 'info@krasspro.com'

function smtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.SMTP_FROM
  )
}

let transporter = null
function getTransporter() {
  if (transporter) return transporter
  if (!smtpConfigured()) return null
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
  return transporter
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const SERVICES = ['Residential', 'Commercial', 'Infrastructure', 'Other']

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}
function hasControlChars(v) {
  return /[\r\n\x00-\x1f\x7f]/.test(v)
}

// in-memory rate limit
const rateMap = new Map()
const RATE_WINDOW = 15 * 60 * 1000
const RATE_MAX = 5
setInterval(() => {
  const now = Date.now()
  for (const [ip, arr] of rateMap) {
    const fresh = arr.filter((t) => now - t < RATE_WINDOW)
    if (fresh.length === 0) rateMap.delete(ip)
    else rateMap.set(ip, fresh)
  }
}, 5 * 60 * 1000).unref()

function rateLimit(ip) {
  const now = Date.now()
  const arr = (rateMap.get(ip) || []).filter((t) => now - t < RATE_WINDOW)
  if (arr.length >= RATE_MAX) {
    rateMap.set(ip, arr)
    return false
  }
  arr.push(now)
  rateMap.set(ip, arr)
  return true
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/contact', async (req, res) => {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown'
  if (!rateLimit(ip)) {
    return res.status(429).json({ message: 'Too many requests. Please try again later.' })
  }

  const body = req.body || {}
  const website = typeof body.website === 'string' ? body.website.trim() : ''
  if (website !== '') {
    return res.status(200).json({ ok: true })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
  // service field ignored if sent
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || name.length > 100 || hasControlChars(name)) return res.status(400).json({ message: 'Please enter a valid name (max 100 characters).' })
  if (!email || email.length > 254 || !isValidEmail(email) || hasControlChars(email)) return res.status(400).json({ message: 'Please enter a valid email address.' })
  if (phone && (phone.length > 30 || !/^[0-9+\s\-()]+$/.test(phone) || hasControlChars(phone))) return res.status(400).json({ message: 'Please enter a valid phone number.' })

  if (!message || message.length < 10 || message.length > 3000) return res.status(400).json({ message: 'Message must be between 10 and 3000 characters.' })

  if (!smtpConfigured()) {
    console.error('SMTP configuration incomplete. Check environment variables.')
    return res.status(500).json({ message: 'Something went wrong. Please try again later.' })
  }

  const subjectName = name.replace(/[\r\n]+/g, ' ').slice(0, 100)
  const subject = `New message from krasspro.com: ${subjectName}`
  const html = `
    <h2>New contact form message</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || '-')}</p>

    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
  `
  const text = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\n\nMessage:\n${message}`

  try {
    const t = getTransporter()
    await t.sendMail({
      from: process.env.SMTP_FROM,
      to: CONTACT_TO,
      replyTo: email,
      subject,
      text,
      html,
    })
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('SMTP send failed:', err)
    return res.status(500).json({ message: 'Something went wrong. Please try again later.' })
  }
})

// production static + SPA fallback
const distPath = path.join(ROOT, 'frontend', 'dist')
app.use('/assets', express.static(path.join(distPath, 'assets'), { maxAge: '1y', immutable: true }))
app.use(express.static(distPath, { maxAge: 0 }))
app.use('/api', (_req, res) => res.status(404).json({ message: 'Not found' }))
app.get(/^\/(?!api).*/, (_req, res) => {
  res.set('Cache-Control', 'no-store')
  res.sendFile(path.join(distPath, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Krass Pro backend listening on port ${PORT}`)
})
