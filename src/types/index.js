// Type definitions for AgriSaarthi application

export const UserSchema = {
  _id: '',
  name: '',
  phone: '',
  location: '',
  language: '',
  createdAt: new Date(),
};

export const QuerySchema = {
  _id: '',
  userId: '',
  user: UserSchema,
  text: '',
  response: '',
  language: '',
  type: 'voice', // 'voice' | 'text' | 'image'
  imageUrl: '',
  diagnosis: null,
  createdAt: new Date(),
  isPublic: false,
  likes: 0,
  region: '',
  cropType: '',
};

export const PlantDiagnosisSchema = {
  disease: '',
  confidence: 0,
  treatment: '',
  prevention: '',
  severity: 'low', // 'low' | 'medium' | 'high'
};

export const ExpertSchema = {
  _id: '',
  name: '',
  specialization: '',
  experience: 0,
  rating: 0,
  phone: '',
  email: '',
  location: '',
  languages: [],
  available: true,
  profileImage: '',
};

export const LanguageSchema = {
  code: '',
  name: '',
  nativeName: '',
  flag: '',
};

export const CommunityPostSchema = {
  _id: '',
  userId: '',
  user: UserSchema,
  title: '',
  content: '',
  cropType: '',
  region: '',
  imageUrl: '',
  responses: [],
  likes: 0,
  createdAt: new Date(),
};

export const CommunityResponseSchema = {
  _id: '',
  userId: '',
  user: UserSchema,
  content: '',
  createdAt: new Date(),
  likes: 0,
};