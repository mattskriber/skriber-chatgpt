import { Router, Request, Response } from 'express'
import { generateNote } from '../services/note-builder'
import { detectPHI } from '../utils/phi-scrub'

export const dictateRouter = Router()

dictateRouter.post('/', async (req: Request, res: Response): Promise<void> => {
  const { dictation, templateId, visitType, language } = req.body

  if (dictation == null || typeof dictation !== 'string' || dictation.trim().length === 0) {
    res.status(400).json({ error: 'dictation is required and must be a non-empty string' })
    return
  }

  if (dictation.length > 10000) {
    res.status(400).json({ error: 'dictation too long. Maximum 10,000 characters.' })
    return
  }

  // PHI detection
  const phiResult = detectPHI(dictation)
  if (phiResult.detected) {
    res.status(400).json({
      error: 'Potential PHI detected in your dictation. Please remove patient-identifying information and try again.',
      hints: phiResult.hints
    })
    return
  }

  try {
    const note = await generateNote({
      dictation,
      templateId: templateId ?? 1, // Default to SOAP
      visitType,
      language: language ?? 'en',
      userId: req.skriberUser!.userId
    })

    res.json(note)
  } catch (error) {
    console.error('Note generation error:', error)
    res.status(500).json({ error: 'Failed to generate note. Please try again.' })
  }
})
