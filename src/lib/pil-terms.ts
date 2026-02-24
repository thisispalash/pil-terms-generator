/**
 * PIL Terms types, definitions, and metadata.
 * Based on Story Protocol's PILTerms Solidity struct and off-chain JSON schema.
 */

// ============================================
// ON-CHAIN TERMS (PILTerms struct)
// ============================================

export interface OnChainTerms {
  transferable: boolean
  royaltyPolicy: string // address
  defaultMintingFee: string // bigint as string for form handling
  expiration: string // unix timestamp as string, "0" = never
  commercialUse: boolean
  commercialAttribution: boolean
  commercializerChecker: string // address
  commercializerCheckerData: string // hex bytes
  commercialRevShare: number // 0–100_000_000 (6 decimal places, 100% = 100_000_000)
  commercialRevCeiling: string // bigint as string
  derivativesAllowed: boolean
  derivativesAttribution: boolean
  derivativesApproval: boolean
  derivativesReciprocal: boolean
  derivativeRevCeiling: string // bigint as string
  currency: string // address
  uri: string
}

// ============================================
// OFF-CHAIN TERMS (JSON at the URI)
// ============================================

export type ContentStandard =
  | 'No-Hate'
  | 'Suitable-for-All-Ages'
  | 'No-Drugs-or-Weapons'
  | 'No-Pornography'

export interface OffChainTerms {
  territory: string[]
  channelsOfDistribution: string[]
  attribution: boolean
  contentStandards: ContentStandard[]
  sublicensable: boolean
  aiLearningModels: boolean
  restrictionOnCrossPlatformUse: boolean
  governingLaw: string
  additionalParameters: Record<string, string>
  PILUri: string
}

// ============================================
// COMBINED TERMS
// ============================================

export interface PILTerms {
  onChain: OnChainTerms
  offChain: OffChainTerms
}

// ============================================
// TERM METADATA (for UI labels and descriptions)
// ============================================

export interface TermFieldMeta {
  key: string
  label: string
  description: string
  group: 'general' | 'commercial' | 'derivatives' | 'offchain'
  type: 'boolean' | 'address' | 'bigint' | 'number' | 'string' | 'string[]' | 'contentStandards'
  /** If set, this field is only relevant when the parent field is true */
  dependsOn?: string
}

export const ON_CHAIN_FIELD_META: TermFieldMeta[] = [
  // General
  {
    key: 'transferable',
    label: 'Transferable',
    description: 'Whether the license token can be transferred to another party after minting.',
    group: 'general',
    type: 'boolean',
  },
  {
    key: 'royaltyPolicy',
    label: 'Royalty Policy',
    description: 'The royalty policy contract address (LAP or LRP). Required when commercial use is enabled.',
    group: 'general',
    type: 'address',
  },
  {
    key: 'defaultMintingFee',
    label: 'Default Minting Fee',
    description: 'Fee (in currency token units) that must be paid to mint a license token.',
    group: 'general',
    type: 'bigint',
  },
  {
    key: 'expiration',
    label: 'Expiration',
    description: 'Unix timestamp when the license expires. 0 means never.',
    group: 'general',
    type: 'bigint',
  },
  {
    key: 'currency',
    label: 'Currency',
    description: 'ERC20 token address used for fees and revenue measurement. Required when royalty policy is set.',
    group: 'general',
    type: 'address',
  },
  {
    key: 'uri',
    label: 'Off-chain Terms URI',
    description: 'URL pointing to the off-chain license terms JSON document.',
    group: 'general',
    type: 'string',
  },

  // Commercial
  {
    key: 'commercialUse',
    label: 'Commercial Use',
    description: 'Whether the licensee can use the work for commercial purposes (generate revenue).',
    group: 'commercial',
    type: 'boolean',
  },
  {
    key: 'commercialAttribution',
    label: 'Commercial Attribution',
    description: 'Whether the licensee must credit the original creator when commercializing.',
    group: 'commercial',
    type: 'boolean',
    dependsOn: 'commercialUse',
  },
  {
    key: 'commercializerChecker',
    label: 'Commercializer Checker',
    description: 'Optional contract that validates who can commercially exploit the work.',
    group: 'commercial',
    type: 'address',
    dependsOn: 'commercialUse',
  },
  {
    key: 'commercializerCheckerData',
    label: 'Commercializer Checker Data',
    description: 'Configuration data passed to the commercializer checker contract.',
    group: 'commercial',
    type: 'string',
    dependsOn: 'commercialUse',
  },
  {
    key: 'commercialRevShare',
    label: 'Commercial Revenue Share',
    description: 'Percentage of revenue the licensee must share with the licensor. 100% = 100,000,000.',
    group: 'commercial',
    type: 'number',
    dependsOn: 'commercialUse',
  },
  {
    key: 'commercialRevCeiling',
    label: 'Commercial Revenue Ceiling',
    description: 'Maximum cumulative revenue from commercial use. 0 means no cap.',
    group: 'commercial',
    type: 'bigint',
    dependsOn: 'commercialUse',
  },

  // Derivatives
  {
    key: 'derivativesAllowed',
    label: 'Derivatives Allowed',
    description: 'Whether the licensee can create derivative works.',
    group: 'derivatives',
    type: 'boolean',
  },
  {
    key: 'derivativesAttribution',
    label: 'Derivatives Attribution',
    description: 'Whether derivative creators must credit the original IP owner.',
    group: 'derivatives',
    type: 'boolean',
    dependsOn: 'derivativesAllowed',
  },
  {
    key: 'derivativesApproval',
    label: 'Derivatives Approval',
    description: 'Whether the licensor must explicitly approve each derivative work.',
    group: 'derivatives',
    type: 'boolean',
    dependsOn: 'derivativesAllowed',
  },
  {
    key: 'derivativesReciprocal',
    label: 'Derivatives Reciprocal',
    description: 'Whether derivatives must use the same license terms (copyleft / share-alike).',
    group: 'derivatives',
    type: 'boolean',
    dependsOn: 'derivativesAllowed',
  },
  {
    key: 'derivativeRevCeiling',
    label: 'Derivative Revenue Ceiling',
    description: 'Maximum cumulative revenue from derivative use. 0 means no cap.',
    group: 'derivatives',
    type: 'bigint',
    dependsOn: 'commercialUse',
  },
]

