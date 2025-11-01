import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { api } from '../../utils/api';
import { Phone, Mail, Star, MapPin, Clock, Filter, Search } from 'lucide-react';

const ExpertsList = () => {
  const { currentLanguage } = useApp();
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const specializations = [
    'Crop Production',
    'Pest Management',
    'Soil Science',
    'Plant Pathology',
    'Irrigation',
    'Organic Farming',
    'Livestock',
    'Horticulture'
  ];

  const locations = [
    'Punjab', 'Haryana', 'Uttar Pradesh', 'Madhya Pradesh', 'Gujarat',
    'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Bihar'
  ];

  // Mock data for demonstration
  const mockExperts = [
    {
      _id: '1',
      name: 'Dr. Rajesh Kumar',
      specialization: 'Crop Production',
      experience: 15,
      rating: 4.8,
      phone: '+91-9876543210',
      email: 'rajesh.kumar@agri.com',
      location: 'Punjab',
      languages: ['Hindi', 'English', 'Punjabi'],
      available: true,
      profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg'
    },
    {
      _id: '2',
      name: 'Dr. Sunita Sharma',
      specialization: 'Plant Pathology',
      experience: 12,
      rating: 4.9,
      phone: '+91-9876543211',
      email: 'sunita.sharma@agri.com',
      location: 'Haryana',
      languages: ['Hindi', 'English'],
      available: true,
      profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg'
    },
    {
      _id: '3',
      name: 'Dr. Amit Patel',
      specialization: 'Soil Science',
      experience: 20,
      rating: 4.7,
      phone: '+91-9876543212',
      email: 'amit.patel@agri.com',
      location: 'Gujarat',
      languages: ['Gujarati', 'Hindi', 'English'],
      available: false,
      profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg'
    },
    {
      _id: '4',
      name: 'Dr. Priya Singh',
      specialization: 'Organic Farming',
      experience: 8,
      rating: 4.6,
      phone: '+91-9876543213',
      email: 'priya.singh@agri.com',
      location: 'Uttar Pradesh',
      languages: ['Hindi', 'English'],
      available: true,
      profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg'
    },
    {
      _id: '5',
      name: 'Dr. Ravi Krishnan',
      specialization: 'Pest Management',
      experience: 18,
      rating: 4.8,
      phone: '+91-9876543214',
      email: 'ravi.krishnan@agri.com',
      location: 'Tamil Nadu',
      languages: ['Tamil', 'English'],
      available: true,
      profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg'
    }
  ];

  useEffect(() => {
    fetchExperts();
  }, [selectedSpecialization, selectedLocation]);

  const fetchExperts = async () => {
    setLoading(true);
    try {
      // For demo, using mock data
      setTimeout(() => {
        let filteredExperts = mockExperts;
        
        if (selectedSpecialization) {
          filteredExperts = filteredExperts.filter(expert => 
            expert.specialization === selectedSpecialization
          );
        }
        
        if (selectedLocation) {
          filteredExperts = filteredExperts.filter(expert => 
            expert.location === selectedLocation
          );
        }
        
        if (searchQuery) {
          filteredExperts = filteredExperts.filter(expert => 
            expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            expert.specialization.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }
        
        setExperts(filteredExperts);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching experts:', error);
      setLoading(false);
    }
  };

  const handleCall = (phoneNumber) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleEmail = (email) => {
    window.location.href = `mailto:${email}`;
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = !searchQuery || 
      expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Agricultural Experts 👨‍🌾
          </h1>
          <p className="text-gray-600">
            Connect with certified agricultural experts for personalized advice
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search experts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            
            <select
              value={selectedSpecialization}
              onChange={(e) => setSelectedSpecialization(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Specializations</option>
              {specializations.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
            
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Locations</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Experts Grid */}
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading experts...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperts.map((expert) => (
              <div key={expert._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                {/* Expert Header */}
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={expert.profileImage}
                    alt={expert.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{expert.name}</h3>
                    <p className="text-sm text-gray-600">{expert.specialization}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      {renderStars(expert.rating)}
                      <span className="text-sm text-gray-500 ml-1">({expert.rating})</span>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    expert.available 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {expert.available ? 'Available' : 'Busy'}
                  </div>
                </div>

                {/* Expert Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{expert.experience} years experience</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{expert.location}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>Languages:</span>
                    <span>{expert.languages.join(', ')}</span>
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleCall(expert.phone)}
                    disabled={!expert.available}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
                      expert.available
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call</span>
                  </button>
                  
                  <button
                    onClick={() => handleEmail(expert.email)}
                    className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredExperts.length === 0 && !loading && (
          <div className="text-center py-8">
            <Phone className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No experts found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpertsList;