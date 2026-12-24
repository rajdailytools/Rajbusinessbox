import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import {
  AdsterraResponsiveHeaderBanner,
  AdsterraSocialBar,
} from './components/ads/AdsterraUnits';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';
import { COUNTRIES } from './data/countries';
import { BUSINESS_GUIDES } from './data/guides';
import { PUBLISHED_TOOLS } from './data/tools';
import { CountryPreferenceProvider } from './hooks/useCountryPreference';
import { FavoritesProvider } from './hooks/useFavorites';
import { useTheme } from './hooks/useTheme';
import { AboutFounderPage } from './pages/AboutFounderPage';
import { AboutPage } from './pages/AboutPage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';
import { CountryPage } from './pages/CountryPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { HomePage } from './pages/HomePage';
import { NetworkPage } from './pages/NetworkPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SavedPage } from './pages/SavedPage';
import { TermsPage } from './pages/TermsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';

const CategorySlugRedirect: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/all-tools?category=${encodeURIComponent(slug)}` : '/categories'} replace />;
};

const TopHeaderAdExceptHome: React.FC = () => {
  const { pathname } = useLocation();
  if (pathname === '/') return null;
  return (
    <div className="no-print w-full border-b border-[#E9D5FF]/70 dark:border-slate-800/70 bg-white/50 dark:bg-[#0D0F1E]/60">
      <AdsterraResponsiveHeaderBanner />
    </div>
  );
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
            <TopHeaderAdExceptHome />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/all-tools" element={<AllToolsPage />} />
                <Route path="/all-tools/" element={<AllToolsPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/categories/" element={<CategoriesPage />} />
                <Route path="/categories/:slug" element={<CategorySlugRedirect />} />
                <Route path="/guides" element={<GuidesPage />} />
                <Route path="/guides/" element={<GuidesPage />} />
                {BUSINESS_GUIDES.map((guide) => (
                  <React.Fragment key={guide.slug}>
                    <Route
                      path={`/guides/${guide.slug}`}
                      element={<GuideDetailPage slug={guide.slug} />}
                    />
                    <Route
                      path={`/guides/${guide.slug}/`}
                      element={<GuideDetailPage slug={guide.slug} />}
                    />
                  </React.Fragment>
                ))}
                {/* Standalone Countries directory removed from navigation; redirect cleanly */}
                <Route path="/countries" element={<Navigate to="/all-tools" replace />} />
                <Route path="/countries/" element={<Navigate to="/all-tools" replace />} />
                <Route path="/saved" element={<SavedPage />} />
                <Route path="/saved/" element={<SavedPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about/" element={<AboutPage />} />
                <Route path="/about-founder" element={<AboutFounderPage />} />
                <Route path="/about-founder/" element={<AboutFounderPage />} />
                <Route path="/network" element={<NetworkPage />} />
                <Route path="/network/" element={<NetworkPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/contact/" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/terms-and-conditions/" element={<TermsPage />} />
                <Route path="/disclaimer" element={<DisclaimerPage />} />
                <Route path="/disclaimer/" element={<DisclaimerPage />} />

                {/* Preserve legacy country URLs for existing deep links (unlisted in nav/footer/sitemap) */}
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
