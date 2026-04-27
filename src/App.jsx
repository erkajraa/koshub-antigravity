import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import Register from './pages/Register'
import Profile from './pages/Profile'
import PropertyDetail from './pages/PropertyDetail'
import OrderConfirmation from './pages/OrderConfirmation'
import PaymentSuccess from './pages/PaymentSuccess'
import Chat from './pages/Chat'
import Orders from './pages/Orders'
import History from './pages/History'
import PersonalInfo from './pages/PersonalInfo'
import Security from './pages/Security'
import Notifications from './pages/Notifications'
import ForgotPassword from './pages/ForgotPassword'
import LoginLandlord from './pages/landlord/LoginLandlord'
import RegisterLandlord from './pages/landlord/RegisterLandlord'
import Dashboard from './pages/landlord/Dashboard'
import UploadProperty from './pages/landlord/UploadProperty'
import ChatList from './pages/landlord/ChatList'
import Transactions from './pages/landlord/Transactions'
import ForgotPasswordLandlord from './pages/landlord/ForgotPasswordLandlord'
import { UserProvider, useUser } from './context/UserContext'

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useUser();

  if (loading) {
    return <div className="flex h-screen items-center justify-center bg-[#FDF8F5] dark:bg-stone-950 font-bold text-primary">Memuat...</div>
  }

  if (user.isGuest) {
    return <Navigate to={allowedRole === 'pemilik' ? '/landlord/login' : '/'} replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'pemilik' ? '/landlord/dashboard' : '/home'} replace />;
  }

  return children;
};

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/kos/:id" element={<PropertyDetail />} />
        
        {/* Protected Penyewa Routes */}
        <Route path="/order-confirmation" element={<ProtectedRoute allowedRole="penyewa"><OrderConfirmation /></ProtectedRoute>} />
        <Route path="/payment-success" element={<ProtectedRoute allowedRole="penyewa"><PaymentSuccess /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute allowedRole="penyewa"><Chat /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute allowedRole="penyewa"><Orders /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute allowedRole="penyewa"><History /></ProtectedRoute>} />
        <Route path="/personal-info" element={<ProtectedRoute allowedRole="penyewa"><PersonalInfo /></ProtectedRoute>} />
        <Route path="/security" element={<ProtectedRoute allowedRole="penyewa"><Security /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute allowedRole="penyewa"><Notifications /></ProtectedRoute>} />
        
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Landlord Auth Routes */}
        <Route path="/landlord/login" element={<LoginLandlord />} />
        <Route path="/landlord/register" element={<RegisterLandlord />} />
        <Route path="/landlord/forgot-password" element={<ForgotPasswordLandlord />} />

        {/* Protected Pemilik Routes */}
        <Route path="/landlord/dashboard" element={<ProtectedRoute allowedRole="pemilik"><Dashboard /></ProtectedRoute>} />
        <Route path="/landlord/upload" element={<ProtectedRoute allowedRole="pemilik"><UploadProperty /></ProtectedRoute>} />
        <Route path="/landlord/chat" element={<ProtectedRoute allowedRole="pemilik"><ChatList /></ProtectedRoute>} />
        <Route path="/landlord/transactions" element={<ProtectedRoute allowedRole="pemilik"><Transactions /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  )
}

export default App
