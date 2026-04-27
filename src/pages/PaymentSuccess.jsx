import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function PaymentSuccess() {
  const navigate = useNavigate()

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen flex flex-col max-w-md mx-auto relative overflow-hidden pb-20">
      <div className="flex-1 px-margin py-xl flex flex-col items-center">
        <div className="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center mb-lg shadow-lg">
          <span className="material-symbols-outlined text-on-primary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
        </div>
        <h1 className="font-h2-id text-h2-id text-primary text-center mb-xs">Pembayaran Berhasil!</h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant text-center mb-xl">Terima kasih atas pesanan Anda. Hunian impian Anda telah dikonfirmasi.</p>
        
        <div className="w-full bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col relative border-[1.5px] border-[#3E2723]/15 shadow-[0_2px_4px_rgba(62,39,35,0.05),0_12px_24px_rgba(62,39,35,0.1)]">
          <div className="p-lg bg-surface-container-low border-b-[1.5px] border-primary/10">
            <div className="flex justify-between items-center mb-sm">
              <span className="font-label-md text-label-md text-on-surface-variant">ID TRANSAKSI</span>
              <span className="font-label-md text-label-md text-primary">KSH-20231024-001</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-label-md text-label-md text-on-surface-variant">TANGGAL</span>
              <span className="font-label-md text-label-md text-primary">24 Okt 2023, 14:30</span>
            </div>
          </div>
          
          <div className="p-lg space-y-md">
            <div className="flex gap-md items-start">
              <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-[1.5px] border-primary/10">
                <img alt="Property Thumbnail" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3bSknyBjKwYCgG1XlrjgbAxtVX2xbn1mBtUZ-BQmSaGj9Ppm4wqTZr-qvOM7s43iaMrkc2SxK2z3iT2ddib09-bAPCQXQs2m2zDes1v9t3u4MLICLVdhROMDbPEVR4bs7tgYNuKaBrYgG__5kopxYyBNOV5t_bfQSmSXXfN63n6wC-Rmx136BQtoLX02EIQV9EvEjbSs1_ScC9wovINa913WQwR6pMjcz0jvmBsCi3_KyRgf4c5f-UTjnMCwbPIBl1wXT4Y4T0udR"/>
              </div>
              <div className="flex-1">
                <h3 className="font-h3-id text-h3-id text-primary leading-tight">Kos Elit Musi Palembang</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-[16px]">location_on</span>
                  Bukit Kecil, Palembang
                </p>
              </div>
            </div>
            
            <div className="pt-md border-t-[1.5px] border-dashed border-outline-variant space-y-sm">
              <div className="flex justify-between items-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">Durasi Sewa</span>
                <span className="font-body-md text-body-md text-primary">1 Bulan</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">Metode Pembayaran</span>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[20px]">account_balance_wallet</span>
                  <span className="font-body-md text-body-md text-primary">BCA Virtual Account</span>
                </div>
              </div>
            </div>
            
            <div className="pt-md border-t-[1.5px] border-primary/10 flex justify-between items-center">
              <span className="font-label-md text-label-md text-primary">TOTAL HARGA</span>
              <span className="font-h2-id text-h2-id text-primary">Rp 2.500.000</span>
            </div>
          </div>
          
          <div className="h-4 w-full bg-background relative overflow-hidden">
            <div className="absolute -top-2 w-full flex justify-around">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="w-4 h-4 bg-background rounded-full border-[1.5px] border-primary/5"></div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="w-full mt-xl space-y-md">
          <button className="w-full py-md bg-primary-container text-on-primary rounded-xl font-label-md text-label-md shadow-md border-[1.5px] border-primary transition-all active:scale-95">
             Lihat Pesanan Saya
          </button>
          <button onClick={() => navigate('/home')} className="w-full py-md bg-transparent text-primary rounded-xl font-label-md text-label-md border-[1.5px] border-primary/20 hover:bg-surface-container-low transition-all active:scale-95">
             Kembali ke Beranda
          </button>
        </div>
        
        <div className="mt-2xl text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant flex items-center justify-center gap-1">
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            Transaksi Aman oleh KOSHub Secure
          </p>
        </div>
      </div>
      
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-2 pb-6 bg-[#FDFBF7] border-t-[1.5px] border-[#3E2723]/10 z-50">
        <Link to="/home" className="flex flex-col items-center justify-center text-stone-400 px-3 py-1.5 transition-transform active:scale-90">
          <span className="material-symbols-outlined">home</span>
          <span className="font-['Inter'] text-[11px] font-medium mt-1">Beranda</span>
        </Link>
        <button className="flex flex-col items-center justify-center text-[#3E2723] bg-[#F5E6DA] rounded-xl px-4 py-1.5 transition-transform active:scale-90">
          <span className="material-symbols-outlined">confirmation_number</span>
          <span className="font-['Inter'] text-[11px] font-medium mt-1">Pesanan</span>
        </button>
        <button className="flex flex-col items-center justify-center text-stone-400 px-3 py-1.5 transition-transform active:scale-90">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="font-['Inter'] text-[11px] font-medium mt-1">Riwayat</span>
        </button>
        <Link to="/profile" className="flex flex-col items-center justify-center text-stone-400 px-3 py-1.5 transition-transform active:scale-90">
          <span className="material-symbols-outlined">person</span>
          <span className="font-['Inter'] text-[11px] font-medium mt-1">Profil</span>
        </Link>
      </nav>
    </div>
  )
}
