import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { REGIONS } from '../../utils/languages';
import { User, Mail, Lock, Phone, MapPin, Globe, Eye, EyeOff, Loader, Sprout } from 'lucide-react';
import LanguageSelector from '../Language/LanguageSelector';
import LocationDetector from '../Location/LocationDetector';

const Register = ({ onSwitchToLogin, onClose }) => {
  const { t } = useTranslation();
  const { register, error, setError } = useAuth();
  const { setCurrentPage, setUserLocation } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    location: '',
    language: 'en'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [detectedLocation, setDetectedLocation] = useState(null);
  const [manualLocation, setManualLocation] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password) {
      setError(t('fillAllFields') || 'Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(t('passwordMismatch') || 'Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError(t('passwordTooShort') || 'Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    try {
      const locationToSave = detectedLocation || manualLocation || formData.location;
      await register(formData.email, formData.password, {
        name: formData.name,
        phone: formData.phone,
        location: locationToSave,
        language: formData.language
      });
      
      if (detectedLocation) {
        setUserLocation(detectedLocation);
      }
      
      alert(t('registrationSuccessful') || 'Registration successful! Please sign in with your credentials.');
      onSwitchToLogin();
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleLocationDetected = (location) => {
    setDetectedLocation(location);
    setFormData({
      ...formData,
      location: location.formatted
    });
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="text-center mb-8">
        <div className="flex justify-center items-center space-x-2 mb-4">
          <Sprout className="h-8 w-8 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-800">{t('registerTitle')}</h2>
        </div>
        <p className="text-gray-600">{t('registerSubtitle')}</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('fullName')} *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
              placeholder={t('enterFullName') || "Enter your full name"}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('email')} *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
              placeholder={t('enterEmail') || "Enter your email"}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('password')} *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
              placeholder={t('createPassword') || "Create a password"}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('confirmPassword')} *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
              placeholder={t('confirmYourPassword') || "Confirm your password"}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('phoneNumber')}
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
              placeholder={t('enterPhone') || "Enter your phone number"}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('location')}
          </label>
          
          <div className="space-y-3">
            {/* Location Detector */}
            <LocationDetector onLocationDetected={handleLocationDetected} />
            
            {/* Manual Location Input */}
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Or enter your location manually"
                value={manualLocation}
                onChange={(e) => setManualLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
              />
            </div>
            
            {/* Region Selector */}
            <div className="relative">
              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
              >
                <option value="">{t('selectRegion') || "Select your region"}</option>
                {REGIONS.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <LanguageSelector showLabel={true} />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
        >
          {loading && <Loader className="h-5 w-5 animate-spin" />}
          <span>{loading ? (t('creatingAccount') || 'Creating Account...') : (t('createAccount') || 'Create Account')}</span>
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-600">
          {t('alreadyHaveAccount') || 'Already have an account?'}{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-green-600 hover:text-green-700 font-medium"
          >
            {t('signInHere') || 'Sign in here'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;