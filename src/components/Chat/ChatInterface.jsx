import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { aiService } from '../../utils/aiIntegration';
import { collection, addDoc, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Send, Bot, User, Loader, Volume2, Mic } from 'lucide-react';
import { speechService } from '../../utils/speech';
import VoiceRecognition from '../Voice/VoiceRecognition';

const ChatInterface = () => {
  const { t } = useTranslation();
  const { currentLanguage, userLocation, isVoiceMode } = useApp();
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load chat history from Firestore
  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, 'queries'),
      where('userId', '==', currentUser.uid),
      where('type', '==', 'text'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const history = [];
      querySnapshot.forEach((doc) => {
        history.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date()
        });
      });
      setChatHistory(history.reverse());
      
      // Set initial welcome message if no history
      if (history.length === 0) {
        setMessages([{
          id: 1,
          type: 'bot',
          content: t('chatWelcome') || `Hello! I'm AgriSaarthi, your agricultural assistant. How can I help you today?`,
          timestamp: new Date()
        }]);
      } else {
        // Load recent messages
        const recentMessages = history.slice(-10).map((item, index) => [
          {
            id: `user-${index}`,
            type: 'user',
            content: item.text,
            timestamp: item.createdAt
          },
          {
            id: `bot-${index}`,
            type: 'bot',
            content: item.response,
            timestamp: item.createdAt
          }
        ]).flat();
        
        setMessages([
          {
            id: 0,
            type: 'bot',
            content: t('chatWelcome') || `Hello! I'm AgriSaarthi, your agricultural assistant. How can I help you today?`,
            timestamp: new Date()
          },
          ...recentMessages
        ]);
      }
    });

    return () => unsubscribe();
  }, [currentUser, t]);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await aiService.getChatResponse(text, currentLanguage.code, {
        userId: currentUser?.uid,
        location: userLocation?.formatted || currentUser?.location,
        language: currentLanguage.code
      });

      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: response.response || 'I apologize, but I could not process your request at the moment. Please try again.',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);

      // Save query to database if user is logged in
      if (currentUser) {
        await addDoc(collection(db, 'queries'), {
          userId: currentUser.uid,
          text: text,
          response: response.response,
          language: currentLanguage.code,
          type: 'text',
          location: userLocation?.formatted || '',
          createdAt: new Date()
        });
      }
    } catch (error) {
      console.error('Error getting chat response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'I apologize, but I encountered an error. Please try again or contact support if the issue persists.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputText);
    }
  };

  const speakMessage = (text) => {
    speechService.speak(text, currentLanguage.code);
  };

  const handleVoiceResult = (text) => {
    setInputText(text);
    handleSendMessage(text);
  };

  return (
    <div className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden" style={{ height: 'calc(100vh - 300px)' }}>
      {/* Chat Header */}
      <div className="bg-green-600 text-white p-4 flex items-center space-x-2">
        <Bot className="h-6 w-6" />
        <div>
          <h3 className="font-semibold">{t('appTitle')} Assistant</h3>
          <p className="text-sm text-green-200">{t('chatSubtitle') || 'Ask me anything about farming!'}</p>
        </div>
      </div>

      {/* Voice Recognition Section */}
      {isVoiceMode && (
        <div id="voice-section" className="bg-green-50 p-4 border-b">
          <h4 className="text-lg font-medium text-green-800 mb-3">
            {t('voiceAssistant')} Ready
          </h4>
          <VoiceRecognition 
            onResult={handleVoiceResult}
            onError={(error) => {
              console.error('Voice error:', error);
            }}
          />
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.type === 'user'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              <div className="flex items-start space-x-2">
                {message.type === 'bot' && <Bot className="h-4 w-4 mt-0.5 text-green-600" />}
                {message.type === 'user' && <User className="h-4 w-4 mt-0.5" />}
                <div className="flex-1">
                  <p className="text-sm">{message.content}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs opacity-75">
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                    {message.type === 'bot' && (
                      <button
                        onClick={() => speakMessage(message.content)}
                        className="ml-2 text-xs opacity-75 hover:opacity-100 transition-opacity"
                        title={t('speakResponse') || 'Speak response'}
                      >
                        <Volume2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <Bot className="h-4 w-4 text-green-600" />
                <Loader className="h-4 w-4 animate-spin" />
                <span className="text-sm">{t('thinking') || 'AgriSaarthi is thinking...'}</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`${t('typeMessage') || 'Type your message in'} ${currentLanguage.name}...`}
            className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            disabled={isLoading}
          />
          <button
            onClick={() => handleSendMessage(inputText)}
            disabled={isLoading || !inputText.trim()}
            className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;