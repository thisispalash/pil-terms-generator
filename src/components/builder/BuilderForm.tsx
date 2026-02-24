import { useMemo } from 'react'
import { useTerms } from '@/context/TermsContext'
import { ON_CHAIN_FIELD_META, OFF_CHAIN_FIELD_META } from '@/lib/pil-terms'
import { validateTerms } from '@/lib/validation'
import { TermSection } from './TermSection'
import { TermField } from './TermField'

export function BuilderForm() {
  const { terms, dispatch } = useTerms()
  const errors = useMemo(() => validateTerms(terms), [terms])
  const errorMap = useMemo(
    () => Object.fromEntries(errors.map((e) => [e.field, e.message])),
    [errors],
  )

  const generalFields = ON_CHAIN_FIELD_META.filter((f) => f.group === 'general')
  const commercialParent = ON_CHAIN_FIELD_META.find((f) => f.key === 'commercialUse')!
  const commercialChildren = ON_CHAIN_FIELD_META.filter(
    (f) => f.group === 'commercial' && f.key !== 'commercialUse',
  )
  const derivativesParent = ON_CHAIN_FIELD_META.find((f) => f.key === 'derivativesAllowed')!
  const derivativesChildren = ON_CHAIN_FIELD_META.filter(
    (f) => f.group === 'derivatives' && f.key !== 'derivativesAllowed',
  )
  const offChainFields = OFF_CHAIN_FIELD_META

  const getOnChainValue = (key: string) => terms.onChain[key as keyof typeof terms.onChain]
  const getOffChainValue = (key: string) => terms.offChain[key as keyof typeof terms.offChain]

  const makeOnChainHandler = (key: string) => (v: unknown) =>
    dispatch({
      type: 'SET_ON_CHAIN',
      field: key as keyof typeof terms.onChain,
      value: v as typeof terms.onChain[keyof typeof terms.onChain],
    })

  return (
    <div className="space-y-4">
      <TermSection title="General" description="Core license settings">
        {generalFields.map((field) => (
          <TermField
            key={field.key}
            meta={field}
            value={getOnChainValue(field.key)}
            error={errorMap[field.key]}
            onChange={makeOnChainHandler(field.key)}
          />
        ))}
      </TermSection>

      <TermSection
        title="Commercial"
        description="Control how your IP can be monetized"
        collapsed={!terms.onChain.commercialUse}
        toggle={
          <TermField
            meta={commercialParent}
            value={getOnChainValue('commercialUse')}
            error={errorMap['commercialUse']}
            onChange={makeOnChainHandler('commercialUse')}
          />
        }
      >
        {commercialChildren.map((field) => (
          <TermField
            key={field.key}
            meta={field}
            value={getOnChainValue(field.key)}
            error={errorMap[field.key]}
            onChange={makeOnChainHandler(field.key)}
          />
        ))}
      </TermSection>

      <TermSection
        title="Derivatives"
        description="Control how others can remix and build on your IP"
        collapsed={!terms.onChain.derivativesAllowed}
        toggle={
          <TermField
            meta={derivativesParent}
            value={getOnChainValue('derivativesAllowed')}
            error={errorMap['derivativesAllowed']}
            onChange={makeOnChainHandler('derivativesAllowed')}
          />
        }
      >
        {derivativesChildren.map((field) => {
          const isDependsOnCommercial = field.dependsOn === 'commercialUse'
          const isDisabled = isDependsOnCommercial && !terms.onChain.commercialUse

          return (
            <TermField
              key={field.key}
              meta={field}
              value={getOnChainValue(field.key)}
              error={errorMap[field.key]}
              disabled={isDisabled}
              onChange={makeOnChainHandler(field.key)}
            />
          )
        })}
      </TermSection>

      <TermSection
        title="Off-Chain Terms"
        description="Legal terms hosted at the URI, not enforced on-chain"
      >
        {offChainFields.map((field) => (
          <TermField
            key={field.key}
            meta={field}
            value={getOffChainValue(field.key)}
            error={errorMap[field.key]}
            onChange={(v) =>
              dispatch({
                type: 'SET_OFF_CHAIN',
                field: field.key as keyof typeof terms.offChain,
                value: v as typeof terms.offChain[keyof typeof terms.offChain],
              })
            }
          />
        ))}
      </TermSection>
    </div>
  )
}
