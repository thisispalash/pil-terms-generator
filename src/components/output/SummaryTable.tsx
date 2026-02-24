import { useMemo } from 'react'
import { useTerms } from '@/context/TermsContext'
import { generateSummary } from '@/lib/codegen/summary'

export function SummaryTable() {
  const { terms } = useTerms()
  const rows = useMemo(() => generateSummary(terms), [terms])

  return (
    <div className="rounded-sm border border-border overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-bg-1">
            <th className="px-4 py-2 text-left text-xs font-semibold text-primary">Term</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-primary">Value</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-primary">What it means</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-b-0 hover:bg-bg-1 transition-colors">
              <td className="px-4 py-2 text-xs font-medium text-primary whitespace-nowrap">
                {row.term}
              </td>
              <td className="px-4 py-2 text-xs text-secondary font-mono">
                {row.value}
              </td>
              <td className="px-4 py-2 text-xs text-muted">
                {row.explanation}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
