/**
 * Client for Skriber's backend APIs.
 * 
 * This service connects to the existing Skriber infrastructure:
 * - Supabase for user/template/recording data
 * - Summarize Lambda for note generation
 * - Template prompt builder
 */

interface SkriberConfig {
  supabaseUrl: string
  supabaseKey: string
  summarizeFunctionName: string
  buildTemplatePromptFunctionName: string
}

const config: SkriberConfig = {
  supabaseUrl: process.env.SUPABASE_APP_URL ?? '',
  supabaseKey: process.env.SUPABASE_APP_KEY ?? '',
  summarizeFunctionName: process.env.SUMMARIZE_FUNCTION_NAME ?? 'skriber-transcription-service-prd-summarize-hook',
  buildTemplatePromptFunctionName: process.env.BUILD_TEMPLATE_PROMPT_FUNCTION ?? 'build-template-prompt'
}

/**
 * Call Skriber's summarize pipeline with a text dictation as input.
 * 
 * This would:
 * 1. Build the template prompt using the user's template
 * 2. Send the dictation text as the "transcript" 
 * 3. Get back structured sections
 */
export async function callSkriberSummarize (params: {
  transcript: string
  templateId: number
  userId: string
}): Promise<any> {
  // TODO: Implement the actual pipeline call
  // 1. Fetch template sections from Supabase (templates.template-sections)
  // 2. Build prompt via build-template-prompt Supabase function
  // 3. Call OpenAI with the template prompt + transcript
  // 4. Parse the response into structured sections
  // 
  // This is the same flow as the audio visit pipeline,
  // just with a text input instead of a Deepgram transcript.
  
  throw new Error('Not implemented — wire to Skriber summarize pipeline')
}

/**
 * Validate an API key against Skriber's user database.
 */
export async function validateApiKey (apiKey: string): Promise<{
  valid: boolean
  userId?: string
  email?: string
  plan?: string
}> {
  // TODO: Query Supabase for API key → user mapping
  // Could be a dedicated api_keys table or stored in user metadata
  
  if (!apiKey.startsWith('skr_')) {
    return { valid: false }
  }

  return {
    valid: true,
    userId: 'stub',
    email: 'stub@skriber.com',
    plan: 'professional'
  }
}
