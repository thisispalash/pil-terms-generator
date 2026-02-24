/**
 * Generate TypeScript SDK snippet for registering PIL terms via Story Protocol SDK.
 */

import type { PILTerms } from '@/lib/pil-terms'

export function generateSDK(terms: PILTerms): string {
  const { onChain } = terms

  const royaltyPolicy = onChain.royaltyPolicy
    ? onChain.royaltyPolicy.startsWith('0x')
      ? `"${onChain.royaltyPolicy}"`
      : `// TODO: Replace with actual ${onChain.royaltyPolicy} contract address\n    "0x..."`
    : '"0x0000000000000000000000000000000000000000"'

  const currency = onChain.currency
    ? `"${onChain.currency}"`
    : '"0x0000000000000000000000000000000000000000"'

  const checker = onChain.commercializerChecker
    ? `"${onChain.commercializerChecker}"`
    : '"0x0000000000000000000000000000000000000000"'

  return `import { StoryClient, StoryConfig } from "@story-protocol/core-sdk";
import { http } from "viem";
import { privateKeyToAccount } from "viem/accounts";

// Configure the Story client
const account = privateKeyToAccount(process.env.PRIVATE_KEY as \`0x\${string}\`);

const config: StoryConfig = {
  account,
  transport: http(process.env.RPC_URL),
  chainId: "odyssey",
};

const client = StoryClient.newClient(config);

// Register PIL terms
async function registerPILTerms() {
  const response = await client.license.registerPILTerms({
    transferable: ${onChain.transferable},
    royaltyPolicy: ${royaltyPolicy},
    defaultMintingFee: ${onChain.defaultMintingFee || '0'}n,
    expiration: ${onChain.expiration || '0'}n,
    commercialUse: ${onChain.commercialUse},
    commercialAttribution: ${onChain.commercialAttribution},
    commercializerChecker: ${checker},
    commercializerCheckerData: "${onChain.commercializerCheckerData || '0x'}",
    commercialRevShare: ${onChain.commercialRevShare},
    commercialRevCeiling: ${onChain.commercialRevCeiling || '0'}n,
    derivativesAllowed: ${onChain.derivativesAllowed},
    derivativesAttribution: ${onChain.derivativesAttribution},
    derivativesApproval: ${onChain.derivativesApproval},
    derivativesReciprocal: ${onChain.derivativesReciprocal},
    derivativeRevCeiling: ${onChain.derivativeRevCeiling || '0'}n,
    currency: ${currency},
    uri: "${onChain.uri || ''}",
    txOptions: { waitForTransaction: true },
  });

  console.log("License Terms ID:", response.licenseTermsId);
  return response;
}

registerPILTerms();`
}
