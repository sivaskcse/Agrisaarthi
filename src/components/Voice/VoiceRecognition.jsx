import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { speechService } from '../../utils/speech';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';

const VoiceRecognition = ({ onResult, onError }) => {
  const { currentLanguage, isListening, setIsListening, isSpeaking, setIsSpeaking } = useApp();
  const [transcript, setTranscript] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const init = speechService.initializeSpeechRecognition();
    setIsInitialized(init);
    
    if (init) {
      speechService.setLanguage(currentLanguage.code);
    }
  }, [currentLanguage]);

  const getErrorMessage = (errorType) => {
    switch (errorType) {
      case 'network':
        return 'Network error: Speech service unavailable. Please check your internet connection, try a different browser, or disable VPN/firewall temporarily.';
      case 'not-allowed':
        return 'Microphone access denied. Please allow microphone permissions.';
      case 'no-speech':
        return 'No speech detected. Please try speaking again.';
      case 'audio-capture':
        return 'Microphone not found. Please check your microphone connection.';
      case 'service-not-allowed':
        return 'Speech recognition service not available.';
      default:
        return `Speech recognition error: ${errorType}`;
    }
  };

  const startListening = () => {
    if (!isInitialized) {
      const errorMsg = 'Speech recognition not supported in this browser';
      setError(errorMsg);
      onError && onError(errorMsg);
      return;
    }

    setError(null);
    const success = speechService.startListening({
      onResult: (text) => {
        setTranscript(text);
        setIsListening(false);
        setError(null);
        onResult && onResult(text);
      },
      onError: (error) => {
        const errorMsg = getErrorMessage(error);
        setError(errorMsg);
        setIsListening(false);
        onError && onError(errorMsg);
      },
      onEnd: () => {
        setIsListening(false);
      }
    });

    if (success) {
      setIsListening(true);
      setTranscript('');
    }
  };

  const stopListening = () => {
    speechService.stopListening();
    setIsListening(false);
    setError(null);
  };

  const speak = (text) => {
    setIsSpeaking(true);
    speechService.speak(text, currentLanguage.code);
    
    // Estimate speaking duration and reset state
    const duration = Math.max(2000, text.length * 50);
    setTimeout(() => {
      setIsSpeaking(false);
    }, duration);
  };

  const stopSpeaking = () => {
    speechService.stopSpeaking();
    setIsSpeaking(false);
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Voice Control Buttons */}
      <div className="flex items-center space-x-4">
        <button
          onClick={isListening ? stopListening : startListening}
          disabled={!isInitialized}
          className={`p-4 rounded-full transition-all duration-200 ${
            isListening
              ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
              : 'bg-green-500 hover:bg-green-600 text-white'
          } ${!isInitialized ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isListening ? (
            <MicOff className="h-6 w-6" />
          ) : (
            <Mic className="h-6 w-6" />
          )}
        </button>

        <button
          onClick={isSpeaking ? stopSpeaking : () => speak('Hello, I am AgriSaarthi, your agricultural assistant.')}
          className={`p-4 rounded-full transition-all duration-200 ${
            isSpeaking
              ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          {isSpeaking ? (
            <VolumeX className="h-6 w-6" />
          ) : (
            <Volume2 className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Status Display */}
      <div className="text-center">
        {isListening && (
          <div className="flex items-center space-x-2 text-green-600">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Listening...</span>
          </div>
        )}
        
        {isSpeaking && (
          <div className="flex items-center space-x-2 text-blue-600">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Speaking...</span>
          </div>
        )}

        {error && (
          <div className="flex items-center space-x-2 text-red-600">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm font-medium">Error</span>
          </div>
        )}

        {transcript && (
          <div className="mt-2 p-3 bg-gray-100 rounded-lg max-w-md">
            <p className="text-sm text-gray-700">
              <span className="font-medium">You said:</span> {transcript}
            </p>
          </div>
        )}

        {error && (
          <div className="mt-2 p-3 bg-red-100 border border-red-300 rounded-lg max-w-md">
            <p className="text-sm text-red-700">
              <span className="font-medium">Error:</span> {error}
            </p>
            {error.includes('Network error') && (
              <div className="mt-2 text-xs text-red-600">
                <p className="font-medium">Troubleshooting steps:</p>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li>Check your internet connection</li>
                  <li>Try a different browser (Chrome recommended)</li>
                  <li>Disable VPN or firewall temporarily</li>
                  <li>Ensure microphone permissions are granted</li>
                  <li>Refresh the page and try again</li>
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Voice Wave Animation */}
      {isListening && (
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-green-500 rounded-full animate-pulse"
              style={{
                height: `${Math.random() * 20 + 10}px`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: '0.5s'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default VoiceRecognition;