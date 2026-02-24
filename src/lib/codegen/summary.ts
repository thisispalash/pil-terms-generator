/**
 * Generate a human-readable summary of the current PIL terms.
 */

import type { PILTerms } from '@/lib/pil-terms'

interface SummaryRow {
  term: string
  value: string
  explanation: string
}

export function generateSummary(terms: PILTerms): SummaryRow[] {
  const { onChain, offChain } = terms
  const rows: SummaryRow[] = []

  // On-chain
  rows.push({
    term: 'Transferable',
    value: onChain.transferable ? 'Yes' : 'No',
    explanation: onChain.transferable
      ? 'License tokens can be transferred to other parties.'
      : 'License tokens are non-transferable (soulbound).',
  })

  rows.push({
    term: 'Commercial Use',
    value: onChain.commercialUse ? 'Allowed' : 'Not allowed',
    explanation: onChain.commercialUse
      ? 'Licensees can generate revenue from this IP.'
      : 'No commercial exploitation permitted.',
  })

  if (onChain.commercialUse) {
    rows.push({
      term: 'Commercial Attribution',
      value: onChain.commercialAttribution ? 'Required' : 'Not required',
      explanation: onChain.commercialAttribution
        ? 'Must credit the original creator when monetizing.'
        : 'No attribution needed for commercial use.',
    })

    if (onChain.commercialRevShare > 0) {
      const pct = (onChain.commercialRevShare / 1_000_000).toFixed(2)
      rows.push({
        term: 'Revenue Share',
        value: `${pct}%`,
        explanation: `Licensees must share ${pct}% of revenue with the licensor.`,
      })
    }

    if (onChain.commercialRevCeiling !== '0') {
      rows.push({
        term: 'Revenue Ceiling',
        value: onChain.commercialRevCeiling,
        explanation: 'Maximum revenue that can be earned from commercial use.',
      })
    }

    rows.push({
      term: 'Royalty Policy',
      value: onChain.royaltyPolicy || 'Not set',
      explanation: onChain.royaltyPolicy
        ? `Royalties enforced via ${onChain.royaltyPolicy === 'LAP' ? 'Liquid Absolute Percentage' : onChain.royaltyPolicy === 'LRP' ? 'Liquid Relative Percentage' : onChain.royaltyPolicy} policy.`
        : 'No royalty policy configured.',
    })
  }

  rows.push({
    term: 'Derivatives',
    value: onChain.derivativesAllowed ? 'Allowed' : 'Not allowed',
    explanation: onChain.derivativesAllowed
      ? 'Others can create derivative works based on this IP.'
      : 'No derivative works permitted.',
  })

  if (onChain.derivativesAllowed) {
    rows.push({
      term: 'Derivatives Attribution',
      value: onChain.derivativesAttribution ? 'Required' : 'Not required',
      explanation: onChain.derivativesAttribution
        ? 'Derivative creators must credit the original IP.'
        : 'No attribution needed for derivatives.',
    })

    rows.push({
      term: 'Derivatives Approval',
      value: onChain.derivativesApproval ? 'Required' : 'Not required',
      explanation: onChain.derivativesApproval
        ? 'Each derivative must be explicitly approved by the licensor.'
        : 'Derivatives can be created without approval.',
    })

    rows.push({
      term: 'Copyleft (Reciprocal)',
      value: onChain.derivativesReciprocal ? 'Yes' : 'No',
      explanation: onChain.derivativesReciprocal
        ? 'Derivatives must use the same license terms (share-alike).'
        : 'Derivatives can use different license terms.',
    })
  }

  if (onChain.defaultMintingFee !== '0') {
    rows.push({
      term: 'Minting Fee',
      value: onChain.defaultMintingFee,
      explanation: 'Fee required to mint a license token.',
    })
  }

  if (onChain.expiration !== '0') {
    const date = new Date(Number(onChain.expiration) * 1000)
    rows.push({
      term: 'Expiration',
      value: date.toISOString(),
      explanation: 'License expires at this timestamp.',
    })
  } else {
    rows.push({
      term: 'Expiration',
      value: 'Never',
      explanation: 'License does not expire.',
    })
  }

  // Off-chain
  rows.push({
    term: 'AI / ML Training',
    value: offChain.aiLearningModels ? 'Allowed' : 'Not allowed',
    explanation: offChain.aiLearningModels
      ? 'Work can be used for AI/ML model training.'
      : 'Work cannot be used for AI/ML training.',
  })

  rows.push({
    term: 'Content Standards',
    value: offChain.contentStandards.length > 0
      ? offChain.contentStandards.join(', ')
      : 'None',
    explanation: 'Content restrictions that apply to the work and derivatives.',
  })

  rows.push({
    term: 'Sublicensable',
    value: offChain.sublicensable ? 'Yes' : 'No',
    explanation: offChain.sublicensable
      ? 'Licensee can grant sublicenses.'
      : 'No sublicensing allowed.',
  })

  rows.push({
    term: 'Governing Law',
    value: offChain.governingLaw || 'Not specified',
    explanation: 'Legal jurisdiction governing this license.',
  })

  if (offChain.territory.length > 0) {
    rows.push({
      term: 'Territory',
      value: offChain.territory.join(', '),
      explanation: 'Geographic areas where the license applies.',
    })
  }

  return rows
}
