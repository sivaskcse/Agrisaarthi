import React from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../contexts/AppContext';
import { Sprout, Heart, Globe } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const { setCurrentPage } = useApp();

  const supportLinks = [
    { key: 'support', label: t('support') },
    { key: 'helpCenter', label: t('helpCenter') },
    { key: 'faq', label: t('faq') },
    { key: 'contactUs', label: t('contactUs') },
    { key: 'aboutUs', label: t('aboutUs') },
    { key: 'privacyPolicy', label: t('privacyPolicy') },
    { key: 'termsOfService', label: t('termsOfService') }
  ];

  const handleNavigation = (key) => {
    setCurrentPage(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-green-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Sprout className="h-8 w-8 text-green-300" />
              <h2 className="text-xl font-bold">{t('appTitle')}</h2>
            </div>
            <p className="text-green-200 mb-4 text-sm">
              {t('welcomeMessage')}
            </p>
            <div className="flex items-center space-x-1 text-green-200 text-sm">
              <span>{t('madeWithLove')}</span>
              <Heart className="h-4 w-4 text-red-400" />
            </div>
          </div>

          {/* Support Links */}
          <div className="col-span-2">
            <h3 className="text-lg font-semibold mb-4">{t('quickLinks')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {supportLinks.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => handleNavigation(key)}
                  className="text-left text-green-200 hover:text-white transition-colors text-sm py-1"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-green-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-green-200 text-sm">
            © 2024 {t('appTitle')}. {t('allRightsReserved')}.
          </p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Globe className="h-4 w-4 text-green-300" />
            <span className="text-green-200 text-sm">{t('availableLanguages')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;