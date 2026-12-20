import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import {
  AdsterraResponsiveHeaderBanner,
  AdsterraSocialBar,
} from './components/ads/AdsterraUnits';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';
import { COUNTRIES } from './data/countries';
import { PUBLISHED_TOOLS } from './data/tools';
import { CountryPreferenceProvider } from './hooks/useCountryPreference';
import { FavoritesProvider } from './hooks/useFavorites';
import { useTheme } from './hooks/useTheme';
import { AboutPage } from './pages/AboutPage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';
import { CountriesPage } from './pages/CountriesPage';
import { CountryPage } from './pages/CountryPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SavedPage } from './pages/SavedPage';
import { TermsPage } from './pages/TermsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';

const CategorySlugRedirect: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/all-tools?category=${encodeURIComponent(slug)}` : '/categories'} replace />;
};

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <CountryPreferenceProvider>
      <FavoritesProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AdsterraSocialBar />
          <div className="min-h-screen flex flex-col text-[#172554] dark:text-[#F1F5F9] transition-colors duration-150 pb-24 md:pb-0">
            <Header theme={theme} onToggleTheme={toggleTheme} />
            <AdsterraResponsiveHeaderBanner />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/all-tools" element={<AllToolsPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/categories/:slug" element={<CategorySlugRedirect />} />
                <Route path="/countries" element={<CountriesPage />} />
                <Route path="/saved" element={<SavedPage />} />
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
            <BottomNav />
          </div>
        </BrowserRouter>
      </FavoritesProvider>
    </CountryPreferenceProvider>
  );
}
