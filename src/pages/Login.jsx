import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../config/firebaseConfig'

function Login() {
  const navigate = useNavigate()
  const { setUser, registeredUsers } = useUser()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [toast, setToast] = useState('')

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password)
      navigate('/home') // Auth state is globally captured by UserContext listener
    } catch (error) {
      setToast('Email atau kata sandi tidak valid. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const handleGuestLogin = () => {
    setUser({
      name: 'Pengunjung',
      email: '',
      gender: 'Perempuan',
      isGuest: true
    })
    navigate('/home')
  }

  return (
    <div className="flex items-center justify-center p-gutter min-h-screen w-full relative">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-xl shadow-[0_10px_30px_rgba(220,38,38,0.3)] z-[100] flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined">error</span>
          <span className="font-bold text-sm tracking-wide">{toast}</span>
        </div>
      )}

      <main className="w-full max-w-md mx-auto">
        {/* Login Card */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04),0_20px_40px_rgba(155,137,179,0.06)] p-8 md:p-12 border border-outline-variant/30">
          <div className="text-center mb-stack-md">
            <h1 className="font-display-lg text-display-lg text-primary mb-unit">KOSHub</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Selamat datang kembali. Silakan masukkan detail Anda.</p>
          </div>
          <form className="space-y-stack-sm" onSubmit={handleLogin}>
            
            {/* Email Field */}
            <div>
              <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2" htmlFor="email">ALAMAT EMAIL</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" data-icon="mail">mail</span>
                <input required className="w-full bg-surface-container-low border-none rounded-lg py-3 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-primary-fixed focus:bg-surface-container-lowest transition-all" id="email" placeholder="name@example.com" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}/>
              </div>
            </div>
            {/* Password Field */}
            <div className="pt-unit">
              <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2" htmlFor="password">KATA SANDI</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" data-icon="lock">lock</span>
                <input required className="w-full bg-surface-container-low border-none rounded-lg py-3 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-primary-fixed focus:bg-surface-container-lowest transition-all" id="password" placeholder="••••••••" type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}/>
              </div>
            </div>
            {/* Remember & Forgot */}
            <div className="flex items-center justify-between pt-unit pb-stack-sm">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input className="form-checkbox h-4 w-4 text-primary rounded border-outline-variant focus:ring-primary-fixed" type="checkbox"/>
                <span className="font-body-md text-body-md text-on-surface-variant text-sm">Ingat saya</span>
              </label>
              <Link className="font-body-md text-body-md text-primary hover:text-primary-container text-sm transition-colors" to="/forgot-password">Lupa kata sandi?</Link>
            </div>
            {/* Actions */}
            <div className="space-y-unit pt-unit">
              <button className="w-full bg-primary text-on-primary font-title-sm text-title-sm py-4 rounded-lg hover:bg-primary-container transition-all shadow-[0_4px_14px_0_rgba(101,85,123,0.39)] hover:shadow-[0_6px_20px_rgba(101,85,123,0.23)] hover:-translate-y-0.5" type="submit">Masuk</button>
              <button onClick={() => navigate('/register')} className="w-full bg-transparent border border-outline-variant text-on-surface font-title-sm text-title-sm py-3 rounded-lg hover:bg-surface-container-low transition-colors" type="button">Daftar Akun Baru</button>
            </div>
          </form>

          {/* Guest Action */}
          <div className="mt-4 flex justify-center">
             <button onClick={handleGuestLogin} className="text-primary hover:text-primary-container font-bold text-sm underline underline-offset-2 transition-colors active:scale-95" type="button">Masuk sebagai Pengunjung</button>
          </div>

          <div className="mt-stack-md text-center">
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">Dengan melanjutkan, Anda menyetujui <a className="text-primary hover:underline" href="#">Ketentuan Layanan</a> dan <a className="text-primary hover:underline" href="#">Kebijakan Privasi</a> kami.</p>
          </div>

          <div className="mt-8 border-t border-outline-variant/30 pt-6 text-center">
            <p className="text-sm text-on-surface-variant mb-3">Anda pengelola kos?</p>
            <Link to="/landlord/login" className="inline-flex items-center gap-2 text-primary hover:text-primary-container font-bold text-sm transition-colors">
              <span className="material-symbols-outlined text-[18px]">real_estate_agent</span>
              Masuk ke Portal Bisnis
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Login
