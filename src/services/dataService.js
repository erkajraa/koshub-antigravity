import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  addDoc, 
  updateDoc, 
  query, 
  where, 
  getDocs,
  serverTimestamp
} from 'firebase/firestore';
import { 
  ref, 
  uploadBytes, 
  getDownloadURL 
} from 'firebase/storage';
import { 
  createUserWithEmailAndPassword, 
  updateProfile 
} from 'firebase/auth';
import { db, auth, storage } from '../config/firebaseConfig';

/**
 * ------------------------------------
 * AUTH & USER SERVICES
 * ------------------------------------
 */

// Register pengguna baru (Penyewa atau Pemilik)
export const registerUser = async (email, password, { name, gender, role }) => {
  try {
    // 1. Buat Authentication User
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2. Set Firebase Auth Display Name
    await updateProfile(user, { displayName: name });

    // 3. Tentukan avatar URL default berdasarkan gender
    const avatarUrl = gender === 'Laki-laki' 
      ? 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60'
      : 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60';

    // 4. Siapkan data pengguna untuk Firestore
    const userData = {
      uid: user.uid,
      name,
      email,
      gender,
      role, // 'penyewa' atau 'pemilik'
      avatarUrl,
      createdAt: serverTimestamp()
    };

    // Tambahkan field khusus penyewa
    if (role === 'penyewa') {
      userData.balance = 0;
      userData.points = 0;
    }

    // 5. Simpan ke koleksi 'users' di Firestore
    await setDoc(doc(db, 'users', user.uid), userData);

    return { success: true, user: userData };
  } catch (error) {
    console.error("Error registering user:", error);
    return { success: false, error: error.message };
  }
};

// Ambil profil user spesifik
export const getUserProfile = async (uid) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return userDoc.data();
    }
    return null;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
};

/**
 * ------------------------------------
 * PROPERTY SERVICES (PEMILIK)
 * ------------------------------------
 */

// Tambah properti baru
export const addProperty = async (ownerId, propertyData, imageFile) => {
  try {
    let imageUrl = '';
    
    // Jika ada file gambar, upload ke Storage dulu
    if (imageFile) {
      const storageRef = ref(storage, `properties/${ownerId}_${Date.now()}_${imageFile.name}`);
      const snapshot = await uploadBytes(storageRef, imageFile);
      imageUrl = await getDownloadURL(snapshot.ref);
    }

    // Simpan dokumen properti
    const newPropertyRef = await addDoc(collection(db, 'properties'), {
      ownerId,
      ...propertyData,
      images: imageUrl ? [imageUrl] : [],
      status: 'Tersedia', // Default
      createdAt: serverTimestamp()
    });

    return { success: true, propertyId: newPropertyRef.id };
  } catch (error) {
    console.error("Error adding property:", error);
    return { success: false, error: error.message };
  }
};

/**
 * ------------------------------------
 * BOOKING SERVICES (PENYEWA & PEMILIK)
 * ------------------------------------
 */

// Buat pesanan baru (Penyewa)
export const createBooking = async (bookingData) => {
  try {
    const bookingRef = await addDoc(collection(db, 'bookings'), {
      ...bookingData,
      status: 'Menunggu Konfirmasi',
      createdAt: serverTimestamp()
    });
    return { success: true, bookingId: bookingRef.id };
  } catch (error) {
    console.error("Error creating booking:", error);
    return { success: false, error: error.message };
  }
};

// Ubah status pesanan (Pemilik)
export const updateBookingStatus = async (bookingId, newStatus) => {
  try {
    const bookingRef = doc(db, 'bookings', bookingId);
    await updateDoc(bookingRef, {
      status: newStatus
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating booking status:", error);
    return { success: false, error: error.message };
  }
};
