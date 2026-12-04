import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { PAGE_TITLES, type PageRoute } from './data/sppyntex';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageShell } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { FounderPage } from './pages/FounderPage';
import { JournalPage } from './pages/JournalPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/services',
  '/projects',
  '/founder',
  '/journal',
  '/contact',
];

function resolveRoute(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES.find((r) => r === normalized) ?? '/') as PageRoute;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentRoute];
  }, [currentRoute]);

  const navigate = (route: PageRoute) => {
    if (route === currentRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', route);
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage />;
      case '/projects':
        return <ProjectsPage />;
      case '/founder':
        return <FounderPage onNavigate={navigate} />;
      case '/journal':
        return <JournalPage />;
      case '/contact':
        return <ContactPage />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0E] text-[#F4F4F6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#7A1440] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar currentRoute={currentRoute} onNavigate={navigate} />

        <div id="main-content">
          <AnimatePresence mode="wait">
            <PageShell routeKey={currentRoute}>{renderPage()}</PageShell>
          </AnimatePresence>
        </div>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
