import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

function Profile() {
  const { user, avatarUrl, handleLogout } = useUser()
  const navigate = useNavigate()

  const onLogout = () => {
    handleLogout()
    navigate('/')
  }

  return (
    <div className="bg-background text-on-background min-h-screen font-body-md pb-32">
      {/* Top AppBar */}
      <header className="sticky top-0 z-50 bg-[#FDFBF7] dark:bg-stone-950 text-[#3E2723] dark:text-stone-100 border-b-[1.5px] border-[#3E2723]/15 shadow-[0_2px_4px_rgba(62,39,35,0.1),0_12px_24px_rgba(62,39,35,0.2)] flex justify-between items-center w-full px-5 py-3 transition-all duration-300 ease-in-out">
        <div className="flex items-center gap-4">
          <h1 className="font-['Inter'] font-bold text-lg tracking-tighter">KOSHub</h1>
        </div>
        {!user.isGuest && (
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-secondary-container overflow-hidden border border-primary/10">
              <img alt="Profil Pengguna" className="w-full h-full object-cover" src={avatarUrl} />
            </div>
          </div>
        )}
      </header>

      {user.isGuest ? (
        <main className="max-w-md mx-auto px-margin py-xl space-y-xl flex flex-col items-center justify-center min-h-[60vh]">
          <div className="w-32 h-32 rounded-full border-4 border-[#F5E6DA] bg-[#F5E6DA]/50 flex items-center justify-center mb-4 text-primary opacity-50 shadow-[0_2px_4px_rgba(62,39,35,0.1),0_12px_24px_rgba(62,39,35,0.15)]">
            <span className="material-symbols-outlined text-6xl">person_off</span>
          </div>
          <h2 className="font-h1-id text-h1-id text-primary text-center">Belum Masuk</h2>
          <p className="font-body-md text-on-surface-variant text-center max-w-xs mt-2">
            Gabung dengan KOSHub untuk melihat pesanan Anda, mengumpulkan poin, dan menikmati fitur lainnya.
          </p>
          <Link
            to="/"
            className="px-8 py-3 bg-primary text-white rounded-full font-bold active:scale-95 transition-transform flex gap-2 items-center shadow-[0_4px_12px_rgba(62,39,35,0.1)] hover:bg-primary-container mt-8"
          >
            <span className="material-symbols-outlined text-[20px]">login</span>
            Masuk / Daftar
          </Link>
        </main>
      ) : (
        <main className="max-w-md mx-auto px-margin py-xl space-y-xl pb-16">
          <section className="flex flex-col items-center text-center space-y-md">
            <div className="relative">
              <div className="w-32 h-32 rounded-full p-1 bg-surface-container shadow-[0_2px_4px_rgba(62,39,35,0.1),0_12px_24px_rgba(62,39,35,0.15)] border-[1.5px] border-[#3E2723]/10">
                <img
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover border border-white/50"
                  src={avatarUrl}
                />
              </div>
              <button className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-lg border border-primary-container active:scale-90 transition-transform">
                <span className="material-symbols-outlined text-sm">edit</span>
              </button>
            </div>
            <div className="space-y-xs">
              <h2 className="font-h1-id text-h1-id text-primary">{user.name}</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Penyewa Premium sejak 2023</p>
            </div>
          </section>

          {/* Quick Stats Bento */}
          <div className="grid grid-cols-2 gap-md">
            <div className="bg-surface-container-low p-md rounded-xl border-[1.5px] border-[#3E2723]/10 shadow-[0_2px_4px_rgba(62,39,35,0.05)]">
              <span className="material-symbols-outlined text-secondary">account_balance_wallet</span>
              <p className="font-label-sm text-label-sm mt-xs opacity-70">Saldo</p>
              <p className="font-h3-id text-h3-id text-primary">Rp 450.000</p>
            </div>
            <div className="bg-surface-container-low p-md rounded-xl border-[1.5px] border-[#3E2723]/10 shadow-[0_2px_4px_rgba(62,39,35,0.05)]">
              <span className="material-symbols-outlined text-secondary">loyalty</span>
              <p className="font-label-sm text-label-sm mt-xs opacity-70">Poin</p>
              <p className="font-h3-id text-h3-id text-primary">1.250 pts</p>
            </div>
          </div>

          {/* Pesanan Aktif Section */}
          <section className="space-y-md">
            <div className="flex justify-between items-center">
              <h3 className="font-h2-id text-h2-id text-primary">Pesanan Aktif</h3>
              <button className="text-secondary font-label-md text-label-md">Lihat Semua</button>
            </div>
            
            <div className="group relative bg-white dark:bg-stone-900 rounded-xl border-[1.5px] border-[#3E2723]/15 shadow-[0_4px_12px_rgba(62,39,35,0.1)] overflow-hidden transition-all active:scale-[0.98]">
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-32 h-40 md:h-auto overflow-hidden p-md">
                  <img
                    alt="Kos Elit Musi Palembang"
                    className="w-full h-full object-cover rounded-lg"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyIURwNnuGNRfKrET0G4uS3LMAHaufVP8B5VPLEJegnlM9PaG-tqSxc7eX1tANCbfdYL2flDdS215gZ15UGXEROZg1lLCMIGIzUwbp2xtvItRgEzZXLAF7X457JQqex4_dv26vCOQvf_uOBUiPHW71U_J9okFySZ2Qd3t1kociR-tyhweNOwrMo3JYAtVWiRiBtozclTuI3NUWZZTo-od5o6kPkgr_V1063JE0M-2RXEXBVWYLl_Vjv4DYaqs5VLMQq1BKRle048pf"
                  />
                </div>
                <div className="p-md flex-1 flex flex-col justify-between">
                  <div className="space-y-xs">
                    <div className="flex justify-between items-start">
                      <h4 className="font-h3-id text-h3-id text-primary">Kos Elit Musi Palembang</h4>
                      <span className="bg-[#e8f5e9] text-[#2e7d32] font-label-sm text-label-sm px-3 py-1 rounded-full border border-[#2e7d32]/20">
                        Lunas
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      <span className="font-body-sm text-body-sm">Ilir Barat I, Palembang</span>
                    </div>
                  </div>
                  <div className="mt-lg pt-md border-t border-[#3E2723]/5 flex justify-between items-center">
                    <div>
                      <p className="font-label-sm text-label-sm opacity-60">Jatuh Tempo</p>
                      <p className="font-body-md text-body-md font-semibold text-primary">24 Mar 2024</p>
                    </div>
                    <button onClick={() => navigate('/orders')} className="bg-primary-container text-on-primary-container px-lg py-sm rounded-lg font-label-md text-label-md active:scale-95 transition-all">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Other Options List */}
          <section className="space-y-sm">
            <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest px-xs">
              Pengaturan Akun
            </h3>
            <div className="bg-surface-container-low rounded-xl border-[1.5px] border-[#3E2723]/10 overflow-hidden">
              <button onClick={() => navigate('/personal-info')} className="w-full flex items-center justify-between p-md hover:bg-[#F5E6DA]/50 transition-colors border-b border-[#3E2723]/5">
                <div className="flex items-center gap-md text-primary">
                  <span className="material-symbols-outlined">person_outline</span>
                  <span className="font-body-md text-body-md">Informasi Pribadi</span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </button>
              <button onClick={() => navigate('/security')} className="w-full flex items-center justify-between p-md hover:bg-[#F5E6DA]/50 transition-colors border-b border-[#3E2723]/5">
                <div className="flex items-center gap-md text-primary">
                  <span className="material-symbols-outlined">security</span>
                  <span className="font-body-md text-body-md">Keamanan & Password</span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </button>
              <button
                onClick={onLogout}
                className="w-full flex items-center justify-between p-md hover:bg-error-container/20 transition-colors text-error"
              >
                <div className="flex items-center gap-md">
                  <span className="material-symbols-outlined">logout</span>
                  <span className="font-body-md text-body-md">Keluar</span>
                </div>
              </button>
            </div>
          </section>
        </main>
      )}

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-safe px-2 bg-[#FDF8F5] dark:bg-stone-900 text-[#3E2723] dark:text-[#D7CCC8] border-t-[1.5px] border-primary-container/15 dark:border-stone-800 shadow-[0px_-4px_12px_rgba(62,39,35,0.05)]">
        <Link to="/home" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-4 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined">home</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Beranda</span>
        </Link>
        <Link to="/orders" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-4 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined">confirmation_number</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Pesanan</span>
        </Link>
        <Link to="/history" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-4 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Riwayat</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center justify-center text-primary bg-[#F5E6DA] rounded-xl px-5 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>person</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Profil</span>
        </Link>
      </nav>
    </div>
  )
}

export default Profile
