import './assets/App.css'
import './assets/icons.css'
import { lazy, Suspense } from 'react'
import useDeferredSections from './useDeferredSections'
import { useTranslation } from 'react-i18next'

import Header from './components/header/Header'
import Home from './components/home/Home'
import Footer from './components/footer/Footer'
import ScrollUp from './components/scrollup/ScrollUp'
import WhatsApp from './components/whatsapp/WhatsApp'
import Chatbot from './components/chatbot/Chatbot'

const sections = [
  { id: 'about', Component: lazy(() => import('./components/about/About')) },
  { id: 'skills', Component: lazy(() => import('./components/skills/Skills')) },
  { id: 'services', Component: lazy(() => import('./components/services/Services')) },
  { id: 'portfolio', Component: lazy(() => import('./components/portfolio/Portfolio')) },
  { id: 'qualification', Component: lazy(() => import('./components/qualification/Qualification')) },
  { id: 'testimonials', Component: lazy(() => import('./components/testimonials/Testimonials')) },
  { id: 'contact', Component: lazy(() => import('./components/contact/Contact')) },
]


function App() {
  const { t } = useTranslation()
  const ready = useDeferredSections()
  return (
    <>
      <Header />
      <main className="main">
        <Home />
        {sections.map(({ id, Component }) => (
          <div id={id} key={id} data-deferred-section>
            {ready[id] ? (
              <Suspense fallback={<div className="section-placeholder" aria-busy="true" aria-label={t('Loading section')} />}>
                <Component />
              </Suspense>
            ) : <div className="section-placeholder" aria-hidden="true" />}
          </div>
        ))}
      </main>
      <Footer />
      <ScrollUp />
      <WhatsApp />
      <Chatbot />
    </>
  )
}

export default App
