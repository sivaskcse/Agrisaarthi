import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { locationService } from '../../utils/location';
import { MapPin, Loader, AlertCircle, CheckCircle } from 'lucide-react';

const LocationDetector = ({ onLocationDetected, className = '' }) => {
  const { t } = useTranslation();
  const [isDetecting, setIsDetecting] = useState(false);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);

  const detectLocation = async () => {
    setIsDetecting(true);
    setError(null);

    try {
      const position = await locationService.getCurrentPosition();
      const address = await locationService.getAddressFromCoordinates(
        position.coords.latitude,
        position.coords.longitude
      );
      
      setLocation(address);
      onLocationDetected && onLocationDetected(address);
    } catch (err) {
      setError(err.message);
      console.error('Location detection error:', err);
    } finally {
      setIsDetecting(false);
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <button
        onClick={detectLocation}
        disabled={isDetecting}
        className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isDetecting ? (
          <Loader className="h-4 w-4 animate-spin" />
        ) : (
          <MapPin className="h-4 w-4" />
        )}
        <span>
          {isDetecting ? t('loading') : t('detectLocation')}
        </span>
      </button>

      {location && (
        <div className="flex items-start space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-green-800">
              {t('locationDetected')}
            </p>
            <p className="text-sm text-green-700 mt-1">
              {location.formatted}
            </p>
            {location.city && location.state && (
              <p className="text-xs text-green-600 mt-1">
                {location.city}, {location.state}
              </p>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-start space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800">
              {t('locationError')}
            </p>
            <p className="text-sm text-red-700 mt-1">
              {error}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationDetector;