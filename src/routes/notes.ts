import { Router, Request, Response } from 'express'

export const notesRouter = Router()

// In-memory store for MVP — production would use Supabase
const noteStore = new Map<string, any>()

// Store a generated note (called by note-builder)
export function storeNote (noteId: string, note: any): void {
  noteStore.set(noteId, note)
}

notesRouter.get('/:noteId', async (req: Request, res: Response): Promise<void> => {
  const { noteId } = req.params
  const note = noteStore.get(noteId)

  if (note == null) {
    res.status(404).json({ error: 'Note not found' })
    return
  }

  res.json(note)
})
