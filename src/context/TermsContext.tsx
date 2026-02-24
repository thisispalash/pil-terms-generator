import { createContext, useContext, useReducer, type ReactNode } from 'react'
import {
  DEFAULT_TERMS,
  type PILTerms,
  type OnChainTerms,
  type OffChainTerms,
} from '@/lib/pil-terms'

// ============================================
// Actions
// ============================================

type Action =
  | { type: 'SET_ON_CHAIN'; field: keyof OnChainTerms; value: OnChainTerms[keyof OnChainTerms] }
  | { type: 'SET_OFF_CHAIN'; field: keyof OffChainTerms; value: OffChainTerms[keyof OffChainTerms] }
  | { type: 'LOAD_FLAVOR'; terms: PILTerms }
  | { type: 'RESET' }

// ============================================
// Reducer
// ============================================

function termsReducer(state: PILTerms, action: Action): PILTerms {
  switch (action.type) {
    case 'SET_ON_CHAIN': {
      const updated = { ...state.onChain, [action.field]: action.value }

      // Auto-clear dependent fields when parent toggles off
      if (action.field === 'commercialUse' && !action.value) {
        updated.commercialAttribution = false
        updated.commercializerChecker = ''
        updated.commercializerCheckerData = ''
        updated.commercialRevShare = 0
        updated.commercialRevCeiling = '0'
        updated.derivativeRevCeiling = '0'
        updated.royaltyPolicy = ''
      }
      if (action.field === 'derivativesAllowed' && !action.value) {
        updated.derivativesAttribution = false
        updated.derivativesApproval = false
        updated.derivativesReciprocal = false
      }

      return { ...state, onChain: updated }
    }
    case 'SET_OFF_CHAIN':
      return { ...state, offChain: { ...state.offChain, [action.field]: action.value } }
    case 'LOAD_FLAVOR':
      return { onChain: { ...action.terms.onChain }, offChain: { ...action.terms.offChain } }
    case 'RESET':
      return { ...DEFAULT_TERMS }
    default:
      return state
  }
}

// ============================================
// Context
// ============================================

interface TermsContextValue {
  terms: PILTerms
  dispatch: React.Dispatch<Action>
}

const TermsContext = createContext<TermsContextValue | null>(null)

export function TermsProvider({ children }: { children: ReactNode }) {
  const [terms, dispatch] = useReducer(termsReducer, DEFAULT_TERMS)

  return (
    <TermsContext.Provider value={{ terms, dispatch }}>
      {children}
    </TermsContext.Provider>
  )
}

export function useTerms() {
  const ctx = useContext(TermsContext)
  if (!ctx) throw new Error('useTerms must be used within TermsProvider')
  return ctx
}
