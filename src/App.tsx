import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { LightboxProvider } from './components/Lightbox'
import { useReveal } from './components/useReveal'
import { RouterProvider, useRouter } from './router'
import { proposals } from './content/project'
import { Home } from './pages/Home'
import { NotFound, ProposalPage } from './pages/ProposalPage'

function Routes() {
  const { path } = useRouter()
  useReveal(path)

  const proposal = proposals.find((p) => p.path === path)
  const page = path === '/' ? <Home /> : proposal ? <ProposalPage k={proposal.key} /> : <NotFound />

  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main" key={path}>
        {page}
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <LightboxProvider>
        <Routes />
      </LightboxProvider>
    </RouterProvider>
  )
}
