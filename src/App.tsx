import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TermsProvider } from '@/context/TermsContext'
import { BuilderPage } from '@/pages/BuilderPage'
import { CodegenPage } from '@/pages/CodegenPage'
import { Layout } from '@/components/layout/Layout'

export default function App() {
  return (
    <BrowserRouter>
      <TermsProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<BuilderPage />} />
            <Route path="/codegen" element={<CodegenPage />} />
          </Routes>
        </Layout>
      </TermsProvider>
    </BrowserRouter>
  )
}
