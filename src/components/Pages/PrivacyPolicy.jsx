import React from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, Eye, Lock, Users, Database, Globe } from 'lucide-react';

const PrivacyPolicy = () => {
  const { t } = useTranslation();

  const sections = [
    {
      icon: Database,
      title: 'Information We Collect',
      content: [
        'Personal information you provide when creating an account (name, email, phone number)',
        'Location data to provide region-specific agricultural advice',
        'Images you upload for plant disease diagnosis',
        'Chat conversations with our AI assistant',
        'Community posts and interactions',
        'Usage data and analytics to improve our services'
      ]
    },
    {
      icon: Eye,
      title: 'How We Use Your Information',
      content: [
        'Provide personalized agricultural advice and recommendations',
        'Connect you with relevant experts in your area',
        'Improve our AI models and diagnostic accuracy',
        'Send you important updates and notifications',
        'Analyze usage patterns to enhance user experience',
        'Ensure platform security and prevent fraud'
      ]
    },
    {
      icon: Users,
      title: 'Information Sharing',
      content: [
        'We do not sell your personal information to third parties',
        'Expert consultations may share relevant information with chosen experts',
        'Community posts are visible to other users as intended',
        'Anonymized data may be used for research and development',
        'Legal compliance may require information disclosure when required by law'
      ]
    },
    {
      icon: Lock,
      title: 'Data Security',
      content: [
        'All data is encrypted in transit and at rest',
        'Secure authentication using industry-standard protocols',
        'Regular security audits and vulnerability assessments',
        'Limited access to personal data on a need-to-know basis',
        'Secure cloud infrastructure with backup and recovery systems'
      ]
    },
    {
      icon: Globe,
      title: 'International Users',
      content: [
        'AgriSaarthi serves users globally with respect for local privacy laws',
        'Data may be processed in different countries where our services operate',
        'We comply with GDPR for European users',
        'Users can request data portability and deletion',
        'Local data protection rights are respected and honored'
      ]
    },
    {
      icon: Shield,
      title: 'Your Rights',
      content: [
        'Access and review your personal information',
        'Correct or update your account information',
        'Delete your account and associated data',
        'Opt-out of non-essential communications',
        'Request data portability in machine-readable format',
        'File complaints with relevant data protection authorities'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-3 mb-6">
            <Shield className="h-16 w-16 text-green-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              Privacy Policy
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: December 2024
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Our Commitment to Privacy
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            At AgriSaarthi, we are committed to protecting your privacy and ensuring the security of your personal information. 
            This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you use our 
            agricultural assistance platform.
          </p>
          <p className="text-gray-600 leading-relaxed">
            By using AgriSaarthi, you agree to the collection and use of information in accordance with this policy. 
            We will not use or share your information with anyone except as described in this Privacy Policy.
          </p>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-3 rounded-full">
                  <section.icon className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {section.title}
                </h2>
              </div>
              
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Data Retention */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Data Retention
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We retain your personal information only for as long as necessary to provide you with our services and as 
            described in this Privacy Policy. We will retain and use your information to the extent necessary to comply 
            with our legal obligations, resolve disputes, and enforce our policies.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Retention Periods:</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Account information: Retained while account is active</li>
              <li>• Chat history: Retained for 2 years for service improvement</li>
              <li>• Plant diagnosis images: Retained for 1 year unless deleted by user</li>
              <li>• Community posts: Retained indefinitely unless deleted by user</li>
              <li>• Usage analytics: Anonymized and retained for 3 years</li>
            </ul>
          </div>
        </div>

        {/* Cookies and Tracking */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Cookies and Tracking Technologies
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We use cookies and similar tracking technologies to enhance your experience on our platform. 
            These technologies help us remember your preferences, analyze usage patterns, and provide personalized content.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Essential Cookies</h3>
              <p className="text-sm text-gray-600">Required for basic platform functionality and security.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Analytics Cookies</h3>
              <p className="text-sm text-gray-600">Help us understand how users interact with our platform.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Preference Cookies</h3>
              <p className="text-sm text-gray-600">Remember your language and regional settings.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Marketing Cookies</h3>
              <p className="text-sm text-gray-600">Used to provide relevant content and recommendations.</p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-green-600 text-white rounded-lg p-8 mt-8 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Questions About Privacy?
          </h2>
          <p className="text-green-100 mb-6">
            If you have any questions about this Privacy Policy or our data practices, please contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:privacy@agrisaarthi.com"
              className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Email Privacy Team
            </a>
            <button className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition-colors font-medium">
              Contact Support
            </button>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mt-8 text-gray-500">
          <p>This Privacy Policy was last updated on December 2024</p>
          <p className="mt-2">We may update this policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;