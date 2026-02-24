import { Link } from 'react-router-dom'
import { IconArrowRight } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { FlavorCards } from '@/components/flavors/FlavorCards'
import { BuilderForm } from '@/components/builder/BuilderForm'
import { ChatSidebar } from '@/components/chat/ChatSidebar'
import { useTerms } from '@/context/TermsContext'
import { validateTerms } from '@/lib/validation'

export function BuilderPage() {
  const { terms } = useTerms()
  const errors = validateTerms(terms)

  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-6 py-6">
          {/* Hero */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-primary">PIL Terms Generator</h1>
            <p className="mt-1 text-sm text-secondary">
              Configure Programmable IP License terms for Story Protocol.
              Start from a preset or build your own.
            </p>
          </div>

          {/* Flavor cards */}
          <div className="mb-6">
            <p className="mb-2 text-xs font-medium text-muted uppercase tracking-wide">
              Presets
            </p>
            <FlavorCards />
          </div>

          {/* Builder form */}
          <BuilderForm />

          {/* Codegen button */}
          <div className="mt-6 flex items-center justify-between rounded-sm border border-border bg-bg-1 p-4">
            <div>
              <p className="text-sm font-medium text-primary">Ready to generate?</p>
              <p className="text-xs text-muted">
                {errors.length > 0
                  ? `${errors.length} validation error${errors.length > 1 ? 's' : ''} remaining`
                  : 'No validation errors — your terms are valid.'}
              </p>
            </div>
            <Link to="/codegen">
              <Button>
                Generate Code <IconArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Chat sidebar */}
      <div className="w-80 shrink-0">
        <ChatSidebar />
      </div>
    </div>
  )
}
