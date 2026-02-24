/**
 * Persist LLM config in IndexedDB so it survives browser reloads.
 */

import { get, set, del } from 'idb-keyval'
import type { LLMConfig } from './providers'

const KEY = 'pil-llm-config'

export async function loadLLMConfig(): Promise<LLMConfig | null> {
  try {
    const config = await get<LLMConfig>(KEY)
    return config ?? null
  } catch {
    return null
  }
}

export async function saveLLMConfig(config: LLMConfig): Promise<void> {
  await set(KEY, config)
}

export async function clearLLMConfig(): Promise<void> {
  await del(KEY)
}
