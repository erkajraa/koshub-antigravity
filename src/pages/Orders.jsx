import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

export default function Orders() {
  const { userOrders } = useUser()
  const navigate = useNavigate()

  return (
    <div className="bg-[#FFFBF7] min-h-screen text-on-background font-inter pb-28 relative">
      <header className="sticky top-0 z-40 bg-[#FFFBF7] border-b-[1.5px] border-[#3E2723]/10">
        <div className="flex justify-between items-center px-5 py-4 max-w-7xl mx-auto text-primary">
          <h1 className="text-xl font-bold">Pesanan Aktif</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-6">
        {userOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-on-surface-variant space-y-4">
            <span className="material-symbols-outlined text-6xl opacity-30">confirmation_number</span>
            <p className="font-medium">Belum ada pesanan aktif</p>
            <button onClick={() => navigate('/home')} className="mt-2 px-6 py-2 bg-primary text-white rounded-full font-label-md">Cari Kos</button>
          </div>
        ) : (
          <div className="space-y-4">
            {userOrders.map(order => (
              <div key={order.id} className="relative bg-[#FFFBF7] rounded-xl border-[1.5px] border-[#3E2723]/15 shadow-sm overflow-hidden flex flex-col md:flex-row">
                <div className="w-full md:w-32 h-40 md:h-auto overflow-hidden p-3">
                  <img src={order.image} alt={order.property} className="w-full h-full object-cover rounded-lg" />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-h3-id font-bold text-primary">{order.property}</h4>
                      <span className="bg-[#e8f5e9] text-[#2e7d32] font-label-sm text-label-sm px-3 py-1 rounded-full border border-[#2e7d32]/20">
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-on-surface-variant mt-1 text-body-sm">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      {order.location}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-[#3E2723]/10 flex justify-between items-center">
                    <div>
                      <p className="font-label-sm text-label-sm opacity-60">Jatuh Tempo</p>
                      <p className="text-body-md font-semibold text-primary">{order.dueDate}</p>
                    </div>
                    <button onClick={() => navigate('/order-confirmation')} className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-label-md text-label-md active:scale-95 transition-all text-white hover:bg-opacity-90">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-safe px-2 bg-[#FDF8F5] text-[#3E2723] border-t-[1.5px] border-primary-container/15 shadow-[0px_-4px_12px_rgba(62,39,35,0.05)]">
        <Link to="/home" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-4 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined">home</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Beranda</span>
        </Link>
        <Link to="/orders" className="flex flex-col items-center justify-center text-primary bg-[#F5E6DA] rounded-xl px-5 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>confirmation_number</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Pesanan</span>
        </Link>
        <Link to="/history" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-4 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Riwayat</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-4 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined">person</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Profil</span>
        </Link>
      </nav>
    </div>
  )
}
