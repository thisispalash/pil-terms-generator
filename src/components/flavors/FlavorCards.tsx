import { useMemo } from 'react'
import { useTerms } from '@/context/TermsContext'
import { FLAVORS, computeFlavorSimilarity } from '@/lib/flavors'
import { cn } from '@/lib/utils'

/**
 * Returns an OKLCH color string based on similarity percentage.
 * 100% → green hue with high lightness
 * 50–99% → orange hue with lightness proportional to similarity
 * <50% → transparent (no indicator)
 */
function getIndicatorColor(similarity: number): string | null {
  if (similarity === 100) {
    // Green, high lightness
    return 'oklch(0.72 0.15 145)'
  }
  if (similarity >= 50) {
    // Orange, lightness scales from 0.45 (at 50%) to 0.70 (at 99%)
    const t = (similarity - 50) / 50
    const lightness = 0.45 + t * 0.25
    return `oklch(${lightness.toFixed(2)} 0.15 70)`
  }
  return null
}

function getIndicatorLabel(similarity: number): string {
  if (similarity === 100) return 'Exact match'
  if (similarity >= 50) return `${similarity}% similar`
  return ''
}

export function FlavorCards() {
  const { terms, dispatch } = useTerms()

  const similarities = useMemo(
    () =>
      FLAVORS.map((flavor) => ({
        ...flavor,
        similarity: computeFlavorSimilarity(terms, flavor.terms),
      })),
    [terms],
  )

  return (
    <div className="flex gap-3">
      {similarities.map((flavor) => {
        const indicatorColor = getIndicatorColor(flavor.similarity)
        const isMatch = flavor.similarity === 100

        return (
          <button
            key={flavor.id}
            type="button"
            onClick={() => dispatch({ type: 'LOAD_FLAVOR', terms: flavor.terms })}
            className={cn(
              'relative flex-1 rounded-sm border p-3 text-left transition-all cursor-pointer',
              'hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              isMatch
                ? 'border-transparent shadow-sm'
                : 'border-border bg-bg-0 hover:bg-bg-1',
            )}
            style={
              indicatorColor
                ? {
                    borderColor: indicatorColor,
                    boxShadow: isMatch ? `0 0 0 1px ${indicatorColor}` : undefined,
                  }
                : undefined
            }
          >
            {/* Match indicator dot */}
            {indicatorColor && (
              <div className="absolute top-2 right-2 flex items-center gap-1.5">
                <span className="text-[10px] font-medium" style={{ color: indicatorColor }}>
                  {getIndicatorLabel(flavor.similarity)}
                </span>
                <span
                  className="block h-2 w-2 rounded-full"
                  style={{ backgroundColor: indicatorColor }}
                />
              </div>
            )}

            <div className="pr-16">
              <p className="text-sm font-semibold text-primary">{flavor.shortName}</p>
              <p className="mt-1 text-xs leading-relaxed text-secondary">{flavor.description}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
