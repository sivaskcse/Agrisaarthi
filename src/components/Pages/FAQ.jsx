import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';

const FAQ = () => {
  const { t } = useTranslation();
  const [openItems, setOpenItems] = useState({});
  const [searchQuery, setSearchQuery] = useState('');

  const faqData = [
    {
      category: 'Getting Started',
      questions: [
        {
          question: 'How do I create an account on AgriSaarthi?',
          answer: 'Click the "Sign In" button in the header, then select "Sign up here" to create a new account. Fill in your details including name, email, password, and preferred language.'
        },
        {
          question: 'Is AgriSaarthi free to use?',
          answer: 'Yes, AgriSaarthi is free to use for basic features including AI chat, plant diagnosis, and community access. Expert consultations may have fees set by individual experts.'
        },
        {
          question: 'What languages does AgriSaarthi support?',
          answer: 'AgriSaarthi supports 15+ languages including English, Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Urdu, Arabic, French, and Spanish.'
        }
      ]
    },
    {
      category: 'AI Features',
      questions: [
        {
          question: 'How accurate is the AI plant disease diagnosis?',
          answer: 'Our AI uses advanced machine learning models trained on thousands of plant images with high accuracy rates. However, we recommend consulting local agricultural experts for critical decisions and treatment plans.'
        },
        {
          question: 'Can I use voice commands with the AI?',
          answer: 'Yes! Click the microphone icon to use voice recognition. You can speak in your native language and the AI will respond accordingly. Make sure to allow microphone permissions in your browser.'
        },
        {
          question: 'What types of crops can the AI help with?',
          answer: 'The AI can assist with all major crops including rice, wheat, maize, vegetables, fruits, cotton, sugarcane, and more. It provides advice on cultivation, pest management, diseases, and best practices.'
        }
      ]
    },
    {
      category: 'Expert Consultation',
      questions: [
        {
          question: 'How do I book a consultation with an expert?',
          answer: 'Go to the Experts page, browse available experts, and click "Book Consultation" on your preferred expert. Choose your consultation type (phone, video, or chat) and select an available time slot.'
        },
        {
          question: 'What are the consultation fees?',
          answer: 'Consultation fees vary by expert and typically range from ₹450-₹700 per session. The exact fee is displayed on each expert\'s profile before booking.'
        },
        {
          question: 'Can I get a refund if I\'m not satisfied?',
          answer: 'Yes, we have a satisfaction guarantee. If you\'re not satisfied with your consultation, contact our support team within 24 hours for a full refund.'
        }
      ]
    },
    {
      category: 'Community',
      questions: [
        {
          question: 'How do I share my farming experience in the community?',
          answer: 'Go to the Community page and click "New Post". You can share text, upload images, and tag your post with crop type and region to help other farmers find relevant content.'
        },
        {
          question: 'Can I ask questions in the community?',
          answer: 'Absolutely! The community is designed for farmers to help each other. Post your questions, share experiences, and learn from fellow farmers worldwide.'
        },
        {
          question: 'How do I find posts relevant to my region?',
          answer: 'Use the region and crop type filters on the Community page to find posts specific to your area and crops. You can also use the search function to find specific topics.'
        }
      ]
    },
    {
      category: 'Technical Support',
      questions: [
        {
          question: 'Why isn\'t voice recognition working?',
          answer: 'Voice recognition requires a secure connection (HTTPS) and microphone permissions. Make sure you\'re using Chrome browser, have allowed microphone access, and have a stable internet connection.'
        },
        {
          question: 'Can I use AgriSaarthi on my mobile phone?',
          answer: 'Yes! AgriSaarthi is fully responsive and works great on mobile devices. You can access all features including voice recognition, camera for plant diagnosis, and community features.'
        },
        {
          question: 'What should I do if the app is running slowly?',
          answer: 'Try refreshing the page, clearing your browser cache, or using a different browser. Make sure you have a stable internet connection for the best experience.'
        }
      ]
    }
  ];

  const toggleItem = (category, index) => {
    const key = `${category}-${index}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const filteredFAQ = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(item =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find quick answers to common questions about AgriSaarthi
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search FAQ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="max-w-4xl mx-auto">
          {filteredFAQ.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-green-500 pb-2">
                {category.category}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((item, index) => {
                  const key = `${category.category}-${index}`;
                  const isOpen = openItems[key];
                  
                  return (
                    <div key={index} className="bg-white rounded-lg shadow-md">
                      <button
                        onClick={() => toggleItem(category.category, index)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <h3 className="text-lg font-semibold text-gray-800 pr-4">
                          {item.question}
                        </h3>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                        )}
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {filteredFAQ.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No results found for "{searchQuery}"</p>
            <p className="text-gray-500 mt-2">Try different keywords or browse all categories</p>
          </div>
        )}

        {/* Contact Support */}
        <div className="bg-green-50 rounded-lg p-8 mt-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? Our support team is here to help!
          </p>
          <button className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQ;