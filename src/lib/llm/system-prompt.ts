/**
 * Builds the system prompt for the chat assistant,
 * including PIL term definitions and the user's current builder state.
 */

import type { PILTerms } from '@/lib/pil-terms'
import { ON_CHAIN_FIELD_META, OFF_CHAIN_FIELD_META } from '@/lib/pil-terms'
import { FLAVORS, computeFlavorSimilarity } from '@/lib/flavors'
import { validateTerms } from '@/lib/validation'

export function buildSystemPrompt(currentTerms: PILTerms): string {
  const termDefs = [...ON_CHAIN_FIELD_META, ...OFF_CHAIN_FIELD_META]
    .map((f) => `- **${f.label}** (${f.key}): ${f.description}`)
    .join('\n')

  const currentOnChain = Object.entries(currentTerms.onChain)
    .map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`)
    .join('\n')

  const currentOffChain = Object.entries(currentTerms.offChain)
    .map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`)
    .join('\n')

  const flavorComparisons = FLAVORS.map((f) => {
    const sim = computeFlavorSimilarity(currentTerms, f.terms)
    return `- ${f.name} (${f.shortName}): ${sim}% match — ${f.description}`
  }).join('\n')

  const errors = validateTerms(currentTerms)
  const errorSummary = errors.length > 0
    ? errors.map((e) => `- ${e.field}: ${e.message}`).join('\n')
    : 'No validation errors.'

  return `You are a helpful assistant that helps users configure Story Protocol PIL (Programmable IP License) terms. You have deep knowledge of IP licensing, blockchain, and Story Protocol.

## PIL Term Definitions
${termDefs}

## Predefined License Flavors
Story Protocol provides 5 predefined flavors that cover 80-90% of use cases:
${flavorComparisons}

## Validation Rules
On-chain validation constraints:
1. If commercialUse=false: commercialAttribution, commercializerChecker, commercialRevShare, commercialRevCeiling, derivativeRevCeiling, and royaltyPolicy must all be zero/false/empty.
2. If commercialUse=true: royaltyPolicy must be set.
3. If derivativesAllowed=false: derivativesAttribution, derivativesApproval, derivativesReciprocal must all be false.
4. If royaltyPolicy is set: currency must also be set.
5. If defaultMintingFee>0: both royaltyPolicy and currency must be set.
6. commercialRevShare range: 0 to 100,000,000 (100%).

## User's Current Configuration
On-chain:
${currentOnChain}

Off-chain:
${currentOffChain}

## Current Validation Status
${errorSummary}

## Instructions
- Help the user understand what each PIL term means and how it affects their IP licensing.
- Suggest appropriate values based on their goals.
- Point out validation errors and how to fix them.
- Recommend predefined flavors when they match the user's needs.
- Be concise and practical. Use plain language.
- If the user's configuration is close to a predefined flavor, mention it.`
}
