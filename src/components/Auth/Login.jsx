import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { Mail, Lock, Eye, EyeOff, Loader, Sprout, MapPin } from 'lucide-react';
import LocationDetector from '../Location/LocationDetector';

const Login = ({ onSwitchToRegister, onClose }) => {
  const { login, setError } = useAuth();
  const { setCurrentPage, setUserLocation } = useApp();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showLocationSelector, setShowLocationSelector] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await login(formData.email, formData.password);
      setShowLocationSelector(true);
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleLocationDetected = (location) => {
    setUserLocation(location);
    setShowLocationSelector(false);
    onClose();
    setCurrentPage('home');
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {!showLocationSelector ? (
        <>
          <div className="text-center mb-8">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <Sprout className="h-8 w-8 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
            </div>
            <p className="text-gray-600">Sign in to your AgriSaarthi account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
                  placeholder="Enter your password"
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

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
            >
              {loading && <Loader className="h-5 w-5 animate-spin" />}
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>
            </button>
          </form>
        </>
      ) : (
        <div className="text-center">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <MapPin className="h-8 w-8 text-green-600" />
            <h2 className="text-2xl font-bold text-gray-800">Select Your Location</h2>
          </div>
          <p className="text-gray-600 mb-6">
            Please select your location to get personalized farming tips and find nearby experts.
          </p>
          <LocationDetector onLocationDetected={handleLocationDetected} />
          <button
            onClick={() => {
              setShowLocationSelector(false);
              onClose();
              setCurrentPage('home');
            }}
            className="mt-4 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Skip for now
          </button>
        </div>
      )}
      
      <div className="mt-6 text-center">
        <p className="text-gray-600">
          Don't have an account?{' '}
          <button
            onClick={onSwitchToRegister}
            className="text-green-600 hover:text-green-700 font-medium"
          >
            Sign up here
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
