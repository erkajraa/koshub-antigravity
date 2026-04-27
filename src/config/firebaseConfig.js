import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Masukkan konfigurasi Firebase Anda dari Firebase Console di sini
// TODO: Ganti placeholder di bawah ini dengan config project Firebase asli Anda.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBqeTQY3xDZYL1lNFAW0I0gW56tHRVRyT8",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "koshub-c4610.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "koshub-c4610",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "koshub-c4610.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "877713743569",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:877713743569:web:d66c81f2a3cc90c7a12ff0",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-NGG40NRZP6"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Ekspor instance Firebase service untuk digunakan di seluruh aplikasi
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
