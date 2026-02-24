import { useState, useRef, useEffect } from 'react'
import { IconSend, IconMessageCircle } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useTerms } from '@/context/TermsContext'
import { chatCompletion, type ChatMessage, type LLMConfig } from '@/lib/llm/providers'
import { buildSystemPrompt } from '@/lib/llm/system-prompt'
import { ChatSettings } from './ChatSettings'

export function ChatSidebar() {
  const { terms } = useTerms()
  const [config, setConfig] = useState<LLMConfig | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [collapsed, setCollapsed] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || !config) return

    const userMessage: ChatMessage = { role: 'user', content: input.trim() }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const systemPrompt = buildSystemPrompt(terms)
      const allMessages: ChatMessage[] = [
        { role: 'system', content: systemPrompt },
        ...updatedMessages,
      ]

      const response = await chatCompletion(config, allMessages)
      setMessages([...updatedMessages, { role: 'assistant', content: response }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get response')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (collapsed) {
    return (
      <div className="fixed right-4 bottom-4 z-40">
        <Button
          size="icon"
          onClick={() => setCollapsed(false)}
          className="h-10 w-10 rounded-full shadow-lg"
        >
          <IconMessageCircle size={20} />
        </Button>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col border-l border-border bg-bg-0">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <p className="text-xs font-semibold text-primary">PIL Assistant</p>
        <div className="flex items-center gap-1">
          <ChatSettings config={config} onConfigChange={setConfig} />
          <Button variant="ghost" size="sm" onClick={() => setCollapsed(true)} className="text-xs">
            Collapse
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.length === 0 && (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <IconMessageCircle size={32} className="mx-auto mb-2 text-muted" />
              <p className="text-xs text-muted">
                {config
                  ? 'Ask about PIL terms, licensing strategies, or get help configuring your license.'
                  : 'Configure your LLM provider to start chatting.'}
              </p>
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`rounded-sm px-3 py-2 text-xs leading-relaxed ${
              msg.role === 'user'
                ? 'ml-4 bg-bg-1 text-primary'
                : 'mr-4 bg-bg-2 text-secondary'
            }`}
          >
            <p className="mb-0.5 text-[10px] font-semibold text-muted">
              {msg.role === 'user' ? 'You' : 'Assistant'}
            </p>
            <div className="whitespace-pre-wrap">{msg.content}</div>
          </div>
        ))}

        {loading && (
          <div className="mr-4 rounded-sm bg-bg-2 px-3 py-2 text-xs text-muted">
            Thinking...
          </div>
        )}

        {error && (
          <div className="rounded-sm border border-destructive bg-bg-1 px-3 py-2 text-xs text-destructive">
            {error}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-border p-3">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={config ? 'Ask about PIL terms...' : 'Set up LLM provider first'}
            disabled={!config || loading}
            className="min-h-[36px] max-h-[100px] resize-none text-xs"
            rows={1}
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!config || !input.trim() || loading}
            className="shrink-0"
          >
            <IconSend size={14} />
          </Button>
        </div>
      </div>
    </div>
  )
}
