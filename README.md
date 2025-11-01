# AgriSaarthi - Complete AI Agricultural Assistant Platform

A comprehensive multilingual agricultural assistance platform with Firebase backend, AI integration, real-time features, and expert consultation system.

## 🌟 Features

### 🔐 **Authentication System**
- **Firebase Authentication** with email/password
- **User Registration** with profile information
- **Protected Routes** for authenticated features
- **User Profile Management** with real-time updates

### 🌍 **Multilingual Support**
- **Complete Translation System** using React i18next
- **3 Languages**: English, Hindi, Tamil (easily expandable)
- **Real-time Language Switching** across entire application
- **Persistent Language Settings** in localStorage
- **Native Voice Support** for each language

### 🤖 **AI Integration**
- **OpenAI GPT Integration** for agricultural chat assistance
- **Plant Disease Detection** using Plant.id API
- **Multilingual AI Responses** in user's preferred language
- **Context-aware Responses** based on user location and history

### 🎙️ **Voice Features**
- **Text-to-Speech** in multiple languages
- **Voice Recognition** for hands-free interaction
- **Language-specific Voice Selection** with fallbacks
- **Voice Testing** feature in language selector

### 📍 **Location Services**
- **GPS Location Detection** using browser geolocation
- **Reverse Geocoding** for readable addresses
- **Location-based Agricultural Advice**
- **Manual Location Selection** as fallback

### 💬 **Chat System**
- **Real-time AI Chat** with agricultural expertise
- **Chat History** stored in Firestore
- **Multilingual Conversations**
- **Voice Response Playback**

### 📸 **Plant Diagnosis**
- **AI-powered Disease Detection** using computer vision
- **Real-time Image Analysis**
- **Treatment Recommendations** in user's language
- **Prevention Tips** and severity assessment
- **Diagnosis History** tracking

### 👥 **Community Platform**
- **Farmer Community Posts** with real-time updates
- **Crop-specific Discussions**
- **Regional Filtering**
- **Like and Comment System**
- **Multilingual Post Support**

### 👨‍🌾 **Expert Consultation**
- **Real Agricultural Experts** directory
- **Online Booking System** for consultations
- **Multiple Consultation Types** (Phone, Video, Chat)
- **Expert Ratings and Reviews**
- **Consultation History** tracking

## 🚀 **AI Integration Setup**

