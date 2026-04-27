import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import { registerUser } from '../../services/dataService'
function RegisterLandlord() {
  const navigate = useNavigate()
  const { setUser } = useUser()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    securityQuestion: 'Siapa nama hewan peliharaan pertama Anda?',
    securityAnswer: ''
  })

  const securityQuestions = [
    'Siapa nama hewan peliharaan pertama Anda?',
    'Di kota mana ibu Anda lahir?',
    'Apa nama sekolah dasar Anda?',
    'Siapa nama teman masa kecil Anda?',
    'Apa makanan favorit Anda saat kecil?'
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Call Firebase dataService
    const result = await registerUser(formData.email, formData.password, {
      name: formData.name,
      gender: 'Laki-laki', // Default value
      role: 'pemilik' // Role krusial untuk portal
    })

    if (result.success) {
      setUser({ ...result.user, isGuest: false })
      navigate('/landlord/login')
    } else {
      alert("Gagal mendaftar: " + result.error)
    }
    
    setLoading(false)
  }

  return (
    <div className="bg-slate-900 font-body-md text-white min-h-screen">
      {/* TopAppBar Shell */}
      <header className="bg-slate-950 flex justify-between items-center w-full px-5 h-16 fixed top-0 z-50 border-b border-slate-800 shadow-md">
        <div className="flex items-center gap-4">
          <Link to="/landlord/login" className="active:scale-95 duration-200 transition-colors hover:bg-slate-800 p-2 rounded-full text-slate-300">
            <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
          </Link>
          <h1 className="text-xl font-bold text-slate-100 tracking-widest font-['Inter']">KOSHub<span className="text-blue-500">Pro</span></h1>
        </div>
      </header>

      <main className="pt-24 pb-12 px-margin max-w-[360px] mx-auto flex flex-col gap-xl">
        {/* Welcome Header */}
        <section className="flex flex-col gap-xs">
          <h2 className="font-h1-id text-h1-id text-blue-400">Daftar Akun Pemilik</h2>
          <p className="font-body-md text-body-md text-slate-400">Bergabunglah dan kelola properti kos Anda dengan KOSHubPro.</p>
        </section>

        {/* Form Section */}
        <form className="flex flex-col gap-lg" onSubmit={handleRegister}>
          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-slate-300" htmlFor="name">Nama Lengkap</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <span className="material-symbols-outlined text-[20px]">person</span>
              </div>
              <input required name="name" value={formData.name} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-800/50 focus:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-body-md text-white placeholder-slate-600" id="name" placeholder="Nama Anda" type="text" />
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-slate-300" htmlFor="email">Alamat Email Bisnis</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <span className="material-symbols-outlined text-[20px]">mail</span>
              </div>
              <input required name="email" value={formData.email} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-800/50 focus:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-body-md text-white placeholder-slate-600" id="email" placeholder="owner@koshub.com" type="email" />
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-slate-300" htmlFor="password">Kata Sandi</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <span className="material-symbols-outlined text-[20px]">lock</span>
              </div>
              <input required name="password" value={formData.password} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-800/50 focus:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-body-md text-white placeholder-slate-600" id="password" placeholder="••••••••" type="password" />
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-slate-300" htmlFor="securityQuestion">Verifikasi Chat Random (Pertanyaan Keamanan)</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <span className="material-symbols-outlined text-[20px]">help_center</span>
              </div>
              <select required name="securityQuestion" value={formData.securityQuestion} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-800/50 focus:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-body-md text-white appearance-none">
                {securityQuestions.map(q => <option key={q} value={q}>{q}</option>)}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-slate-300" htmlFor="securityAnswer">Jawaban Keamanan</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <span className="material-symbols-outlined text-[20px]">key</span>
              </div>
              <input required name="securityAnswer" value={formData.securityAnswer} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-800/50 focus:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-body-md text-white placeholder-slate-600" id="securityAnswer" placeholder="Jawaban Anda" type="text" />
            </div>
          </div>

          <div className="pt-md">
            <button disabled={loading} className={`w-full text-white py-4 rounded-xl font-label-md text-lg border transition-all flex justify-center items-center gap-2 ${loading ? 'bg-slate-700 border-slate-600 opacity-70' : 'bg-blue-600 hover:bg-blue-500 border-blue-500 shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] active:scale-[0.98]'}`} type="submit">
              {loading ? 'Memproses...' : 'Daftar Sekarang'}
              {!loading && <span className="material-symbols-outlined text-[20px]">app_registration</span>}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default RegisterLandlord
