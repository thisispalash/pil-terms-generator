/**
 * Generate the off-chain terms JSON document.
 */

import type { OffChainTerms } from '@/lib/pil-terms'

export function generateOffChainJSON(offChain: OffChainTerms): string {
  const doc = {
    territory: offChain.territory,
    channelsOfDistribution: offChain.channelsOfDistribution,
    attribution: offChain.attribution,
    contentStandards: offChain.contentStandards,
    sublicensable: offChain.sublicensable,
    aiLearningModels: offChain.aiLearningModels,
    restrictionOnCrossPlatformUse: offChain.restrictionOnCrossPlatformUse,
    governingLaw: offChain.governingLaw,
    additionalParameters: offChain.additionalParameters,
    PILUri: offChain.PILUri || 'https://github.com/piplabs/pil-document/blob/main/PIL_v1.3.pdf',
  }

  return JSON.stringify(doc, null, 2)
}
