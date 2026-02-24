import { useState, useEffect } from 'react'
import { IconSettings, IconX } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { PROVIDERS, type LLMConfig } from '@/lib/llm/providers'
import { loadLLMConfig, saveLLMConfig, clearLLMConfig } from '@/lib/llm/storage'

interface ChatSettingsProps {
  config: LLMConfig | null
  onConfigChange: (config: LLMConfig | null) => void
}

export function ChatSettings({ config, onConfigChange }: ChatSettingsProps) {
  const [open, setOpen] = useState(false)
  const [providerId, setProviderId] = useState(config?.providerId ?? 'anthropic')
  const [apiKey, setApiKey] = useState(config?.apiKey ?? '')
  const [model, setModel] = useState(config?.model ?? '')

  const selectedProvider = PROVIDERS.find((p) => p.id === providerId)

  useEffect(() => {
    if (!config) {
      loadLLMConfig().then((saved) => {
        if (saved) {
          onConfigChange(saved)
          setProviderId(saved.providerId)
          setApiKey(saved.apiKey)
          setModel(saved.model)
        }
      })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (selectedProvider && !selectedProvider.models.includes(model)) {
      setModel(selectedProvider.defaultModel)
    }
  }, [providerId]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSave = async () => {
    const newConfig: LLMConfig = {
      providerId,
      apiKey,
      model: model || selectedProvider?.defaultModel || '',
    }
    await saveLLMConfig(newConfig)
    onConfigChange(newConfig)
    setOpen(false)
  }

  const handleClear = async () => {
    await clearLLMConfig()
    onConfigChange(null)
    setApiKey('')
    setOpen(false)
  }

  if (!open) {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(true)}
        className="shrink-0"
        aria-label="Chat settings"
      >
        <IconSettings size={16} />
      </Button>
    )
  }

  return (
    <div className="rounded-sm border border-border bg-bg-1 p-3 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-primary">LLM Settings</p>
        <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
          <IconX size={14} />
        </Button>
      </div>

      <div className="space-y-2">
        <div>
          <Label className="text-xs">Provider</Label>
          <Select value={providerId} onChange={(e) => setProviderId(e.target.value)}>
            {PROVIDERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label className="text-xs">Model</Label>
          <Select value={model} onChange={(e) => setModel(e.target.value)}>
            {selectedProvider?.models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label className="text-xs">API Key</Label>
          <Input
            type="password"
            placeholder="sk-..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="font-mono text-xs"
          />
          <p className="mt-1 text-[10px] text-muted">Stored in IndexedDB. Never sent to our servers.</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button size="sm" onClick={handleSave} disabled={!apiKey}>
          Save
        </Button>
        {config && (
          <Button size="sm" variant="outline" onClick={handleClear}>
            Clear
          </Button>
        )}
      </div>
    </div>
  )
}
