import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAzRhx6bHhtnUXUmQFQEcTWnBFIzxecFmY",
  authDomain: "agrisaarthi-1c0f4.firebaseapp.com",
  projectId: "agrisaarthi-1c0f4",
  storageBucket: "agrisaarthi-1c0f4.firebasestorage.app",
  messagingSenderId: "204546576404",
  appId: "1:204546576404:web:a12a928907814ff4d11701"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Firebase Storage
export const storage = getStorage(app);

export default app;