import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { collection, query, where, getDocs, addDoc, onSnapshot, doc, setDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { EXPERT_DATA, addExpertsToFirestore, getExpertsByLocation } from '../../utils/expertData';
import { Phone, Mail, Star, MapPin, Clock, Calendar, Video, MessageSquare, User } from 'lucide-react';
import LocationDetector from '../Location/LocationDetector';

const RealExpertPage = () => {
  const { t } = useTranslation();
  const { currentUser } = useAuth();
  const { userLocation, setUserLocation } = useApp();
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [consultationRequests, setConsultationRequests] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showLocationDetector, setShowLocationDetector] = useState(!userLocation);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    type: 'phone',
    description: '',
    urgency: 'normal'
  });

  useEffect(() => {
    loadExperts();
    if (currentUser) {
      loadConsultationRequests();
    }
  }, [currentUser, userLocation]);

  const loadExperts = async () => {
    try {
      setLoading(true);
      
      // First, try to load from Firestore
      const expertsQuery = query(collection(db, 'experts'));
      const expertsSnapshot = await getDocs(expertsQuery);
      
      let expertsData = [];
      expertsSnapshot.forEach((doc) => {
        expertsData.push({
          id: doc.id,
          ...doc.data()
        });
      });

      // If no experts in Firestore, add default experts
      if (expertsData.length === 0) {
        console.log('No experts found in Firestore, adding default experts...');
        await addExpertsToFirestore();
        
        // Reload after adding
        const newExpertsSnapshot = await getDocs(expertsQuery);
        expertsData = [];
        newExpertsSnapshot.forEach((doc) => {
          expertsData.push({
            id: doc.id,
            ...doc.data()
          });
        });
      }

      // Sort experts by location if user location is available
      const sortedExperts = getExpertsByLocation(userLocation, expertsData);
      setExperts(sortedExperts);
      
    } catch (error) {
      console.error('Error loading experts:', error);
      // Fallback to static data
      const sortedExperts = getExpertsByLocation(userLocation, EXPERT_DATA);
      setExperts(sortedExperts);
    } finally {
      setLoading(false);
    }
  };

  const loadConsultationRequests = async () => {
    try {
      const q = query(
        collection(db, 'consultations'),
        where('userId', '==', currentUser.uid)
      );
      
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const requests = [];
        querySnapshot.forEach((doc) => {
          requests.push({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date()
          });
        });
        setConsultationRequests(requests);
      });

      return () => unsubscribe();
    } catch (error) {
      console.error('Error loading consultation requests:', error);
    }
  };

  const handleBookConsultation = async () => {
    if (!selectedExpert || !currentUser) return;

    try {
      const consultationData = {
        userId: currentUser.uid,
        expertId: selectedExpert.id,
        expertName: selectedExpert.name,
        userEmail: currentUser.email,
        userName: currentUser.displayName || currentUser.name,
        userLocation: userLocation?.formatted || '',
        ...bookingData,
        status: 'pending',
        createdAt: new Date(),
        fee: selectedExpert.consultationFee
      };

      await addDoc(collection(db, 'consultations'), consultationData);
      
      setShowBookingModal(false);
      setBookingData({
        date: '',
        time: '',
        type: 'phone',
        description: '',
        urgency: 'normal'
      });
      
      alert(t('consultationBooked') || 'Consultation booked successfully!');
    } catch (error) {
      console.error('Error booking consultation:', error);
      alert(t('bookingError') || 'Error booking consultation. Please try again.');
    }
  };

  const handleLocationDetected = (location) => {
    setUserLocation(location);
    setShowLocationDetector(false);
    loadExperts(); // Reload experts with new location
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {t('expertsList')} 👨‍🌾
          </h1>
          <p className="text-gray-600">
            {t('connectWithExperts') || 'Connect with certified agricultural experts for personalized consultation'}
          </p>
        </div>

        {/* Location Detector */}
        {showLocationDetector && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">
              {t('detectLocation') || 'Detect Your Location'}
            </h3>
            <p className="text-blue-700 mb-4">
              To show you the most relevant experts in your area, please share your location.
            </p>
            <LocationDetector onLocationDetected={handleLocationDetected} />
            <button
              onClick={() => setShowLocationDetector(false)}
              className="mt-3 text-sm text-blue-600 hover:text-blue-800"
            >
              Skip for now
            </button>
          </div>
        )}

        {/* Location Info */}
        {userLocation && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2 text-green-700">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">
                Showing experts near: {userLocation.city || userLocation.formatted}
              </span>
            </div>
          </div>
        )}

        {/* Experts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {experts.map((expert) => (
            <div key={expert.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              {/* Expert Header */}
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={expert.profileImage}
                  alt={expert.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">{expert.name}</h3>
                  <p className="text-sm text-gray-600">{expert.specialization}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {renderStars(expert.rating)}
                    <span className="text-sm text-gray-500 ml-1">({expert.rating})</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  expert.available 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {expert.available ? t('available') : t('busy')}
                </div>
              </div>

              {/* Expert Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{expert.experience} {t('yearsExperience') || 'years experience'}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{expert.fullLocation}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>{t('languages') || 'Languages'}:</span>
                  <span>{expert.languages.join(', ')}</span>
                </div>

                <div className="text-sm text-gray-600">
                  <span className="font-medium">{t('consultationFee') || 'Fee'}:</span> ₹{expert.consultationFee}
                </div>
              </div>

              {/* Qualifications */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-800 mb-2">
                  {t('qualifications') || 'Qualifications'}
                </h4>
                <div className="flex flex-wrap gap-1">
                  {expert.qualifications.map((qual, index) => (
                    <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {qual}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-gray-600 mb-4">{expert.bio}</p>

              {/* Contact Buttons */}
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setSelectedExpert(expert);
                    setShowBookingModal(true);
                  }}
                  disabled={!expert.available}
                  className={`w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
                    expert.available
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Calendar className="h-4 w-4" />
                  <span>{t('bookConsultation')}</span>
                </button>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => window.location.href = `tel:${expert.phone}`}
                    className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{t('call') || 'Call'}</span>
                  </button>
                  
                  <button
                    onClick={() => window.location.href = `mailto:${expert.email}`}
                    className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg bg-purple-500 text-white hover:bg-purple-600 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t('email') || 'Email'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* User's Consultation Requests */}
        {currentUser && consultationRequests.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {t('myConsultations') || 'My Consultations'}
            </h2>
            <div className="space-y-4">
              {consultationRequests.map((request) => (
                <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-800">{request.expertName}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      request.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {request.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p><strong>{t('date')}:</strong> {request.date}</p>
                    <p><strong>{t('time')}:</strong> {request.time}</p>
                    <p><strong>{t('type')}:</strong> {request.type}</p>
                    <p><strong>{t('description')}:</strong> {request.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Booking Modal */}
        {showBookingModal && selectedExpert && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  {t('bookConsultation')} - {selectedExpert.name}
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('date')}
                    </label>
                    <input
                      type="date"
                      value={bookingData.date}
                      onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('time')}
                    </label>
                    <select
                      value={bookingData.time}
                      onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">{t('selectTime') || 'Select time'}</option>
                      {selectedExpert.availableSlots?.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('consultationType') || 'Consultation Type'}
                    </label>
                    <select
                      value={bookingData.type}
                      onChange={(e) => setBookingData({...bookingData, type: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="phone">{t('phoneCall') || 'Phone Call'}</option>
                      <option value="video">{t('videoCall') || 'Video Call'}</option>
                      <option value="chat">{t('chat') || 'Chat'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('description')}
                    </label>
                    <textarea
                      value={bookingData.description}
                      onChange={(e) => setBookingData({...bookingData, description: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder={t('describeYourIssue') || 'Describe your agricultural issue...'}
                    />
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>{t('consultationFee')}:</strong> ₹{selectedExpert.consultationFee}
                    </p>
                    <div className="mt-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Payment Status
                      </label>
                      <select
                        value={bookingData.paymentStatus || 'paid'}
                        onChange={(e) => setBookingData({...bookingData, paymentStatus: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 bg-white"
                      >
                        <option value="paid">Paid Consultation</option>
                        <option value="free">Free Consultation</option>
                        <option value="pending">Payment Pending</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    onClick={handleBookConsultation}
                    disabled={!bookingData.date || !bookingData.time}
                    className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {t('bookNow') || 'Book Now'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RealExpertPage;