export const OFF_CHAIN_FIELD_META: TermFieldMeta[] = [
  {
    key: 'territory',
    label: 'Territory',
    description: 'Geographic territories where the license applies. Empty means worldwide.',
    group: 'offchain',
    type: 'string[]',
  },
  {
    key: 'channelsOfDistribution',
    label: 'Channels of Distribution',
    description: 'Specific distribution channels permitted. Empty means all channels.',
    group: 'offchain',
    type: 'string[]',
  },
  {
    key: 'attribution',
    label: 'Attribution',
    description: 'Whether the licensee must provide attribution to the original creator.',
    group: 'offchain',
    type: 'boolean',
  },
  {
    key: 'contentStandards',
    label: 'Content Standards',
    description: 'Content standards the licensee and derivatives must follow.',
    group: 'offchain',
    type: 'contentStandards',
  },
  {
    key: 'sublicensable',
    label: 'Sublicensable',
    description: 'Whether the licensee can grant sublicenses to third parties.',
    group: 'offchain',
    type: 'boolean',
  },
  {
    key: 'aiLearningModels',
    label: 'AI / ML Training',
    description: 'Whether the work can be used for training AI/ML models.',
    group: 'offchain',
    type: 'boolean',
  },
  {
    key: 'restrictionOnCrossPlatformUse',
    label: 'Cross-Platform Restriction',
    description: 'Whether there are restrictions on using the work across different platforms.',
    group: 'offchain',
    type: 'boolean',
  },
  {
    key: 'governingLaw',
    label: 'Governing Law',
    description: 'Legal jurisdiction whose laws govern the license terms.',
    group: 'offchain',
    type: 'string',
  },
]

// ============================================
// DEFAULTS
// ============================================

export const DEFAULT_ON_CHAIN: OnChainTerms = {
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
}

export const DEFAULT_OFF_CHAIN: OffChainTerms = {
  territory: [],
  channelsOfDistribution: [],
  attribution: true,
  contentStandards: ['No-Hate', 'Suitable-for-All-Ages', 'No-Drugs-or-Weapons', 'No-Pornography'],
  sublicensable: false,
  aiLearningModels: false,
  restrictionOnCrossPlatformUse: false,
  governingLaw: 'California, USA',
  additionalParameters: {},
  PILUri: '',
}

export const DEFAULT_TERMS: PILTerms = {
  onChain: DEFAULT_ON_CHAIN,
  offChain: DEFAULT_OFF_CHAIN,
}
