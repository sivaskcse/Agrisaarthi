import React from 'react';
import { useTranslation } from 'react-i18next';
import { AppProvider } from './contexts/AppContext';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Layout/Header';
import Navigation from './components/Layout/Navigation';
import Footer from './components/Layout/Footer';
import HomePage from './components/Home/HomePage';
import ImageDiagnosis from './components/Diagnosis/ImageDiagnosis';
import CommunityPosts from './components/Community/CommunityPosts';
import RealExpertPage from './components/Experts/RealExpertPage';
import UserProfile from './components/Auth/UserProfile';
import AboutUs from './components/Pages/AboutUs';
import Support from './components/Pages/Support';
import HelpCenter from './components/Pages/HelpCenter';
import FAQ from './components/Pages/FAQ';
import ContactUs from './components/Pages/ContactUs';
import PrivacyPolicy from './components/Pages/PrivacyPolicy';
import TermsOfService from './components/Pages/TermsOfService';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import { useApp } from './contexts/AppContext';

const AppContent = () => {
  const { currentPage } = useApp();
  const { t } = useTranslation();

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'diagnosis':
        return (
          <ProtectedRoute>
            <div className="min-h-screen bg-gray-50 py-8">
              <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                      {t('diagnosisTitle')} 🔬
                    </h1>
                    <p className="text-gray-600">
                      {t('diagnosisSubtitle')}
                    </p>
                  </div>
                  <ImageDiagnosis />
                </div>
              </div>
            </div>
          </ProtectedRoute>
        );
      case 'community':
        return (
          <ProtectedRoute>
            <CommunityPosts />
          </ProtectedRoute>
        );
      case 'experts':
        return (
          <ProtectedRoute>
            <RealExpertPage />
          </ProtectedRoute>
        );
      case 'profile':
        return (
          <ProtectedRoute>
            <UserProfile />
          </ProtectedRoute>
        );
      case 'aboutUs':
        return <AboutUs />;
      case 'support':
        return <Support />;
      case 'helpCenter':
        return <HelpCenter />;
      case 'faq':
        return <FAQ />;
      case 'contactUs':
        return <ContactUs />;
      case 'privacyPolicy':
        return <PrivacyPolicy />;
      case 'termsOfService':
        return <TermsOfService />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <Navigation />
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;