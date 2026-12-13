import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-500.css'
import '@fontsource/space-grotesk/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './index.css'
import './styles/archic-site.css'
import './styles/archic-phone.css'
import './styles/archic-system.css'
import './styles/archic-level5.css'
import './styles/archic-typography.css'
import './styles/archic-refinement.css'
import './styles/archic-seo-refresh.css'
import './styles/archic-2026-refinement.css'
import './styles/archic-seo-2026.css'
import './styles/archic-seo-render-fix.css'
import './styles/archic-editorial-2026.css'
import './styles/archic-interactions.css'
import './styles/archic-route-transitions.css'
import './styles/archic-team-contact.css'
import './styles/archic-reveal-guard.css'
import './styles/archic-hardening.css'
import './styles/archic-home-2026.css'
import './styles/archic-home-system-1.css'
/* Safety layers stay last. Readability is part of the safety contract. */
import './styles/archic-contrast.css'
import './styles/archic-readability.css'
import './styles/archic-visibility-guard.css'
import './styles/archic-surface-contract.css'
/* The current editorial theme owns the migrated public routes. */
import '@fontsource-variable/geist/wght.css'
import './styles/archic-light.css'
import './styles/archic-light-routes.css'
import App from './App'
import './styles/archic-product-system.css'
import './styles/archic-atmosphere.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
