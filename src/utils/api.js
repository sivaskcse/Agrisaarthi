const API_BASE_URL = import.meta.env.MODE === 'production' 
  ? 'https://your-backend-url.com/api' 
  : 'http://localhost:3001/api';

export const api = {
  // User endpoints
  createUser: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return response.json();
  },

  getUser: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    return response.json();
  },

  // Query endpoints
  createQuery: async (queryData) => {
    const response = await fetch(`${API_BASE_URL}/queries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(queryData),
    });
    return response.json();
  },

  getQueries: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/queries/user/${userId}`);
    return response.json();
  },

  getCommunityQueries: async (region, cropType) => {
    const params = new URLSearchParams();
    if (region) params.append('region', region);
    if (cropType) params.append('cropType', cropType);
    
    const response = await fetch(`${API_BASE_URL}/queries/community?${params}`);
    return response.json();
  },

  // Image diagnosis
  diagnoseImage: async (imageFile, language) => {
    // Mock diagnosis for demo - in production, you would:
    // 1. Convert image to base64 or use a free image hosting service
    // 2. Send to AI service like Google Vision API, OpenAI, or custom ML model
    // 3. Return structured diagnosis data
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          diagnosis: {
            disease: 'Leaf Spot Disease',
            confidence: 0.85,
            severity: 'medium',
            treatment: 'Apply copper-based fungicide spray every 7-10 days. Remove affected leaves and improve air circulation.',
            prevention: 'Ensure proper plant spacing, water at soil level, and rotate crops annually.'
          }
        });
      }, 2000);
    });
  },

  // Expert endpoints
  getExperts: async (specialization, location) => {
    const params = new URLSearchParams();
    if (specialization) params.append('specialization', specialization);
    if (location) params.append('location', location);
    
    const response = await fetch(`${API_BASE_URL}/experts?${params}`);
    return response.json();
  },

  // AI Chat
  getChatResponse: async (message, language, context) => {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, language, context }),
    });
    return response.json();
  },

  // Community posts
  createCommunityPost: async (postData) => {
    const response = await fetch(`${API_BASE_URL}/community/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(postData),
    });
    return response.json();
  },

  getCommunityPosts: async (region, cropType) => {
    const params = new URLSearchParams();
    if (region) params.append('region', region);
    if (cropType) params.append('cropType', cropType);
    
    const response = await fetch(`${API_BASE_URL}/community/posts?${params}`);
    return response.json();
  },

  likeCommunityPost: async (postId, userId) => {
    const response = await fetch(`${API_BASE_URL}/community/posts/${postId}/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId }),
    });
    return response.json();
  },

  addCommunityResponse: async (postId, responseData) => {
    const response = await fetch(`${API_BASE_URL}/community/posts/${postId}/responses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(responseData),
    });
    return response.json();
  },
};