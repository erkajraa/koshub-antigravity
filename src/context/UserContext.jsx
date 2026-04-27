import React, { createContext, useState, useContext, useEffect } from 'react'
import { auth, db } from '../config/firebaseConfig'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, onSnapshot } from 'firebase/firestore'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Pengunjung', 
    email: '',
    gender: 'Perempuan',
    isGuest: true,
    role: null // 'penyewa' atau 'pemilik'
  })
  
  const [loading, setLoading] = useState(true)

  // Auth Listener
  useEffect(() => {
    let unsubscribeDoc = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Listen custom user doc to get role and complete profile
        const docRef = doc(db, 'users', firebaseUser.uid)
        
        unsubscribeDoc = onSnapshot(docRef, (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data()
            setUser({
              ...data,
              isGuest: false
            })
          } else {
            // Fallback if not in firestore (temporary loading state during register)
            setUser({
              name: firebaseUser.displayName || 'User',
              email: firebaseUser.email,
              isGuest: false,
              role: 'penyewa'
            })
          }
          setLoading(false)
        })
      } else {
        // User is logged out
        if (unsubscribeDoc) unsubscribeDoc();
        setUser({
          name: 'Pengunjung', 
          email: '',
          gender: 'Perempuan',
          isGuest: true,
          role: null
        })
        setLoading(false)
      }
    })

    return () => {
      unsubscribeAuth()
      if (unsubscribeDoc) unsubscribeDoc()
    }
  }, [])

  const [registeredLandlords, setRegisteredLandlords] = useState([])
  const [registeredUsers, setRegisteredUsers] = useState([])
  
  // These will eventually be migrated to fetch from Firebase
  const [myProperties, setMyProperties] = useState([])
  const [chats, setChats] = useState([])
  const [transactions, setTransactions] = useState([])
  const [transactionHistory, setTransactionHistory] = useState([])
  const [userOrders, setUserOrders] = useState([])
  const [userHistory, setUserHistory] = useState([])
  const [userNotifications, setUserNotifications] = useState([])

  // Pre-define avatar URLs based on gender if none provided
  const getAvatar = (gender) => {
    if (gender === 'Laki-laki') {
      return 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60'
    } else {
      return 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60'
    }
  }

  const avatarUrl = user?.avatarUrl || getAvatar(user?.gender)

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setUser({
        name: 'Pengunjung',
        email: '',
        gender: 'Perempuan',
        isGuest: true,
        role: null
      })
    } catch (error) {
      console.error("Error logging out:", error)
    }
  }

  return (
    <UserContext.Provider value={{
      user, setUser, avatarUrl, loading,
      myProperties, setMyProperties,
      chats, setChats,
      transactions, setTransactions,
      transactionHistory, setTransactionHistory,
      registeredLandlords, setRegisteredLandlords,
      registeredUsers, setRegisteredUsers,
      userOrders, setUserOrders,
      userHistory, setUserHistory,
      userNotifications, setUserNotifications,
      handleLogout
    }}>
      {!loading && children}
    </UserContext.Provider>
  )
}

export function useUser() {
  return useContext(UserContext)
}
