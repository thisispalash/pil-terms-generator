import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TermSectionProps {
  title: string
  description?: string
  children: ReactNode
  className?: string
  collapsed?: boolean
}

export function TermSection({ title, description, children, className, collapsed }: TermSectionProps) {
  return (
    <div className={cn('rounded-sm border border-border bg-bg-0 p-4', className)}>
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-primary">{title}</h3>
        {description && (
          <p className="mt-0.5 text-xs text-muted">{description}</p>
        )}
      </div>
      {collapsed ? (
        <p className="text-xs text-muted italic">
          Enable the parent toggle to configure these settings.
        </p>
      ) : (
        <div className="space-y-3">{children}</div>
      )}
    </div>
  )
}
