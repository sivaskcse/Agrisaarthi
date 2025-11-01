import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

// Expert data organized by location
export const EXPERT_DATA = [
  // North India - Punjab
  {
    name: 'Dr. Rajesh Kumar Singh',
    specialization: 'Crop Production & Soil Science',
    experience: 15,
    rating: 4.8,
    phone: '+91-9876543210',
    email: 'rajesh.singh@agriexpert.com',
    location: 'Punjab',
    city: 'Ludhiana',
    state: 'Punjab',
    fullLocation: 'Punjab Agricultural University, Ludhiana',
    languages: ['Hindi', 'English', 'Punjabi'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Agronomy', 'MSc in Soil Science'],
    consultationFee: 500,
    availableSlots: ['09:00-10:00', '14:00-15:00', '16:00-17:00'],
    bio: 'Expert in sustainable farming practices with 15+ years of field experience in Punjab agriculture.',
    coordinates: { latitude: 30.9010, longitude: 75.8573 }
  },
  
  // North India - Haryana
  {
    name: 'Dr. Sunita Sharma',
    specialization: 'Plant Pathology & Disease Management',
    experience: 12,
    rating: 4.9,
    phone: '+91-9876543211',
    email: 'sunita.sharma@agriexpert.com',
    location: 'Haryana',
    city: 'Karnal',
    state: 'Haryana',
    fullLocation: 'NDRI, Karnal',
    languages: ['Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Plant Pathology', 'MSc in Microbiology'],
    consultationFee: 600,
    availableSlots: ['10:00-11:00', '15:00-16:00'],
    bio: 'Specialist in crop disease diagnosis and integrated pest management for North Indian crops.',
    coordinates: { latitude: 29.6857, longitude: 76.9905 }
  },

  // West India - Gujarat
  {
    name: 'Dr. Amit Patel',
    specialization: 'Organic Farming & Sustainability',
    experience: 20,
    rating: 4.7,
    phone: '+91-9876543212',
    email: 'amit.patel@agriexpert.com',
    location: 'Gujarat',
    city: 'Anand',
    state: 'Gujarat',
    fullLocation: 'Gujarat Agricultural University, Anand',
    languages: ['Gujarati', 'Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Sustainable Agriculture', 'MSc in Organic Farming'],
    consultationFee: 700,
    availableSlots: ['09:00-10:00', '16:00-17:00'],
    bio: 'Pioneer in organic farming techniques and sustainable agriculture practices in Gujarat.',
    coordinates: { latitude: 22.5645, longitude: 72.9289 }
  },

  // South India - Andhra Pradesh
  {
    name: 'Dr. Priya Reddy',
    specialization: 'Rice Cultivation & Water Management',
    experience: 10,
    rating: 4.6,
    phone: '+91-9876543213',
    email: 'priya.reddy@agriexpert.com',
    location: 'Andhra Pradesh',
    city: 'Hyderabad',
    state: 'Andhra Pradesh',
    fullLocation: 'ICRISAT, Hyderabad',
    languages: ['Telugu', 'Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Agricultural Engineering', 'MSc in Water Resources'],
    consultationFee: 550,
    availableSlots: ['11:00-12:00', '16:00-17:00'],
    bio: 'Expert in sustainable rice farming and efficient water management systems for South India.',
    coordinates: { latitude: 17.3850, longitude: 78.4867 }
  },

  // South India - Karnataka
  {
    name: 'Dr. Ravi Kumar',
    specialization: 'Vegetable Farming & Greenhouse Technology',
    experience: 8,
    rating: 4.5,
    phone: '+91-9876543214',
    email: 'ravi.kumar@agriexpert.com',
    location: 'Karnataka',
    city: 'Bangalore',
    state: 'Karnataka',
    fullLocation: 'University of Agricultural Sciences, Bangalore',
    languages: ['Kannada', 'Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Horticulture', 'MSc in Protected Cultivation'],
    consultationFee: 450,
    availableSlots: ['09:00-10:00', '14:00-15:00', '17:00-18:00'],
    bio: 'Specialist in modern vegetable farming techniques and greenhouse management in Karnataka.',
    coordinates: { latitude: 12.9716, longitude: 77.5946 }
  },

  // South India - Tamil Nadu
  {
    name: 'Dr. Meera Krishnan',
    specialization: 'Coconut & Spice Cultivation',
    experience: 14,
    rating: 4.8,
    phone: '+91-9876543215',
    email: 'meera.krishnan@agriexpert.com',
    location: 'Tamil Nadu',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    fullLocation: 'Tamil Nadu Agricultural University, Coimbatore',
    languages: ['Tamil', 'Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Plantation Crops', 'MSc in Spice Technology'],
    consultationFee: 600,
    availableSlots: ['10:00-11:00', '15:00-16:00'],
    bio: 'Expert in coconut cultivation and spice farming techniques specific to Tamil Nadu climate.',
    coordinates: { latitude: 11.0168, longitude: 76.9558 }
  },

  // East India - West Bengal
  {
    name: 'Dr. Subhash Ghosh',
    specialization: 'Fish Farming & Aquaculture',
    experience: 16,
    rating: 4.7,
    phone: '+91-9876543216',
    email: 'subhash.ghosh@agriexpert.com',
    location: 'West Bengal',
    city: 'Kolkata',
    state: 'West Bengal',
    fullLocation: 'Central Institute of Fisheries Education, Kolkata',
    languages: ['Bengali', 'Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Aquaculture', 'MSc in Fisheries Science'],
    consultationFee: 500,
    availableSlots: ['09:00-10:00', '14:00-15:00'],
    bio: 'Specialist in integrated fish farming and aquaculture systems for Eastern India.',
    coordinates: { latitude: 22.5726, longitude: 88.3639 }
  },

  // Central India - Madhya Pradesh
  {
    name: 'Dr. Vikram Singh',
    specialization: 'Wheat & Soybean Cultivation',
    experience: 18,
    rating: 4.6,
    phone: '+91-9876543217',
    email: 'vikram.singh@agriexpert.com',
    location: 'Madhya Pradesh',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    fullLocation: 'JNKVV, Jabalpur',
    languages: ['Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Crop Science', 'MSc in Plant Breeding'],
    consultationFee: 550,
    availableSlots: ['10:00-11:00', '16:00-17:00'],
    bio: 'Expert in wheat and soybean cultivation techniques for Central India region.',
    coordinates: { latitude: 23.2599, longitude: 77.4126 }
  },

  // Maharashtra
  {
    name: 'Dr. Anita Deshmukh',
    specialization: 'Sugarcane & Cotton Farming',
    experience: 13,
    rating: 4.5,
    phone: '+91-9876543218',
    email: 'anita.deshmukh@agriexpert.com',
    location: 'Maharashtra',
    city: 'Pune',
    state: 'Maharashtra',
    fullLocation: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
    languages: ['Marathi', 'Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Agronomy', 'MSc in Crop Production'],
    consultationFee: 600,
    availableSlots: ['09:00-10:00', '15:00-16:00'],
    bio: 'Specialist in sugarcane and cotton farming with expertise in Maharashtra agriculture.',
    coordinates: { latitude: 18.5204, longitude: 73.8567 }
  },

  // Uttar Pradesh
  {
    name: 'Dr. Ramesh Yadav',
    specialization: 'Dairy Farming & Animal Husbandry',
    experience: 11,
    rating: 4.4,
    phone: '+91-9876543219',
    email: 'ramesh.yadav@agriexpert.com',
    location: 'Uttar Pradesh',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    fullLocation: 'NDRI, Karnal (UP Extension)',
    languages: ['Hindi', 'English'],
    available: true,
    profileImage: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg',
    qualifications: ['PhD in Animal Science', 'MSc in Dairy Technology'],
    consultationFee: 450,
    availableSlots: ['11:00-12:00', '17:00-18:00'],
    bio: 'Expert in dairy farming and animal husbandry practices for Uttar Pradesh farmers.',
    coordinates: { latitude: 26.8467, longitude: 80.9462 }
  }
];

// Function to add experts to Firestore
export const addExpertsToFirestore = async () => {
  try {
    const expertsCollection = collection(db, 'experts');
    
    for (const expert of EXPERT_DATA) {
      await addDoc(expertsCollection, {
        ...expert,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    
    console.log('All experts added to Firestore successfully!');
  } catch (error) {
    console.error('Error adding experts to Firestore:', error);
  }
};

// Function to get experts by location
export const getExpertsByLocation = (userLocation, allExperts) => {
  if (!userLocation || !allExperts.length) return allExperts;

  // Extract location information
  const userState = userLocation.state?.toLowerCase();
  const userCity = userLocation.city?.toLowerCase();
  
  // Sort experts by proximity
  const sortedExperts = allExperts.sort((a, b) => {
    const aStateMatch = a.state?.toLowerCase() === userState;
    const bStateMatch = b.state?.toLowerCase() === userState;
    const aCityMatch = a.city?.toLowerCase() === userCity;
    const bCityMatch = b.city?.toLowerCase() === userCity;
    
    // Prioritize: same city > same state > others
    if (aCityMatch && !bCityMatch) return -1;
    if (!aCityMatch && bCityMatch) return 1;
    if (aStateMatch && !bStateMatch) return -1;
    if (!aStateMatch && bStateMatch) return 1;
    
    // If same priority, sort by rating
    return b.rating - a.rating;
  });

  return sortedExperts;
};

// Function to calculate distance between two coordinates
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
};

const deg2rad = (deg) => {
  return deg * (Math.PI / 180);
};