import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { IconArrowLeft } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { CodeBlock } from '@/components/output/CodeBlock'
import { SummaryTable } from '@/components/output/SummaryTable'
import { useTerms } from '@/context/TermsContext'
import { generateSolidity } from '@/lib/codegen/solidity'
import { generateSDK } from '@/lib/codegen/sdk'
import { generateOffChainJSON } from '@/lib/codegen/offchain'
import { validateTerms } from '@/lib/validation'

export function CodegenPage() {
  const { terms } = useTerms()
  const errors = validateTerms(terms)

  const solidity = useMemo(() => generateSolidity(terms), [terms])
  const sdk = useMemo(() => generateSDK(terms), [terms])
  const offChainJSON = useMemo(() => generateOffChainJSON(terms.offChain), [terms])

  return (
    <div className="mx-auto max-w-5xl px-6 py-6">
      <div className="mb-6 flex items-center gap-3">
        <Link to="/">
          <Button variant="ghost" size="sm">
            <IconArrowLeft size={16} /> Back to Builder
          </Button>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-primary">Code Generation</h1>
          <p className="text-xs text-muted">
            {errors.length > 0
              ? `Warning: ${errors.length} validation error${errors.length > 1 ? 's' : ''}. Generated code may not work on-chain.`
              : 'Your terms are valid. Copy the code below to use in your project.'}
          </p>
        </div>
      </div>

      <Tabs defaultValue="summary">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="solidity">Solidity</TabsTrigger>
          <TabsTrigger value="offchain">Off-chain JSON</TabsTrigger>
          <TabsTrigger value="sdk">SDK (TypeScript)</TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <div className="mt-4">
            <p className="mb-3 text-sm text-secondary">
              Human-readable summary of your configured license terms.
            </p>
            <SummaryTable />
          </div>
        </TabsContent>

        <TabsContent value="solidity">
          <div className="mt-4">
            <p className="mb-3 text-sm text-secondary">
              Solidity function that returns your PIL terms struct. Include this in your contract.
            </p>
            <CodeBlock code={solidity} language="solidity" />
          </div>
        </TabsContent>

        <TabsContent value="offchain">
          <div className="mt-4">
            <p className="mb-3 text-sm text-secondary">
              JSON document to host at your off-chain terms URI. Upload this to IPFS or a web server.
            </p>
            <CodeBlock code={offChainJSON} language="json" />
          </div>
        </TabsContent>

        <TabsContent value="sdk">
          <div className="mt-4">
            <p className="mb-3 text-sm text-secondary">
              TypeScript code using Story Protocol SDK to register your license terms on-chain.
            </p>
            <CodeBlock code={sdk} language="typescript" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
