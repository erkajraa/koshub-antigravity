import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import { auth } from '../../config/firebaseConfig'
import { signInWithEmailAndPassword } from 'firebase/auth'
function LoginLandlord() {
  const navigate = useNavigate()
  const { setUser } = useUser()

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
      // Navigasi ke dashboard akan ditangani oleh sistem role jika onAuthStateChange merespon
      navigate('/landlord/dashboard')
    } catch (error) {
      setToast('Email atau kata sandi tidak valid. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center p-gutter min-h-screen w-full bg-slate-950 font-body-md text-white relative">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-xl shadow-[0_10px_30px_rgba(220,38,38,0.3)] z-[100] flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined">error</span>
          <span className="font-bold text-sm tracking-wide">{toast}</span>
        </div>
      )}

      <main className="w-full max-w-md mx-auto relative z-10">
        {/* Back to Tenant App Link */}
        <div className="absolute -top-16 left-0">
          <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            Kembali ke Portal Pencari Kos
          </Link>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900 rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] p-8 md:p-12 border border-slate-800">
          <div className="text-center mb-stack-md">
            <div className="w-16 h-16 mx-auto bg-blue-600/20 rounded-2xl flex items-center justify-center mb-4 border border-blue-500/30">
              <span className="material-symbols-outlined text-3xl text-blue-500">real_estate_agent</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-blue-400 mb-unit">Portal Bisnis</h1>
            <p className="font-body-md text-sm text-slate-400">Masuk sebagai pemilik dan kelola asetmu.</p>
          </div>

          <form className="space-y-stack-sm" onSubmit={handleLogin}>
            <div>
              <label className="block font-label-caps text-xs text-slate-500 mb-2" htmlFor="email">ALAMAT EMAIL BISNIS</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" data-icon="mail">mail</span>
                <input required className="w-full bg-slate-950 border border-slate-800 rounded-lg py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-blue-500 transition-all outline-none placeholder-slate-700" id="email" placeholder="owner@koshub.com" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}/>
              </div>
            </div>
            <div className="pt-unit">
              <label className="block font-label-caps text-xs text-slate-500 mb-2" htmlFor="password">KATA SANDI</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" data-icon="lock">lock</span>
                <input required className="w-full bg-slate-950 border border-slate-800 rounded-lg py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-blue-500 transition-all outline-none placeholder-slate-700" id="password" placeholder="••••••••" type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}/>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-unit pb-stack-sm mt-3">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input className="form-checkbox h-4 w-4 rounded bg-slate-900 border-slate-700 text-blue-500 focus:ring-blue-500" type="checkbox"/>
                <span className="text-slate-400 text-xs">Ingat perangkat ini</span>
              </label>
              <Link className="text-blue-500 hover:text-blue-400 text-xs transition-colors" to="/landlord/forgot-password">Lupa kata sandi?</Link>
            </div>

            <div className="space-y-unit pt-unit mt-4">
              <button disabled={loading} className={`w-full text-white font-bold text-sm py-4 rounded-lg transition-all shadow-lg active:scale-95 flex justify-center items-center gap-2 ${loading ? 'bg-slate-700 shadow-none opacity-70' : 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/20'}`} type="submit">
                {loading ? 'Memproses...' : 'Masuk Dashboard'}
                {!loading && <span className="material-symbols-outlined text-[20px]">login</span>}
              </button>
              <Link to="/landlord/register" className="block text-center w-full bg-transparent border border-slate-700 text-slate-300 font-bold text-sm py-4 rounded-lg hover:bg-slate-800 transition-colors mt-3">Mulai Jadi Pemilik Baru</Link>
            </div>
          </form>
        </div>

        {/* Decorative Grid Background */}
        <div className="fixed inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </main>
    </div>
  )
}

export default LoginLandlord
