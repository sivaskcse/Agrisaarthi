import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { MessageCircle, Clock, Trash2, Search } from 'lucide-react';

const ChatHistory = () => {
  const { t } = useTranslation();
  const { currentUser } = useAuth();
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChat, setSelectedChat] = useState(null);

  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, 'queries'),
      where('userId', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const chats = [];
      querySnapshot.forEach((doc) => {
        chats.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date()
        });
      });
      setChatHistory(chats);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const filteredChats = chatHistory.filter(chat =>
    chat.text?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.response?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (date) => {
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return t('today') || 'Today';
    if (diffDays === 2) return t('yesterday') || 'Yesterday';
    if (diffDays <= 7) return `${diffDays} ${t('daysAgo') || 'days ago'}`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <MessageCircle className="h-6 w-6 mr-2 text-green-600" />
          {t('chatHistory')}
        </h2>
        
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder={t('search') + '...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {filteredChats.length === 0 ? (
        <div className="text-center py-8">
          <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            {searchQuery ? t('noSearchResults') || 'No search results found' : t('noChatHistory') || 'No chat history yet'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredChats.map((chat) => (
            <div
              key={chat.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedChat(selectedChat === chat.id ? null : chat.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-500">
                      {formatDate(chat.createdAt)}
                    </span>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {chat.language || 'en'}
                    </span>
                    {chat.type && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        {chat.type}
                      </span>
                    )}
                  </div>
                  
                  <div className="mb-2">
                    <p className="font-medium text-gray-800 mb-1">
                      {t('yourQuestion') || 'Your Question:'}
                    </p>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {chat.text}
                    </p>
                  </div>

                  {selectedChat === chat.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="font-medium text-gray-800 mb-2">
                        {t('aiResponse') || 'AI Response:'}
                      </p>
                      <p className="text-gray-600 text-sm whitespace-pre-wrap">
                        {chat.response}
                      </p>
                      
                      {chat.diagnosis && (
                        <div className="mt-4 p-3 bg-green-50 rounded-lg">
                          <p className="font-medium text-green-800 mb-2">
                            {t('diagnosisResult')}
                          </p>
                          <div className="text-sm text-green-700">
                            <p><strong>{t('disease')}:</strong> {chat.diagnosis.disease}</p>
                            <p><strong>{t('confidence')}:</strong> {(chat.diagnosis.confidence * 100).toFixed(1)}%</p>
                            <p><strong>{t('severity')}:</strong> {chat.diagnosis.severity}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // Add delete functionality here
                  }}
                  className="text-gray-400 hover:text-red-500 transition-colors ml-2"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatHistory;