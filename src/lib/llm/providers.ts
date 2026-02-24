/**
 * LLM Provider definitions and API call logic.
 * All calls happen directly from the browser — no server proxy.
 */

export interface LLMProvider {
  id: string
  name: string
  models: string[]
  defaultModel: string
}

export const PROVIDERS: LLMProvider[] = [
  {
    id: 'anthropic',
    name: 'Claude (Anthropic)',
    models: ['claude-sonnet-4-20250514', 'claude-haiku-4-5-20251001'],
    defaultModel: 'claude-sonnet-4-20250514',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4.1-nano'],
    defaultModel: 'gpt-4o-mini',
  },
  {
    id: 'google',
    name: 'Google (Gemini)',
    models: ['gemini-2.0-flash', 'gemini-2.5-flash-preview-05-20'],
    defaultModel: 'gemini-2.0-flash',
  },
]

export interface LLMConfig {
  providerId: string
  apiKey: string
  model: string
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

/**
 * Send a chat completion request to the selected provider.
 * Returns the assistant's response text.
 */
export async function chatCompletion(
  config: LLMConfig,
  messages: ChatMessage[],
): Promise<string> {
  switch (config.providerId) {
    case 'anthropic':
      return callAnthropic(config, messages)
    case 'openai':
      return callOpenAI(config, messages)
    case 'google':
      return callGoogle(config, messages)
    default:
      throw new Error(`Unknown provider: ${config.providerId}`)
  }
}

async function callAnthropic(config: LLMConfig, messages: ChatMessage[]): Promise<string> {
  const systemMessages = messages.filter((m) => m.role === 'system')
  const nonSystemMessages = messages.filter((m) => m.role !== 'system')

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': config.apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: config.model,
      max_tokens: 1024,
      system: systemMessages.map((m) => m.content).join('\n\n'),
      messages: nonSystemMessages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Anthropic API error: ${res.status} — ${err}`)
  }

  const data = await res.json()
  return data.content?.[0]?.text ?? ''
}

async function callOpenAI(config: LLMConfig, messages: ChatMessage[]): Promise<string> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
      max_tokens: 1024,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`OpenAI API error: ${res.status} — ${err}`)
  }

  const data = await res.json()
  return data.choices?.[0]?.message?.content ?? ''
}

async function callGoogle(config: LLMConfig, messages: ChatMessage[]): Promise<string> {
  const systemInstruction = messages
    .filter((m) => m.role === 'system')
    .map((m) => m.content)
    .join('\n\n')

  const contents = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }))

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${config.model}:generateContent?key=${config.apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: systemInstruction
          ? { parts: [{ text: systemInstruction }] }
          : undefined,
        contents,
        generationConfig: { maxOutputTokens: 1024 },
      }),
    },
  )

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Google API error: ${res.status} — ${err}`)
  }

  const data = await res.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? ''
}
