import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../../context/UserContext'

function LandlordNav() {
  return (
    <nav className="fixed bottom-0 w-full z-50 bg-slate-900 border-t border-slate-800 flex justify-around items-center h-20 px-2 pb-safe">
      <Link to="/landlord/dashboard" className="flex flex-col items-center justify-center text-blue-400 bg-slate-800 rounded-xl px-4 py-1 group">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
        <span className="font-inter text-[11px] font-medium">Dashboard</span>
      </Link>
      <Link to="/landlord/upload" className="flex flex-col items-center justify-center text-slate-500 hover:text-slate-300 transition-colors">
        <span className="material-symbols-outlined">add_business</span>
        <span className="font-inter text-[11px] font-medium">Properti</span>
      </Link>
      <Link to="/landlord/chat" className="flex flex-col items-center justify-center text-slate-500 hover:text-slate-300 transition-colors relative">
        <span className="material-symbols-outlined">chat</span>
        <span className="absolute top-0 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        <span className="font-inter text-[11px] font-medium">Pesan</span>
      </Link>
      <Link to="/landlord/transactions" className="flex flex-col items-center justify-center text-slate-500 hover:text-slate-300 transition-colors">
        <span className="material-symbols-outlined">receipt_long</span>
        <span className="font-inter text-[11px] font-medium">Transaksi</span>
      </Link>
    </nav>
  )
}

function Dashboard() {
  const navigate = useNavigate()
  const { user, avatarUrl, myProperties, transactions, handleLogout } = useUser()

  const onLogout = () => {
    handleLogout()
    navigate('/landlord/login')
  }

  return (
    <div className="bg-slate-950 font-body-md text-white min-h-screen pb-32">
      <header className="bg-slate-900 border-b border-slate-800 flex justify-between items-center w-full px-5 h-16 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border-2 border-blue-500/50 overflow-hidden">
            <img alt="Profil" className="w-full h-full object-cover" src={avatarUrl} />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none">Pemilik</span>
            <span className="text-sm font-semibold text-slate-100 leading-tight">{user.name}</span>
          </div>
        </div>
        <button onClick={onLogout} className="flex items-center gap-1 text-xs font-bold text-red-400 bg-red-500/10 px-3 py-2 rounded-lg hover:bg-red-500/20 transition-colors active:scale-95 border border-red-500/20">
          <span className="material-symbols-outlined text-[16px]">logout</span>
          Keluar
        </button>
      </header>

      <main className="px-margin pt-xl space-y-xl">
        {/* Statistics Section */}
        <section className="grid grid-cols-2 gap-4">
          <div className="col-span-2 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 shadow-lg border border-blue-500/30">
            <h3 className="text-blue-100 text-sm font-medium mb-1">Total Pendapatan Bulan Ini</h3>
            <p className="text-3xl font-display-id font-bold tracking-tight">Rp 4.500.000</p>
            <div className="mt-4 flex items-center gap-2 text-xs bg-black/20 w-fit px-2 py-1 rounded-md text-green-300 border border-green-500/20">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              +15% dari bulan lalu
            </div>
          </div>
          
          <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 mb-2">
              <span className="material-symbols-outlined text-[18px]">bed</span>
            </div>
            <p className="text-slate-400 text-xs font-medium">Kamar Terisi</p>
            <p className="text-2xl font-bold mt-1">12</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
            <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 mb-2">
              <span className="material-symbols-outlined text-[18px]">door_open</span>
            </div>
            <p className="text-slate-400 text-xs font-medium">Kamar Kosong</p>
            <p className="text-2xl font-bold mt-1">3</p>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-h3-id text-lg font-bold">Aksi Cepat</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/landlord/upload" className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-slate-800 transition-colors active:scale-95 text-blue-400">
              <span className="material-symbols-outlined text-3xl">add_photo_alternate</span>
              <span className="text-xs font-medium text-slate-300">Tambah Properti</span>
            </Link>
            <Link to="/landlord/transactions" className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-slate-800 transition-colors active:scale-95 text-emerald-400">
              <span className="material-symbols-outlined text-3xl">receipt_long</span>
              <span className="text-xs font-medium text-slate-300">Cek Tagihan & Bayar</span>
            </Link>
          </div>
        </section>

        {/* Property List Preview */}
        <section>
           <div className="flex justify-between items-center mb-4">
            <h2 className="font-h3-id text-lg font-bold">Properti Anda ({myProperties.length})</h2>
            <Link to="/landlord/upload" className="text-xs text-blue-400 hover:underline">Lihat Semua</Link>
          </div>
          
          <div className="space-y-4">
            {myProperties.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 border-dashed rounded-xl p-6 text-center text-slate-500">
                <span className="material-symbols-outlined text-4xl mb-2 opacity-50">house_siding</span>
                <p className="text-sm">Belum ada properti terdaftar.</p>
                <Link to="/landlord/upload" className="text-blue-400 text-sm font-bold mt-2 inline-block">Mulai Pasang Kos</Link>
              </div>
            ) : (
              myProperties.slice(0,2).map((prop, idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-lg bg-slate-800 overflow-hidden shrink-0">
                    <img src={prop.image || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&auto=format&fit=crop&q=60"} alt="kos" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm text-slate-200">{prop.title}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <span className="material-symbols-outlined text-[14px]">location_on</span>
                      {prop.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs block text-slate-400 font-bold">{prop.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <LandlordNav />
    </div>
  )
}

export { LandlordNav }
export default Dashboard
