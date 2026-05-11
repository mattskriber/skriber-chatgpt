import { Request, Response, NextFunction } from 'express'

// Simple in-memory rate limiter per API key
const requestCounts = new Map<string, { count: number, resetAt: number }>()

const WINDOW_MS = 60 * 1000 // 1 minute
const MAX_REQUESTS = 20 // 20 requests per minute

export function rateLimitMiddleware (req: Request, res: Response, next: NextFunction): void {
  const key = req.skriberUser?.apiKey ?? 'anonymous'
  const now = Date.now()

  const record = requestCounts.get(key)
  if (record == null || now > record.resetAt) {
    requestCounts.set(key, { count: 1, resetAt: now + WINDOW_MS })
    next()
    return
  }

  if (record.count >= MAX_REQUESTS) {
    res.status(429).json({
      error: 'Rate limit exceeded. Please wait a moment before trying again.',
      retryAfter: Math.ceil((record.resetAt - now) / 1000)
    })
    return
  }

  record.count++
  next()
}
