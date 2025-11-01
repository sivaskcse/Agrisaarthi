import React from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Scale, AlertTriangle, CheckCircle, XCircle, Users } from 'lucide-react';

const TermsOfService = () => {
  const { t } = useTranslation();

  const sections = [
    {
      icon: CheckCircle,
      title: 'Acceptance of Terms',
      content: [
        'By accessing and using AgriSaarthi, you accept and agree to be bound by these Terms of Service',
        'If you do not agree to these terms, please do not use our services',
        'These terms apply to all users, including farmers, agricultural experts, and visitors',
        'We may update these terms from time to time, and continued use constitutes acceptance of changes'
      ]
    },
    {
      icon: Users,
      title: 'User Accounts and Responsibilities',
      content: [
        'You must provide accurate and complete information when creating an account',
        'You are responsible for maintaining the confidentiality of your account credentials',
        'You must be at least 18 years old to create an account',
        'One person may not maintain multiple accounts',
        'You are responsible for all activities that occur under your account'
      ]
    },
    {
      icon: Scale,
      title: 'Permitted and Prohibited Uses',
      content: [
        'Use AgriSaarthi for legitimate agricultural and educational purposes only',
        'Do not use the platform for any illegal or unauthorized activities',
        'Do not upload harmful, offensive, or inappropriate content',
        'Do not attempt to hack, disrupt, or damage our systems',
        'Do not spam or send unsolicited communications to other users',
        'Respect intellectual property rights of others'
      ]
    },
    {
      icon: FileText,
      title: 'Content and Intellectual Property',
      content: [
        'You retain ownership of content you create and share on the platform',
        'By posting content, you grant us a license to use, display, and distribute it',
        'AgriSaarthi owns all platform software, design, and proprietary content',
        'You may not copy, modify, or distribute our proprietary content without permission',
        'We respect intellectual property rights and respond to valid DMCA notices'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Disclaimers and Limitations',
      content: [
        'Agricultural advice is provided for informational purposes only',
        'Always consult with local agricultural experts for critical decisions',
        'AI diagnoses are not 100% accurate and should be verified by professionals',
        'We do not guarantee the accuracy of user-generated content',
        'Use of the platform is at your own risk',
        'We are not liable for crop losses or agricultural decisions based on our advice'
      ]
    },
    {
      icon: XCircle,
      title: 'Termination and Suspension',
      content: [
        'We may suspend or terminate accounts that violate these terms',
        'You may delete your account at any time through your profile settings',
        'Upon termination, your access to the platform will be immediately revoked',
        'We reserve the right to refuse service to anyone for any reason',
        'Certain provisions of these terms will survive termination'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-3 mb-6">
            <FileText className="h-16 w-16 text-green-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              Terms of Service
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Please read these terms carefully before using AgriSaarthi. These terms govern your use of our platform and services.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Effective Date: December 2024
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Welcome to AgriSaarthi
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            These Terms of Service ("Terms") govern your use of the AgriSaarthi platform and services operated by 
            AgriSaarthi ("we," "us," or "our"). AgriSaarthi is an AI-powered agricultural assistance platform that 
            provides farming advice, plant disease diagnosis, expert consultations, and community features.
          </p>
          <p className="text-gray-600 leading-relaxed">
            By accessing or using our service, you agree to be bound by these Terms. If you disagree with any part 
            of these terms, then you may not access the service.
          </p>
        </div>

        {/* Terms Sections */}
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

        {/* Expert Services */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Expert Consultation Services
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            AgriSaarthi connects users with certified agricultural experts for professional consultations. 
            The following terms apply specifically to expert services:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Expert Qualifications</h3>
              <p className="text-sm text-gray-600">All experts are verified professionals with relevant agricultural qualifications and experience.</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Consultation Fees</h3>
              <p className="text-sm text-gray-600">Fees are set by individual experts and clearly displayed before booking.</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Cancellation Policy</h3>
              <p className="text-sm text-gray-600">Consultations can be cancelled up to 24 hours before the scheduled time for a full refund.</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Professional Advice</h3>
              <p className="text-sm text-gray-600">Expert advice is professional opinion and should be considered alongside local conditions.</p>
            </div>
          </div>
        </div>

        {/* AI Services Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 mt-8">
          <div className="flex items-center space-x-3 mb-4">
            <AlertTriangle className="h-8 w-8 text-yellow-600" />
            <h2 className="text-2xl font-bold text-gray-800">
              AI Services Disclaimer
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our AI-powered features, including plant disease diagnosis and agricultural advice, are designed to assist 
            and inform, but should not be considered as definitive professional advice. Please note:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>• AI diagnoses may not be 100% accurate and should be verified by agricultural professionals</li>
            <li>• Local conditions, climate, and regulations may affect the applicability of AI recommendations</li>
            <li>• Critical agricultural decisions should always involve consultation with local experts</li>
            <li>• We continuously improve our AI models but cannot guarantee perfect accuracy</li>
          </ul>
        </div>

        {/* Privacy and Data */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Privacy and Data Protection
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Your privacy is important to us. Our collection and use of personal information is governed by our 
            Privacy Policy, which is incorporated into these Terms by reference.
          </p>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Key Privacy Points:</h3>
            <ul className="space-y-1 text-sm text-blue-700">
              <li>• We collect only necessary information to provide our services</li>
              <li>• Your data is encrypted and securely stored</li>
              <li>• You can request deletion of your data at any time</li>
              <li>• We do not sell your personal information to third parties</li>
            </ul>
          </div>
        </div>

        {/* Governing Law */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Governing Law and Dispute Resolution
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            These Terms shall be governed by and construed in accordance with the laws of India, without regard to 
            its conflict of law provisions. Any disputes arising from these Terms or your use of AgriSaarthi shall 
            be resolved through the following process:
          </p>
          <ol className="space-y-2 text-gray-600">
            <li>1. <strong>Direct Communication:</strong> First, contact our support team to resolve the issue</li>
            <li>2. <strong>Mediation:</strong> If direct communication fails, we'll attempt mediation</li>
            <li>3. <strong>Arbitration:</strong> Final disputes will be resolved through binding arbitration</li>
            <li>4. <strong>Jurisdiction:</strong> Courts in New Delhi, India will have exclusive jurisdiction</li>
          </ol>
        </div>

        {/* Contact Information */}
        <div className="bg-green-600 text-white rounded-lg p-8 mt-8 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Questions About These Terms?
          </h2>
          <p className="text-green-100 mb-6">
            If you have any questions about these Terms of Service, please contact our legal team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:legal@agrisaarthi.com"
              className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Email Legal Team
            </a>
            <button className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition-colors font-medium">
              Contact Support
            </button>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mt-8 text-gray-500">
          <p>These Terms of Service were last updated on December 2024</p>
          <p className="mt-2">We reserve the right to update these terms at any time. Users will be notified of significant changes.</p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;