import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkflowPage } from './pages/WorkflowPage';
import { WorkPage } from './pages/WorkPage';
import type { AudienceMode, RoutePath } from './types';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/services',
  '/workflow',
  '/work',
  '/pricing',
  '/about',
  '/contact',
];

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  return VALID_ROUTES.includes(raw as RoutePath) ? (raw as RoutePath) : '/';
}

export function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    parseHashRoute()
  );
  const [audienceMode, setAudienceMode] = useState<AudienceMode>('founders');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(
    null
  );
  const [contactPrefill, setContactPrefill] = useState<{
    type?: string;
    budget?: string;
  }>({});

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (
    path: RoutePath,
    prefillType?: string,
    prefillBudget?: string
  ) => {
    if (prefillType || prefillBudget) {
      setContactPrefill({ type: prefillType, budget: prefillBudget });
    }
    const targetHash = `#${path}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPath(path);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />

      <main>
        {currentPath === '/' && <HomePage onNavigate={handleNavigate} />}
        {currentPath === '/services' && (
          <ServicesPage onNavigate={handleNavigate} />
        )}
        {currentPath === '/workflow' && (
          <WorkflowPage onNavigate={handleNavigate} />
        )}
        {currentPath === '/work' && <WorkPage onNavigate={handleNavigate} />}
        {currentPath === '/pricing' && (
          <PricingPage onNavigate={handleNavigate} />
        )}
        {currentPath === '/about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPath === '/contact' && (
          <ContactPage
            initialType={contactPrefill.type}
            initialBudget={contactPrefill.budget}
          />
        )}
      </main>

      <Footer
        audienceMode={audienceMode}
        onChangeAudience={setAudienceMode}
        onNavigate={handleNavigate}
        onOpenLegal={setLegalModal}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}

export default App;
