import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../contexts/AppContext';
import { farmingTipsService } from '../../utils/weatherService';
import { RefreshCw, MapPin, Thermometer, Droplets, Wind, Calendar, AlertTriangle } from 'lucide-react';

const DynamicFarmingTips = () => {
  const { t } = useTranslation();
  const { userLocation, currentLanguage } = useApp();
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  useEffect(() => {
    loadDynamicTips();
  }, [userLocation, currentLanguage]);

  useEffect(() => {
    if (tips.length > 0) {
      const interval = setInterval(() => {
        setCurrentTipIndex((prev) => (prev + 1) % tips.length);
      }, 5000); // Change tip every 5 seconds
      
      return () => clearInterval(interval);
    }
  }, [tips]);

  const loadDynamicTips = async () => {
    setLoading(true);
    try {
      const dynamicTips = await farmingTipsService.getDynamicTips(
        userLocation, 
        currentLanguage.code
      );
      setTips(dynamicTips);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error loading dynamic tips:', error);
      // Fallback to default tips
      const defaultTips = farmingTipsService.getDefaultTips(currentLanguage.code);
      setTips(defaultTips);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default: return null;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'temperature': return <Thermometer className="h-4 w-4 text-orange-500" />;
      case 'humidity': return <Droplets className="h-4 w-4 text-blue-500" />;
      case 'wind': return <Wind className="h-4 w-4 text-gray-500" />;
      case 'season': return <Calendar className="h-4 w-4 text-green-500" />;
      case 'location': return <MapPin className="h-4 w-4 text-purple-500" />;
      default: return null;
    }
  };

  if (!userLocation) {
    return null; // Don't show tips if no location is selected
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-800">
            {t('smartFarmingTips') || 'Smart Farming Tips'} 🧠
          </h3>
          <div className="animate-spin">
            <RefreshCw className="h-5 w-5 text-green-600" />
          </div>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800">
          {t('smartFarmingTips') || 'Smart Farming Tips'} 🧠
        </h3>
        <div className="flex items-center space-x-2">
          {lastUpdated && (
            <span className="text-xs text-gray-500">
              {t('updated') || 'Updated'}: {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={loadDynamicTips}
            className="p-1 text-green-600 hover:text-green-700 transition-colors"
            title={t('refresh') || 'Refresh tips'}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Moving Tips Display */}
      {tips.length > 0 && (
        <div className="mb-4 p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg border border-green-200">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-lg animate-bounce">{tips[currentTipIndex]?.icon}</span>
            <span className="text-sm font-medium text-green-800">
              Tip {currentTipIndex + 1} of {tips.length}
            </span>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed animate-fade-in">
            {tips[currentTipIndex]?.tip}
          </p>
        </div>
      )}

      {userLocation && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center space-x-2 text-blue-700">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">
              {t('locationBasedTips') || 'Location-based tips for'}: {userLocation.city || userLocation.formatted}
            </span>
          </div>
        </div>
      )}

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {tips.map((tip, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-l-4 ${getPriorityColor(tip.priority)}`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex items-center space-x-1">
                <span className="text-lg">{tip.icon}</span>
                {getTypeIcon(tip.type)}
                {getPriorityIcon(tip.priority)}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {tip.tip}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    tip.priority === 'high' ? 'bg-red-100 text-red-700' :
                    tip.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {tip.priority === 'high' ? (t('urgent') || 'Urgent') :
                     tip.priority === 'medium' ? (t('important') || 'Important') :
                     (t('general') || 'General')}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">
                    {tip.type}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {tips.length === 0 && (
        <div className="text-center py-6">
          <div className="text-gray-400 mb-2">🌾</div>
          <p className="text-gray-600 text-sm text-center">
            {t('noTipsAvailable') || 'No specific tips available. Enable location for personalized advice.'}
          </p>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          {t('tipsDisclaimer') || 'Tips are based on current weather, season, and location. Always consult local agricultural experts for specific advice.'}
        </p>
      </div>
    </div>
  );
};

export default DynamicFarmingTips;