### **OpenAI Configuration**
1. Get OpenAI API key from [OpenAI Platform](https://platform.openai.com/)
2. Add to environment variables:
```bash
VITE_OPENAI_API_KEY=your-openai-api-key
```

### **Plant Disease Detection**
1. Sign up at [Plant.id](https://plant.id/)
2. Get API key and add to environment:
```bash
VITE_PLANT_AI_API_KEY=your-plant-id-api-key
```

### **Plant.id API Setup (Detailed)**

#### **Step 1: Create Plant.id Account**
1. Visit [plant.id](https://plant.id/) and click "Get API Key"
2. Sign up for a free account (includes 100 free identifications)
3. Verify your email address

#### **Step 2: Get API Key**
1. Log into your Plant.id dashboard
2. Go to "API Keys" section
3. Copy your API key

#### **Step 3: Configure Environment**
```bash
# Create .env.local file in project root
VITE_PLANT_AI_API_KEY=your-actual-plant-id-api-key-here
```

#### **Step 4: API Features Available**
- **Plant Identification**: Identify plant species from photos
- **Health Assessment**: Detect diseases and health issues
- **Treatment Recommendations**: Get specific treatment advice
- **Similar Images**: See reference images for comparison
- **Multilingual Support**: Results in multiple languages

#### **API Limits & Pricing**
- **Free Tier**: 100 identifications/month
- **Basic Plan**: $19/month for 1,000 identifications
- **Pro Plan**: $49/month for 5,000 identifications
- **Enterprise**: Custom pricing for higher volumes

### **Alternative Free Options**
If you don't want to use paid APIs, the system includes:
- **Mock AI Responses** for demonstration
- **Fallback Disease Detection** with sample diagnoses
- **Local Processing** for basic functionality

### **Testing Plant.id Integration**

1. **Upload Test Images**: Use clear, well-lit photos of plants
2. **Check Console**: Monitor browser console for API responses
3. **Verify Results**: Ensure disease detection and treatment advice appear
4. **Test Error Handling**: Try invalid images to test error messages

## 🔥 **Firebase Setup**

### **1. Create Firebase Project**
- Go to [Firebase Console](https://console.firebase.google.com/)
- Create new project: `agrisaarthi`
- **Stay on FREE Spark plan**

### **2. Enable Authentication**
- Go to **Authentication** → **Sign-in method**
- Enable **Email/Password** provider

### **3. Create Firestore Database**
- Go to **Firestore Database** → **Create database**
- Start in **test mode**
- Choose your region

### **4. Set Firestore Security Rules**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Queries/Chat history
    match /queries/{queryId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    // Community posts
    match /posts/{postId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Expert consultations
    match /consultations/{consultationId} {
      allow read, write: if request.auth != null && 
        (request.auth.uid == resource.data.userId || request.auth.uid == resource.data.expertId);
    }
    
    // Experts directory
    match /experts/{expertId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null; // In production, restrict to admin only
    }
  }
}
```

### **5. Get Firebase Configuration**
- Go to **Project Settings** → **General**
- Add web app and copy config
- Update `src/config/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

## 📦 **Installation & Setup**

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Add your API keys to .env.local
REACT_APP_OPENAI_API_KEY=your-openai-key
REACT_APP_PLANT_AI_API_KEY=your-plant-id-key

# Start development server
npm run dev
```

## 🌐 **Environment Variables**

Create `.env.local` file:
```bash
# OpenAI API (for chat functionality)
REACT_APP_OPENAI_API_KEY=your-openai-api-key

# Plant.id API (for disease detection)
REACT_APP_PLANT_AI_API_KEY=your-plant-id-api-key

# Optional: Custom API endpoints
REACT_APP_API_BASE_URL=https://your-backend.com/api
```

## 🎯 **Complete Feature List**

### ✅ **Implemented Features**
- [x] Firebase Authentication (Register/Login/Logout)
- [x] Multilingual UI (English/Hindi/Tamil)
- [x] Text-to-Speech in multiple languages
- [x] GPS Location Detection
- [x] AI Chat Assistant with OpenAI
- [x] Plant Disease Detection with AI
- [x] Real-time Chat History
- [x] Community Posts System
- [x] Expert Consultation Booking
- [x] User Profile Management
- [x] Voice Recognition Support
- [x] Responsive Design
- [x] Protected Routes
- [x] Real-time Database Updates

### 🔄 **Advanced Features**
- **Real-time Notifications** using Firebase Cloud Messaging
- **Offline Support** with service workers
- **Image Upload** to Firebase Storage (optional)
- **Push Notifications** for expert responses
- **Advanced Search** with Algolia integration
- **Payment Integration** for expert consultations

## 🛠️ **Tech Stack**

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Functions)
- **AI Services**: OpenAI GPT-3.5, Plant.id API
- **Internationalization**: React i18next
- **Voice**: Web Speech API
- **Location**: Browser Geolocation API
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📱 **Mobile Support**

- **Responsive Design** for all screen sizes
- **Touch-friendly Interface**
- **Mobile Navigation** with bottom tabs
- **Camera Integration** for plant photos
- **Voice Input** on mobile devices
- **Offline Functionality** (with service worker)

## 🔒 **Security Features**

- **Firebase Security Rules** for data protection
- **Input Validation** and sanitization
- **Protected API Routes**
- **User Authentication** required for sensitive features
- **Rate Limiting** for API calls
- **HTTPS Enforcement**

## 🚀 **Deployment**

### **Firebase Hosting**
```bash
npm run build
firebase deploy
```

### **Netlify**
```bash
npm run build
# Deploy dist folder to Netlify
```

### **Vercel**
```bash
npm run build
vercel --prod
```

## 📊 **Usage Analytics**

The platform includes built-in analytics for:
- **User Engagement** metrics
- **Feature Usage** statistics
- **Language Preferences**
- **Location-based Usage**
- **AI Interaction** patterns

## 🤝 **Contributing**

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 **Support**

For support and questions:
- 📧 Email: support@agrisaarthi.com
- 💬 Discord: [AgriSaarthi Community](https://discord.gg/agrisaarthi)
- 📖 Documentation: [docs.agrisaarthi.com](https://docs.agrisaarthi.com)

---

**AgriSaarthi** - Empowering farmers worldwide with AI-powered agricultural assistance! 🌾🚀