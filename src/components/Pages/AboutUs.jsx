import React from 'react';
import { useTranslation } from 'react-i18next';
import { Sprout, Users, Globe, Award, Heart, Target } from 'lucide-react';

const AboutUs = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Sprout,
      title: 'AI-Powered Agriculture',
      description: 'Advanced artificial intelligence to help farmers make informed decisions about their crops and farming practices.'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Available in 15+ languages including Hindi, Tamil, Telugu, and many more to serve farmers worldwide.'
    },
    {
      icon: Users,
      title: 'Expert Network',
      description: 'Connect with certified agricultural experts for personalized consultation and professional advice.'
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Helping thousands of farmers improve their yield and adopt sustainable farming practices.'
    }
  ];

  const team = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Chief Agricultural Officer',
      description: 'PhD in Agricultural Sciences with 20+ years of experience in sustainable farming.'
    },
    {
      name: 'Priya Sharma',
      role: 'AI Technology Lead',
      description: 'Expert in machine learning and AI applications for agriculture and plant disease detection.'
    },
    {
      name: 'Amit Patel',
      role: 'Community Manager',
      description: 'Connecting farmers worldwide and building supportive agricultural communities.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-3 mb-6">
            <Sprout className="h-16 w-16 text-green-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              {t('aboutUs')}
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AgriSaarthi is revolutionizing agriculture through AI-powered assistance, 
            connecting farmers with technology and expertise to build a sustainable future.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Target className="h-8 w-8 text-green-600" />
                <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                To empower farmers worldwide with cutting-edge AI technology, expert knowledge, 
                and community support to increase productivity, sustainability, and profitability 
                in agriculture.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We believe that every farmer deserves access to the best agricultural advice 
                and technology, regardless of their location or language.
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-4">
                <Heart className="h-8 w-8 text-red-500" />
                <h3 className="text-2xl font-bold text-gray-800">Our Values</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Accessibility for all farmers</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Sustainable farming practices</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Innovation through technology</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Community-driven support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <div className="bg-green-100 p-3 rounded-full inline-block mb-4">
                  <feature.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-100 w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-green-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-green-600 text-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">50,000+</div>
              <div className="text-green-200">Farmers Helped</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-green-200">Languages Supported</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100+</div>
              <div className="text-green-200">Expert Consultants</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25%</div>
              <div className="text-green-200">Average Yield Increase</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;