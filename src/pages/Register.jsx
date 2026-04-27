import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../services/dataService'
import { useUser } from '../context/UserContext'

function Register() {
  const navigate = useNavigate()
  const { registeredUsers, setRegisteredUsers } = useUser()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    gender: 'Perempuan', // default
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

  const handleBack = () => {
    navigate(-1) 
  }

  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Call Firebase dataService
    const result = await registerUser(formData.email, formData.password, {
      name: formData.name,
      gender: formData.gender,
      role: 'penyewa' // role penyewa
    })

    if (result.success) {
      navigate('/home') // Langsung ke Home karena onAuthStateChanged akan nangkap sessionnya
    } else {
      alert("Gagal mendaftar: " + result.error)
    }
    
    setLoading(false)
  }

  const handleGoogleLogin = () => {
    // Simulasi dialog OAuth Google
    const email = window.prompt("G Google\n\nPilih akun atau masukkan alamat email Google Anda untuk masuk ke KOSHub:", "erika.juaria@gmail.com")
    
    if (email !== null) {
      const password = window.prompt("Masukkan kata sandi untuk " + email + ":", "")
      
      if (password !== null) {
        setRegisteredUsers([...registeredUsers, {
          name: email.split('@')[0].replace(/[._]/g, ' '),
          email: email,
          password: password,
          gender: 'Perempuan',
          securityQuestion: 'Di kota mana ibu Anda lahir?',
          securityAnswer: 'Google',
          isGuest: false
        }])
        navigate('/')
      }
    }
  }

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen pb-20">
      {/* TopAppBar Shell */}
      <header className="bg-[#FFFDF5] dark:bg-stone-950 flex justify-between items-center w-full px-5 h-16 fixed top-0 z-50 border-b-[1.5px] border-[#3E2723]/15 dark:border-white/10 shadow-[0_2px_2px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.1)]">
        <div className="flex items-center gap-4">
          <button onClick={handleBack} className="active:scale-95 duration-200 transition-colors hover:bg-[#F5E6DA] p-2 rounded-full text-[#3E2723]">
            <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold text-[#3E2723] dark:text-[#D7CCC8] tracking-widest font-['Inter']">KOSHub</h1>
        </div>
      </header>

      <main className="pt-24 pb-12 px-margin max-w-[360px] mx-auto flex flex-col gap-xl">
        {/* Welcome Header */}
        <section className="flex flex-col gap-xs">
          <h2 className="font-h1-id text-h1-id text-primary-container">Buat Akun</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Temukan hunian yang tenang dan pasti untuk masa depanmu.</p>
        </section>

        {/* Form Section */}
        <form className="flex flex-col gap-lg" onSubmit={handleRegister}>
          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-primary-container" htmlFor="name">Nama Lengkap</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                <span className="material-symbols-outlined text-[20px]" data-icon="person">person</span>
              </div>
              <input required name="name" value={formData.name} onChange={handleChange} className="w-full pl-10 pr-4 py-3 organic-border rounded-xl bg-[#F5E6DA]/30 focus:bg-white focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none font-body-md text-on-surface" id="name" placeholder="Erika Juaria" type="text" />
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-primary-container" htmlFor="email">Alamat Email</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                <span className="material-symbols-outlined text-[20px]" data-icon="mail">mail</span>
              </div>
              <input required name="email" value={formData.email} onChange={handleChange} className="w-full pl-10 pr-4 py-3 organic-border rounded-xl bg-[#F5E6DA]/30 focus:bg-white focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none font-body-md text-on-surface" id="email" placeholder="nama@email.com" type="email" />
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-primary-container" htmlFor="password">Kata Sandi</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                <span className="material-symbols-outlined text-[20px]" data-icon="lock">lock</span>
              </div>
              <input required name="password" value={formData.password} onChange={handleChange} className="w-full pl-10 pr-12 py-3 organic-border rounded-xl bg-[#F5E6DA]/30 focus:bg-white focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none font-body-md text-on-surface" id="password" placeholder="••••••••" type="password" />
            </div>
          </div>

          {/* Gender Selection */}
          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-primary-container">Jenis Kelamin</label>
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer">
                <div className={`p-3 border rounded-xl flex items-center gap-2 transition-all ${formData.gender === 'Laki-laki' ? 'bg-[#F5E6DA] border-primary-container' : 'bg-transparent border-outline-variant/50'}`}>
                  <input type="radio" name="gender" value="Laki-laki" checked={formData.gender === 'Laki-laki'} onChange={handleChange} className="hidden" />
                  <span className={`material-symbols-outlined ${formData.gender === 'Laki-laki' ? 'text-primary-container' : 'text-outline-variant'}`}>face</span>
                  <span className={`font-body-sm font-medium ${formData.gender === 'Laki-laki' ? 'text-primary-container' : 'text-on-surface'}`}>Laki-laki</span>
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <div className={`p-3 border rounded-xl flex items-center gap-2 transition-all ${formData.gender === 'Perempuan' ? 'bg-[#F5E6DA] border-primary-container' : 'bg-transparent border-outline-variant/50'}`}>
                  <input type="radio" name="gender" value="Perempuan" checked={formData.gender === 'Perempuan'} onChange={handleChange} className="hidden" />
                  <span className={`material-symbols-outlined ${formData.gender === 'Perempuan' ? 'text-primary-container' : 'text-outline-variant'}`}>face_3</span>
                  <span className={`font-body-sm font-medium ${formData.gender === 'Perempuan' ? 'text-primary-container' : 'text-on-surface'}`}>Perempuan</span>
                </div>
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-primary-container" htmlFor="securityQuestion">Verifikasi Keamanan</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                <span className="material-symbols-outlined text-[20px]">help_center</span>
              </div>
              <select required name="securityQuestion" value={formData.securityQuestion} onChange={handleChange} className="w-full pl-10 pr-4 py-3 organic-border rounded-xl bg-[#F5E6DA]/30 focus:bg-white focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none font-body-md text-on-surface text-sm appearance-none">
                {securityQuestions.map(q => <option key={q} value={q}>{q}</option>)}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-label-md text-primary-container" htmlFor="securityAnswer">Jawaban (Ingat untuk Lupa Sandi)</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                <span className="material-symbols-outlined text-[20px]">key</span>
              </div>
              <input required name="securityAnswer" value={formData.securityAnswer} onChange={handleChange} className="w-full pl-10 pr-4 py-3 organic-border rounded-xl bg-[#F5E6DA]/30 focus:bg-white focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none font-body-md text-on-surface" id="securityAnswer" placeholder="Jawaban Anda" type="text" />
            </div>
          </div>

          <div className="pt-md">
            <button disabled={loading} className={`w-full text-on-primary py-4 rounded-xl font-label-md text-lg organic-border sharp-deep-shadow transition-transform flex justify-center items-center gap-2 ${loading ? 'bg-outline opacity-70' : 'bg-primary-container hover:scale-[1.02] active:scale-[0.98]'}`} type="submit">
              {loading ? 'Memproses...' : 'Daftar'}
              {!loading && <span className="material-symbols-outlined text-[20px]" data-icon="chevron_right">chevron_right</span>}
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-md py-4">
          <div className="flex-1 h-[1px] bg-outline-variant"></div>
          <span className="font-label-sm text-on-surface-variant">atau daftar dengan</span>
          <div className="flex-1 h-[1px] bg-outline-variant"></div>
        </div>

        {/* Social Signup */}
        <div className="flex flex-col gap-gutter">
          <button type="button" onClick={handleGoogleLogin} className="w-full flex items-center justify-center gap-sm py-3 px-4 organic-border rounded-xl bg-white sharp-deep-shadow hover:bg-surface-container transition-colors active:scale-95">
            <img alt="Google Logo" className="w-5 h-5" data-alt="Official Google G logo in bright primary colors isolated on white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwmc1axxOEEgiWjajjJDik35uk4h7GmlqxqtpiiYGrHsWWQGdcV1t1zLgCJeWjPg8oGvq8-4A6MKTTKN1tQ0xHyLiEhC57Rd8vEuRJS2MpgYKYsiX55fMYW1E-ByRwazf9WPTq-IdbzXLQG2FRXBFNtrF8DmGBofMJhPbOmYu3GwFCPm0BfIfKoyGt_Cr988juLtA12buPm_J_dr5oKcq7B-fJmR1ISLZfvNMncWWkYmhzVkgb00l5gzvKdeS5G9hNehJc4Q8sUR3a" />
            <span className="font-label-md">Daftar dengan Google</span>
          </button>
        </div>

        {/* Footer Link */}
        <div className="text-center pt-md flex justify-center">
          <p className="font-body-sm text-on-surface-variant">
            Sudah punya akun?{' '}
            <Link to="/" className="text-primary-container font-bold hover:underline transition-all">Masuk</Link>
          </p>
        </div>
      </main>
    </div>
  )
}

export default Register
