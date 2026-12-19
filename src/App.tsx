import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  AdsterraResponsiveHeaderBanner,
  AdsterraSocialBar,
} from './components/ads/AdsterraUnits';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';
import { COUNTRIES } from './data/countries';
import { PUBLISHED_TOOLS } from './data/tools';
import { CountryPreferenceProvider } from './hooks/useCountryPreference';
import { useTheme } from './hooks/useTheme';
import { AboutPage } from './pages/AboutPage';
import { AllToolsPage } from './pages/AllToolsPage';
import { ContactPage } from './pages/ContactPage';
import { CountryPage } from './pages/CountryPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <CountryPreferenceProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AdsterraSocialBar />
        <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#14213D] dark:bg-[#0B1220] dark:text-[#F1F5F9] transition-colors duration-150">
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

              {/* Explicit routes for all 10 international countries (with & without trailing slash) */}
              {COUNTRIES.map((country) => (
                <React.Fragment key={country.code}>
                  <Route
                    path={`/country/${country.slug}`}
                    element={<CountryPage countryCode={country.code} />}
                  />
                  <Route
                    path={`/country/${country.slug}/`}
                    element={<CountryPage countryCode={country.code} />}
                  />
                </React.Fragment>
              ))}

              {/* Explicit registered routes for all published business tools */}
              {PUBLISHED_TOOLS.map((tool) => (
                <Route
                  key={tool.id}
                  path={tool.url}
                  element={<ToolDetailPage slug={tool.slug} />}
                />
              ))}

              {/* Explicit 404 route for genuinely unknown URLs */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CountryPreferenceProvider>
  );
}
