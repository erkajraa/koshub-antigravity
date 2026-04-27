import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { auth } from '../config/firebaseConfig'
import { sendPasswordResetEmail } from 'firebase/auth'
function ForgotPassword() {
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [toast, setToast] = useState({ message: '', type: '' })
  
  const [formData, setFormData] = useState({
    email: ''
  })


  useEffect(() => {
    if (toast.message) {
      const timer = setTimeout(() => setToast({ message: '', type: '' }), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const showToast = (message, type = 'error') => {
    setToast({ message, type })
  }

  const [loading, setLoading] = useState(false)

  const handleReset = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await sendPasswordResetEmail(auth, formData.email)
      showToast('Tautan pemulihan berhasil dikirim ke email Anda!', 'success')
      setStep(2) // Status sukses
    } catch (error) {
      // Typically error is auth/user-not-found
      showToast('Gagal memulihkan. Pastikan email Anda sudah terdaftar.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    navigate(-1) 
  }

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen">
      {toast.message && (
        <div className={`fixed top-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-[100] flex items-center gap-2 animate-bounce ${toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'}`}>
          <span className="material-symbols-outlined">{toast.type === 'error' ? 'error' : 'check_circle'}</span>
          <span className="font-bold text-sm tracking-wide">{toast.message}</span>
        </div>
      )}

      {/* TopAppBar */}
      <header className="bg-[#FFFDF5] dark:bg-stone-950 flex justify-between items-center w-full px-5 h-16 fixed top-0 z-50 border-b-[1.5px] border-[#3E2723]/15 dark:border-white/10 shadow-[0_2px_2px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.1)]">
        <div className="flex items-center gap-4">
          <button onClick={handleBack} className="active:scale-95 duration-200 transition-colors hover:bg-[#F5E6DA] p-2 rounded-full text-[#3E2723]">
            <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold text-[#3E2723] dark:text-[#D7CCC8] tracking-widest font-['Inter']">KOSHub</h1>
        </div>
      </header>

      <main className="pt-24 pb-12 px-margin max-w-[360px] mx-auto flex flex-col gap-xl">
        <section className="flex flex-col gap-xs leading-none">
          <h2 className="font-h1-id text-h1-id text-primary">Pulihkan Akun</h2>
          <p className="font-body-md text-sm text-on-surface-variant mt-2">Ikuti langkah-langkah keamanan untuk memulihkan kata sandi Anda tanpa kendala.</p>
        </section>

        {step === 1 && (
          <form className="flex flex-col gap-md" onSubmit={handleReset}>
            <div className="flex flex-col gap-sm">
              <label className="font-label-md text-xs tracking-wider text-outline uppercase" htmlFor="email">Email Akun Anda</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                </div>
                <input required name="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full pl-10 pr-4 py-3 organic-border rounded-xl bg-[#F5E6DA]/30 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none font-body-md text-on-surface" id="email" placeholder="nama@email.com" type="email" />
              </div>
            </div>
            <button disabled={loading} className={`w-full text-white py-4 rounded-xl font-bold text-sm transition-all flex justify-center items-center gap-2 mt-4 ${loading ? 'bg-primary/70' : 'bg-primary hover:bg-primary-container sharp-deep-shadow'}`} type="submit">
              {loading ? 'Mengirim...' : 'Kirim Tautan Pemulihan'}
              {!loading && <span className="material-symbols-outlined text-[18px]">send</span>}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-md animate-fade-in text-center">
             <div className="bg-[#F5E6DA]/50 border border-primary/20 p-8 rounded-xl flex flex-col items-center gap-4">
                <span className="material-symbols-outlined text-[48px] text-primary">mark_email_read</span>
                <p className="text-on-surface text-sm">
                  Tautan pemulihan kata sandi telah dikirim ke: <br/>
                  <span className="font-bold text-primary">{formData.email}</span>
                </p>
                <p className="text-on-surface-variant text-xs mt-2">
                  Silakan cek kotak masuk atau folder spam di email Anda, lalu ikuti petunjuk untuk membuat kata sandi baru.
                </p>
             </div>
            
            <Link to="/" className="w-full bg-transparent border-2 border-primary text-primary hover:bg-primary/10 py-4 rounded-xl font-bold text-sm transition-all flex justify-center items-center gap-2 mt-2">
              Kembali ke Halaman Login
              <span className="material-symbols-outlined text-[18px]">login</span>
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}

export default ForgotPassword
