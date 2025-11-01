import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { Sprout, User, LogOut, History, MapPin } from 'lucide-react';
import AuthModal from '../Auth/AuthModal';
import LanguageSelector from '../Language/LanguageSelector';
import LocationDetector from '../Location/LocationDetector';

const Header = () => {
  const { t } = useTranslation();
  const { setCurrentPage, userLocation, setUserLocation } = useApp();
  const { currentUser, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setShowUserMenu(false);
      setCurrentPage('home');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleLocationDetected = (location) => {
    setUserLocation(location);
    setShowLocationModal(false);
  };

  return (
    <>
      <header className="bg-green-600 text-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div 
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => setCurrentPage('home')}
            >
              <Sprout className="h-8 w-8 text-green-100" />
              <h1 className="text-xl font-bold">{t('appTitle')}</h1>
            </div>

            {/* Right side controls */}
            <div className="flex items-center space-x-4">
              {/* Location Selector */}
              <button
                onClick={() => setShowLocationModal(true)}
                className="flex items-center space-x-1 bg-green-700 hover:bg-green-600 px-3 py-2 rounded-lg transition-colors"
                title="Select Location"
              >
                <MapPin className="h-4 w-4" />
                <span className="hidden sm:inline text-sm">{userLocation?.city || 'Location'}</span>
              </button>

              {/* Language Selector */}
              <LanguageSelector compact={true} showLabel={false}/>

              {/* User Profile */}
              <div className="relative">
                {currentUser ? (
                  <div>
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center space-x-2 bg-green-700 hover:bg-green-600 px-3 py-2 rounded-lg transition-colors"
                    >
                      <User className="h-5 w-5" />
                      <span className="hidden sm:inline text-sm">
                        {currentUser.displayName || currentUser.name || 'User'}
                      </span>
                    </button>
                    
                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-50">
                        <div className="py-2">
                          <div className="px-4 py-2 border-b border-gray-200">
                            <p className="text-sm font-medium text-gray-800">
                              {currentUser.displayName || currentUser.name}
                            </p>
                            <p className="text-xs text-gray-500">{currentUser.email}</p>
                          </div>
                          <button
                            onClick={() => {
                              setCurrentPage('profile');
                              setShowUserMenu(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                          >
                            <User className="h-4 w-4" />
                            <span>{t('myProfile')}</span>
                          </button>
                          <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                          >
                            <LogOut className="h-4 w-4" />
                            <span>{t('signOut')}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="bg-green-700 hover:bg-green-600 px-4 py-2 rounded-lg transition-colors text-sm"
                  >
                    {t('signIn')}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* User Menu Overlay */}
      {showUserMenu && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setShowUserMenu(false)}
        />
      )}
      
      {/* Location Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Select Your Location</h2>
            <LocationDetector onLocationDetected={handleLocationDetected} />
            <button
              onClick={() => setShowLocationModal(false)}
              className="mt-4 w-full bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      
      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode="login"
      />
    </>
  );
};

export default Header;