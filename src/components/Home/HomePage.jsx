import React from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import VoiceRecognition from '../Voice/VoiceRecognition';
import LocationDetector from '../Location/LocationDetector';
import DynamicFarmingTips from './DynamicFarmingTips';
import { Sprout, Mic, Camera, Users, Phone, Globe } from 'lucide-react';

const HomePage = () => {
  const { t } = useTranslation();
  const { currentLanguage, isVoiceMode, setCurrentPage, setUserLocation } = useApp();
  const { currentUser } = useAuth();

  const features = [
    {
      id: 'voice',
      title: t('voiceAssistant'),
      description: t('voiceAssistantDesc'),
      icon: Mic,
      color: 'bg-green-500',
      onClick: () => setCurrentPage('chat')
    },
    {
      id: 'diagnosis',
      title: t('plantDiagnosis'),
      description: t('plantDiagnosisDesc'),
      icon: Camera,
      color: 'bg-blue-500',
      onClick: () => setCurrentPage('diagnosis')
    },
    {
      id: 'community',
      title: t('communityTitle'),
      description: t('communityDesc'),
      icon: Users,
      color: 'bg-purple-500',
      onClick: () => setCurrentPage('community')
    },
    {
      id: 'experts',
      title: t('expertHelp'),
      description: t('expertHelpDesc'),
      icon: Phone,
      color: 'bg-orange-500',
      onClick: () => setCurrentPage('experts')
    }
  ];

  const handleLocationDetected = (location) => {
    setUserLocation(location);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-3 mb-4">
            <Sprout className="h-12 w-12 text-green-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              {t('appTitle')}
            </h1>
          </div>
          <p className="text-xl text-gray-600 mb-2">
            {t('appSubtitle')}
          </p>
        </div>

        {/* Welcome Message */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {t('welcome')} {currentUser ? (currentUser.displayName || currentUser.name) : 'Farmer'}! 🌾
          </h2>
          <p className="text-gray-600 mb-6">
            {t('welcomeMessage')}
          </p>
          
          {/* Location Detection */}
          <div className="mb-6">
            <LocationDetector onLocationDetected={handleLocationDetected} />
          </div>
          
          {/* Voice Recognition Component */}
          {isVoiceMode && (
            <div className="bg-green-50 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-medium text-green-800 mb-3">
                {t('voiceAssistant')} Ready
              </h3>
              <VoiceRecognition 
                onResult={(text) => {
                  console.log('Voice input:', text);
                  // Handle voice input
                }}
                onError={(error) => {
                  console.error('Voice error:', error);
                }}
              />
            </div>
          )}
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              onClick={feature.onClick}
              className="bg-white rounded-xl shadow-lg p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className={`${feature.color} p-3 rounded-lg inline-block mb-4`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Dynamic Farming Tips */}
        <DynamicFarmingTips />
      </div>
    </div>
  );
};

export default HomePage;