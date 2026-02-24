/**
 * Predefined PIL license flavors from Story Protocol's PILFlavors.sol.
 * Each flavor is a complete PILTerms configuration.
 */

import type { PILTerms, ContentStandard } from './pil-terms'

export interface FlavorDefinition {
  id: string
  name: string
  shortName: string
  description: string
  terms: PILTerms
}

const ALL_CONTENT_STANDARDS: ContentStandard[] = [
  'No-Hate',
  'Suitable-for-All-Ages',
  'No-Drugs-or-Weapons',
  'No-Pornography',
]

const BASE_OFF_CHAIN = {
  territory: [] as string[],
  channelsOfDistribution: [] as string[],
  attribution: true,
  contentStandards: ALL_CONTENT_STANDARDS,
  sublicensable: false,
  restrictionOnCrossPlatformUse: false,
  governingLaw: 'California, USA',
  additionalParameters: {},
  PILUri: '',
}

export const FLAVORS: FlavorDefinition[] = [
  {
    id: 'default',
    name: 'Default',
    shortName: 'Default',
    description: 'Most restrictive. No commercial use, no derivatives allowed. Protects your IP completely.',
    terms: {
      onChain: {
        transferable: true,
        royaltyPolicy: '',
        defaultMintingFee: '0',
        expiration: '0',
        commercialUse: false,
        commercialAttribution: false,
        commercializerChecker: '',
        commercializerCheckerData: '',
        commercialRevShare: 0,
        commercialRevCeiling: '0',
        derivativesAllowed: false,
        derivativesAttribution: false,
        derivativesApproval: false,
        derivativesReciprocal: false,
        derivativeRevCeiling: '0',
        currency: '',
        uri: '',
      },
      offChain: {
        ...BASE_OFF_CHAIN,
        aiLearningModels: false,
      },
    },
  },
  {
    id: 'ncsr',
    name: 'Non-Commercial Social Remixing',
    shortName: 'NCSR',
    description: 'Allows remixing and derivatives but no monetization. Derivatives must use the same license (copyleft).',
    terms: {
      onChain: {
        transferable: true,
        royaltyPolicy: '',
        defaultMintingFee: '0',
        expiration: '0',
        commercialUse: false,
        commercialAttribution: false,
        commercializerChecker: '',
        commercializerCheckerData: '',
        commercialRevShare: 0,
        commercialRevCeiling: '0',
        derivativesAllowed: true,
        derivativesAttribution: true,
        derivativesApproval: false,
        derivativesReciprocal: true,
        derivativeRevCeiling: '0',
        currency: '',
        uri: '',
      },
      offChain: {
        ...BASE_OFF_CHAIN,
        aiLearningModels: false,
      },
    },
  },
  {
    id: 'commercial-use',
    name: 'Commercial Use',
    shortName: 'Commercial',
    description: 'Allows monetization of the work but no derivative creation. Requires attribution and a minting fee.',
    terms: {
      onChain: {
        transferable: true,
        royaltyPolicy: 'LAP', // placeholder — user fills in actual address
        defaultMintingFee: '0',
        expiration: '0',
        commercialUse: true,
        commercialAttribution: true,
        commercializerChecker: '',
        commercializerCheckerData: '',
        commercialRevShare: 0,
        commercialRevCeiling: '0',
        derivativesAllowed: false,
        derivativesAttribution: false,
        derivativesApproval: false,
        derivativesReciprocal: false,
        derivativeRevCeiling: '0',
        currency: '',
        uri: '',
      },
      offChain: {
        ...BASE_OFF_CHAIN,
        aiLearningModels: false,
      },
    },
  },
  {
    id: 'commercial-remix',
    name: 'Commercial Remix',
    shortName: 'Remix',
    description: 'Full commercial use plus derivatives. Revenue sharing required, copyleft license on derivatives.',
    terms: {
      onChain: {
        transferable: true,
        royaltyPolicy: 'LAP',
        defaultMintingFee: '0',
        expiration: '0',
        commercialUse: true,
        commercialAttribution: true,
        commercializerChecker: '',
        commercializerCheckerData: '',
        commercialRevShare: 0,
        commercialRevCeiling: '0',
        derivativesAllowed: true,
        derivativesAttribution: true,
        derivativesApproval: false,
        derivativesReciprocal: true,
        derivativeRevCeiling: '0',
        currency: '',
        uri: '',
      },
      offChain: {
        ...BASE_OFF_CHAIN,
        aiLearningModels: false,
      },
    },
  },
  {
    id: 'cc-by',
    name: 'Creative Commons Attribution',
    shortName: 'CC-BY',
    description: 'Most permissive. Commercial use, derivatives, AI training all allowed. Zero minting fee.',
    terms: {
      onChain: {
        transferable: true,
        royaltyPolicy: 'LAP',
        defaultMintingFee: '0',
        expiration: '0',
        commercialUse: true,
        commercialAttribution: true,
        commercializerChecker: '',
        commercializerCheckerData: '',
        commercialRevShare: 0,
        commercialRevCeiling: '0',
        derivativesAllowed: true,
        derivativesAttribution: true,
        derivativesApproval: false,
        derivativesReciprocal: true,
        derivativeRevCeiling: '0',
        currency: '',
        uri: '',
      },
      offChain: {
        ...BASE_OFF_CHAIN,
        aiLearningModels: true,
      },
    },
  },
]

/**
 * Computes similarity between the user's current terms and a flavor.
 * Returns a percentage (0–100).
 * Only compares the "structural" fields (booleans and key settings),
 * not user-specific fields like addresses, fees, URIs.
 */
export function computeFlavorSimilarity(current: PILTerms, flavor: PILTerms): number {
  const comparisons: [unknown, unknown][] = [
    // On-chain booleans
    [current.onChain.transferable, flavor.onChain.transferable],
    [current.onChain.commercialUse, flavor.onChain.commercialUse],
    [current.onChain.commercialAttribution, flavor.onChain.commercialAttribution],
    [current.onChain.derivativesAllowed, flavor.onChain.derivativesAllowed],
    [current.onChain.derivativesAttribution, flavor.onChain.derivativesAttribution],
    [current.onChain.derivativesApproval, flavor.onChain.derivativesApproval],
    [current.onChain.derivativesReciprocal, flavor.onChain.derivativesReciprocal],
    // Off-chain booleans
    [current.offChain.attribution, flavor.offChain.attribution],
    [current.offChain.sublicensable, flavor.offChain.sublicensable],
    [current.offChain.aiLearningModels, flavor.offChain.aiLearningModels],
    [current.offChain.restrictionOnCrossPlatformUse, flavor.offChain.restrictionOnCrossPlatformUse],
    // Content standards (compare as sorted joined string)
    [
      [...current.offChain.contentStandards].sort().join(','),
      [...flavor.offChain.contentStandards].sort().join(','),
    ],
  ]

  const matches = comparisons.filter(([a, b]) => a === b).length
  return Math.round((matches / comparisons.length) * 100)
}
