/**
 * PIL Terms validation rules.
 * Based on Story Protocol's on-chain constraints.
 */

import type { PILTerms } from './pil-terms'

export interface ValidationError {
  field: string
  message: string
}

export function validateTerms(terms: PILTerms): ValidationError[] {
  const errors: ValidationError[] = []
  const { onChain } = terms

  // Rule 1: If commercialUse is false, commercial fields must be zeroed out
  if (!onChain.commercialUse) {
    if (onChain.commercialAttribution) {
      errors.push({
        field: 'commercialAttribution',
        message: 'Commercial attribution must be false when commercial use is disabled.',
      })
    }
    if (onChain.commercializerChecker) {
      errors.push({
        field: 'commercializerChecker',
        message: 'Commercializer checker must be empty when commercial use is disabled.',
      })
    }
    if (onChain.commercialRevShare > 0) {
      errors.push({
        field: 'commercialRevShare',
        message: 'Commercial revenue share must be 0 when commercial use is disabled.',
      })
    }
    if (onChain.commercialRevCeiling !== '0') {
      errors.push({
        field: 'commercialRevCeiling',
        message: 'Commercial revenue ceiling must be 0 when commercial use is disabled.',
      })
    }
    if (onChain.derivativeRevCeiling !== '0') {
      errors.push({
        field: 'derivativeRevCeiling',
        message: 'Derivative revenue ceiling must be 0 when commercial use is disabled.',
      })
    }
    if (onChain.royaltyPolicy) {
      errors.push({
        field: 'royaltyPolicy',
        message: 'Royalty policy must be empty when commercial use is disabled.',
      })
    }
  }

  // Rule 2: If commercialUse is true, royaltyPolicy must be set
  if (onChain.commercialUse && !onChain.royaltyPolicy) {
    errors.push({
      field: 'royaltyPolicy',
      message: 'Royalty policy is required when commercial use is enabled.',
    })
  }

  // Rule 3: If derivativesAllowed is false, derivative fields must be zeroed out
  if (!onChain.derivativesAllowed) {
    if (onChain.derivativesAttribution) {
      errors.push({
        field: 'derivativesAttribution',
        message: 'Derivatives attribution must be false when derivatives are not allowed.',
      })
    }
    if (onChain.derivativesApproval) {
      errors.push({
        field: 'derivativesApproval',
        message: 'Derivatives approval must be false when derivatives are not allowed.',
      })
    }
    if (onChain.derivativesReciprocal) {
      errors.push({
        field: 'derivativesReciprocal',
        message: 'Derivatives reciprocal must be false when derivatives are not allowed.',
      })
    }
  }

  // Rule 4: If royaltyPolicy is set, currency must also be set
  if (onChain.royaltyPolicy && !onChain.currency) {
    errors.push({
      field: 'currency',
      message: 'Currency is required when a royalty policy is set.',
    })
  }

  // Rule 5: If defaultMintingFee > 0, both royaltyPolicy and currency must be set
  if (onChain.defaultMintingFee !== '0' && BigInt(onChain.defaultMintingFee || '0') > 0n) {
    if (!onChain.royaltyPolicy) {
      errors.push({
        field: 'royaltyPolicy',
        message: 'Royalty policy is required when minting fee is greater than 0.',
      })
    }
    if (!onChain.currency) {
      errors.push({
        field: 'currency',
        message: 'Currency is required when minting fee is greater than 0.',
      })
    }
  }

  // Rule 6: commercialRevShare must be in valid range
  if (onChain.commercialRevShare < 0 || onChain.commercialRevShare > 100_000_000) {
    errors.push({
      field: 'commercialRevShare',
      message: 'Commercial revenue share must be between 0 and 100,000,000 (100%).',
    })
  }

  return errors
}
