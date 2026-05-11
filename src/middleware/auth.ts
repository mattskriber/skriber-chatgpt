import { Request, Response, NextFunction } from 'express'

declare global {
  namespace Express {
    interface Request {
      skriberUser?: {
        userId: string
        email: string
        plan: string
        apiKey: string
      }
    }
  }
}

/**
 * Validate Skriber API key from Authorization header.
 * 
 * For MVP: validates against a simple key→user mapping.
 * Production: validate against Skriber's user database.
 */
export async function authMiddleware (req: Request, res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization
  if (authHeader == null || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Missing or invalid Authorization header. Use: Bearer <your-skriber-api-key>' })
    return
  }

  const apiKey = authHeader.slice(7)

  // TODO: Replace with actual Skriber user lookup
  // For now, validate format and stub a user
  if (!apiKey.startsWith('skr_') || apiKey.length < 20) {
    res.status(401).json({ error: 'Invalid API key format. Get yours at app.skriber.com/settings/api-keys' })
    return
  }

  // Stub: in production, look up the user from Supabase
  req.skriberUser = {
    userId: 'stub-user-id',
    email: 'doctor@example.com',
    plan: 'professional',
    apiKey
  }

  next()
}
