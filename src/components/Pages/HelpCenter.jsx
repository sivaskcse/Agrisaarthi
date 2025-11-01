import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Book, Video, MessageCircle, Phone } from 'lucide-react';

const HelpCenter = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');

  const helpCategories = [
    {
      icon: Book,
      title: 'Getting Started',
      description: 'Learn the basics of using AgriSaarthi',
      articles: [
        'How to create an account',
        'Setting up your profile',
        'Choosing your language',
        'Understanding the interface'
      ]
    },
    {
      icon: MessageCircle,
      title: 'AI Chat Assistant',
      description: 'Get help with the AI chat features',
      articles: [
        'How to chat with AI',
        'Voice recognition setup',
        'Language support',
        'Getting better responses'
      ]
    },
    {
      icon: Video,
      title: 'Plant Diagnosis',
      description: 'Learn about plant disease detection',
      articles: [
        'Taking good plant photos',
        'Understanding diagnosis results',
        'Treatment recommendations',
        'When to consult experts'
      ]
    },
    {
      icon: Phone,
      title: 'Expert Consultation',
      description: 'Connect with agricultural experts',
      articles: [
        'Finding the right expert',
        'Booking consultations',
        'Preparing for consultations',
        'Payment and pricing'
      ]
    }
  ];

  const faqItems = [
    {
      question: 'How do I change the language?',
      answer: 'Click on the language selector in the header (globe icon) and choose your preferred language. The entire interface will update automatically.'
    },
    {
      question: 'Is the plant diagnosis accurate?',
      answer: 'Our AI uses advanced machine learning models trained on thousands of plant images. While highly accurate, we recommend consulting with local agricultural experts for critical decisions.'
    },
    {
      question: 'How do I enable voice features?',
      answer: 'Click the microphone icon in the header or navigation. Make sure you allow microphone permissions when prompted by your browser.'
    },
    {
      question: 'Can I use AgriSaarthi offline?',
      answer: 'Some features like saved information can be accessed offline, but AI features require an internet connection for the best experience.'
    },
    {
      question: 'How do I contact support?',
      answer: 'You can reach our support team through the Contact Us page, or use the live chat feature available on all pages.'
    }
  ];

  const filteredFAQ = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Help Center
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to your questions and learn how to make the most of AgriSaarthi
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
            />
          </div>
        </div>

        {/* Help Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {helpCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="bg-green-100 p-3 rounded-full inline-block mb-4">
                <category.icon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {category.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {category.description}
              </p>
              <ul className="space-y-2">
                {category.articles.map((article, articleIndex) => (
                  <li key={articleIndex} className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                    • {article}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {filteredFAQ.map((item, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {item.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>

          {filteredFAQ.length === 0 && searchQuery && (
            <div className="text-center py-8">
              <p className="text-gray-600">No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;