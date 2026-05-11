import { randomUUID } from 'crypto'
import { storeNote } from '../routes/notes'
import { callSkriberSummarize } from './skriber-api'

interface GenerateNoteParams {
  dictation: string
  templateId: number
  visitType?: string
  language?: string
  userId: string
}

interface NoteSection {
  title: string
  content: string
  format: 'text' | 'json'
}

interface GeneratedNote {
  noteId: string
  template: string
  sections: NoteSection[]
  summary: string
  icd10Codes: Array<{ code: string; description: string }>
  createdAt: string
}

export async function generateNote (params: GenerateNoteParams): Promise<GeneratedNote> {
  const { dictation, templateId, userId } = params
  const noteId = `chatgpt-${randomUUID()}`

  // For MVP: Call Skriber's summarize Lambda with the dictation as transcript
  // In production: This would use the build-template-prompt function with the template
  // and call OpenAI directly, same pipeline as audio visits

  const templateName = getTemplateName(templateId)

  // TODO: Wire to actual Skriber summarize pipeline
  // For now, return a structured placeholder that proves the API works
  const note: GeneratedNote = {
    noteId,
    template: templateName,
    sections: [
      {
        title: 'Subjective',
        content: `[MVP placeholder] Dictation received: "${dictation.substring(0, 200)}..." — Wire to Skriber summarize pipeline for actual output.`,
        format: 'text'
      },
      {
        title: 'Objective',
        content: '[MVP placeholder] Physical exam findings would be extracted here.',
        format: 'text'
      },
      {
        title: 'Assessment & Plan',
        content: '[MVP placeholder] ICD-10 codes and plan items would be extracted here.',
        format: 'text'
      }
    ],
    summary: 'Note generated from ChatGPT dictation (MVP — not yet connected to summarize pipeline)',
    icd10Codes: [],
    createdAt: new Date().toISOString()
  }

  // Store for retrieval
  storeNote(noteId, note)

  return note
}

function getTemplateName (templateId: number): string {
  const names: Record<number, string> = {
    1: 'SOAP Note',
    2: 'H&P Note',
    3: 'Progress Note'
  }
  return names[templateId] ?? 'Custom Template'
}
