import React from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { Home, Camera, Users, Phone, User, Mic } from 'lucide-react';

const Navigation = () => {
  const { t } = useTranslation();
  const { currentPage, setCurrentPage, setIsVoiceMode, isVoiceMode } = useApp();
  const { currentUser } = useAuth();

  const navItems = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'diagnosis', label: t('diagnosis'), icon: Camera, protected: true },
    { id: 'community', label: t('community'), icon: Users, protected: true },
    { id: 'experts', label: t('experts'), icon: Phone, protected: true },
    { id: 'profile', label: t('profile'), icon: User, protected: true }
  ];

  const handleNavClick = (itemId) => {
    setCurrentPage(itemId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVoiceClick = () => {
    setIsVoiceMode(!isVoiceMode);
  };

  return (
    <nav className="bg-white shadow-md border-b sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-center space-x-1 md:space-x-4 py-3">
          {navItems.map(({ id, label, icon: Icon, protected: isProtected }) => {
            // Don't show protected routes if user is not logged in
            if (isProtected && !currentUser) return null;
            
            return (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={`flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-2 py-2 px-3 rounded-lg transition-all duration-200 ${
                  currentPage === id
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs md:text-sm font-medium">{label}</span>
              </button>
            );
          })}
          
          {/* Voice Mode Toggle */}
          {currentUser && (
            <button
              onClick={handleVoiceClick}
              className={`flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-2 py-2 px-3 rounded-lg transition-all duration-200 ${
                isVoiceMode
                  ? 'text-green-600 bg-green-50'
                  : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'
              }`}
            >
              <Mic className="h-5 w-5" />
              <span className="text-xs md:text-sm font-medium">{t('voiceMode') || 'Voice'}</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;