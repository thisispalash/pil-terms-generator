import { IconInfoCircle } from '@tabler/icons-react'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Tooltip } from '@/components/ui/tooltip'
import { Label } from '@/components/ui/label'
import type { TermFieldMeta, ContentStandard } from '@/lib/pil-terms'

const ALL_CONTENT_STANDARDS: ContentStandard[] = [
  'No-Hate',
  'Suitable-for-All-Ages',
  'No-Drugs-or-Weapons',
  'No-Pornography',
]

interface TermFieldProps {
  meta: TermFieldMeta
  value: unknown
  onChange: (value: unknown) => void
  error?: string
  disabled?: boolean
}

export function TermField({ meta, value, onChange, error, disabled }: TermFieldProps) {
  return (
    <div className="flex items-start gap-3 py-1.5">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <Label className="text-sm font-medium text-primary">{meta.label}</Label>
          <Tooltip content={meta.description}>
            <IconInfoCircle size={14} className="text-muted shrink-0 cursor-help" />
          </Tooltip>
        </div>
        {error && <p className="mt-0.5 text-xs text-destructive">{error}</p>}
      </div>

      <div className="shrink-0">
        {meta.type === 'boolean' && (
          <Switch
            checked={value as boolean}
            onCheckedChange={(v) => onChange(v)}
            disabled={disabled}
          />
        )}

        {meta.type === 'address' && (
          <Input
            className="w-64 font-mono text-xs"
            placeholder="0x..."
            value={(value as string) || ''}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
          />
        )}

        {meta.type === 'bigint' && (
          <Input
            className="w-40 font-mono text-xs"
            placeholder="0"
            value={(value as string) || ''}
            onChange={(e) => {
              const v = e.target.value.replace(/[^0-9]/g, '')
              onChange(v || '0')
            }}
            disabled={disabled}
          />
        )}

        {meta.type === 'number' && (
          <Input
            className="w-40 font-mono text-xs"
            type="number"
            min={0}
            max={100000000}
            placeholder="0"
            value={value as number}
            onChange={(e) => onChange(Number(e.target.value))}
            disabled={disabled}
          />
        )}

        {meta.type === 'string' && (
          <Input
            className="w-64 text-xs"
            placeholder={meta.key === 'governingLaw' ? 'California, USA' : ''}
            value={(value as string) || ''}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
          />
        )}

        {meta.type === 'string[]' && (
          <Input
            className="w-64 text-xs"
            placeholder="Comma-separated values"
            value={(value as string[])?.join(', ') || ''}
            onChange={(e) => {
              const arr = e.target.value
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean)
              onChange(arr)
            }}
            disabled={disabled}
          />
        )}

        {meta.type === 'contentStandards' && (
          <div className="flex flex-wrap gap-1.5">
            {ALL_CONTENT_STANDARDS.map((standard) => {
              const current = (value as ContentStandard[]) || []
              const isActive = current.includes(standard)
              return (
                <button
                  key={standard}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    const next = isActive
                      ? current.filter((s) => s !== standard)
                      : [...current, standard]
                    onChange(next)
                  }}
                  className={`rounded-sm border px-2 py-0.5 text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'border-primary bg-primary text-bg-0'
                      : 'border-border bg-bg-0 text-muted hover:text-primary'
                  } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {standard}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
