import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  AdsterraResponsiveHeaderBanner,
  AdsterraSocialBar,
} from './components/ads/AdsterraUnits';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';
import { TOOLS } from './data/tools';
import { useTheme } from './hooks/useTheme';
import { AboutPage } from './pages/AboutPage';
import { AllToolsPage } from './pages/AllToolsPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AdsterraSocialBar />
      <div className="min-h-screen flex flex-col bg-[#F5F8FF] text-[#172033] dark:bg-[#101827] dark:text-[#F1F5F9] transition-colors duration-150">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <AdsterraResponsiveHeaderBanner />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/all-tools" element={<AllToolsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />

            {/* Explicit registered route for every one of the 18 business tools */}
            {TOOLS.map((tool) => (
              <Route
                key={tool.id}
                path={tool.url}
                element={<ToolDetailPage slug={tool.slug} />}
              />
            ))}

            {/* Explicit 404 route for genuinely unknown URLs (never redirects silently) */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
