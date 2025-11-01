import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../utils/languages';
import { speechService } from '../utils/speech';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const [user, setUser] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState(SUPPORTED_LANGUAGES[0]);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [userLocation, setUserLocation] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('agri-saarthi-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedLanguage = localStorage.getItem('agri-saarthi-language');
    if (savedLanguage) {
      const language = SUPPORTED_LANGUAGES.find(lang => lang.code === savedLanguage);
      if (language) {
        setCurrentLanguage(language);
        // Update i18n language
        i18n.changeLanguage(language.code);
        // Update speech service language
        speechService.setLanguage(language.code);
      }
    }

    const savedLocation = localStorage.getItem('agri-saarthi-location');
    if (savedLocation) {
      setUserLocation(JSON.parse(savedLocation));
    }
  }, []);

  // Save user to localStorage when changed
  useEffect(() => {
    if (user) {
      localStorage.setItem('agri-saarthi-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('agri-saarthi-user');
    }
  }, [user]);

  // Save language to localStorage when changed
  useEffect(() => {
    localStorage.setItem('agri-saarthi-language', currentLanguage.code);
    // Update i18n language
    i18n.changeLanguage(currentLanguage.code);
    // Update speech service language
    speechService.setLanguage(currentLanguage.code);
  }, [currentLanguage]);

  // Save location to localStorage when changed
  useEffect(() => {
    if (userLocation) {
      localStorage.setItem('agri-saarthi-location', JSON.stringify(userLocation));
    } else {
      localStorage.removeItem('agri-saarthi-location');
    }
  }, [userLocation]);

  const value = {
    user,
    setUser,
    currentLanguage,
    setCurrentLanguage,
    isVoiceMode,
    setIsVoiceMode,
    isListening,
    setIsListening,
    isSpeaking,
    setIsSpeaking,
    currentPage,
    setCurrentPage,
    userLocation,
    setUserLocation
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};