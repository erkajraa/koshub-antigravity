import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useUser } from '../context/UserContext'

export default function PropertyDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { user } = useUser()
  const [toast, setToast] = useState('')

  const handleOrder = () => {
    if (user.isGuest) {
      setToast('Harap mendaftar atau masuk terlebih dahulu untuk memesan kos.')
    } else {
      setToast('Pesanan berhasil dibuat! Menunggu konfirmasi pengelola.')
    }
    setTimeout(() => setToast(''), 3000)
  }

  // Identifikasi kalau kos yang di klik lagi penuh (Misal ID 3 = Penuh)
  const isFull = id === '3'

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen relative pb-28">
      {/* Toast */}
      {toast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-surface-container-high border border-primary/20 text-on-surface px-6 py-3 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] z-[100] flex items-center gap-2 animate-bounce w-max max-w-sm">
          <span className="material-symbols-outlined text-primary">info</span>
          <span className="font-bold text-sm tracking-wide text-center">{toast}</span>
        </div>
      )}

      {/* TopAppBar Shared Component */}
      <header className="sticky top-0 z-40 bg-[#FDF8F5] dark:bg-stone-950 docked full-width border-b-[1.5px] border-[#3E2723]/15 dark:border-stone-800 shadow-[0_2px_4px_rgba(62,39,35,0.05)]">
        <div className="flex justify-between items-center w-full px-5 py-4 max-w-7xl mx-auto">
          <button onClick={() => navigate('/home')} aria-label="Go back" className="text-[#3E2723] dark:text-[#D7CCC8] hover:bg-[#F5E6DA] dark:hover:bg-stone-800 transition-colors p-2 rounded-full -ml-2 active:scale-95">
            <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
          </button>
          <h1 className="text-2xl font-black text-[#3E2723] dark:text-[#EFEBE9] tracking-tighter font-['Inter']">KOSHub</h1>
          <button className="text-[#3E2723] dark:text-[#D7CCC8] hover:bg-[#F5E6DA] dark:hover:bg-stone-800 transition-colors p-2 rounded-full -mr-2">
            <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Hero Gallery */}
        <section className="px-margin md:px-lg mt-md mb-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-unit h-[400px] md:h-[500px] rounded-xl overflow-hidden border-[1.5px] border-primary-container/15 shadow-[0_2px_4px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.15)] bg-surface-container-highest">
            <div className="md:col-span-2 h-full w-full relative">
              <img alt="Main premium room" className="w-full h-full object-cover p-1 rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB66ZOy5AvSwAnTy-FUin54i7ThomMZ2Z4loz9HJg2Q0Uzz2jU1BVP5Azm9sWlcU2ZikukldPdjLJm5LPwd96N9iGcdLlM_oury7pUI1P91WNcnSEA7CuIdE3Vr-zWeDjoro03S3IARnHUVXQ8vrIlMtR4Lbz9arth71Lijf94vp9Ip9ukDf8Hog6E03SIR-_5_vHQd7j40yfyr3g8T74Mc7DzQ5ua4eXT-8sHodA6R4T_Q5BZZt1aF78OF7VdkgUs1t2GysCfOXJuD" />
            </div>
            <div className="hidden md:flex flex-col gap-unit h-full">
              <div className="h-1/2 w-full relative">
                <img alt="Modern bathroom" className="w-full h-full object-cover p-1 pb-0 rounded-t-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuAe-nGwDL6rc3vmkwz5DmAWsjkDt7pT2_XSrMs6BiSUrDs3fp1TSUcsg7g6Cojbot8HclbPnflz70au4iWy5V9k7xSTPfAtrLdexdk_gPOeCM8-PYoSfaovkXaeOhWZsGKRj60ptxFnm4eaqfwLJXxyB18YNQv7eaEWbqiZkUaMOm38EYaqYKheY99xawAH2lSkDhOPCf2SDnSYQPLcSM-ndS6XofWTqdVsDU2-Nq4MQR-8NGn-OdR0pT6_3QvmoFQu-xrRMshoDF" />
              </div>
              <div class="h-1/2 w-full relative">
                <img alt="Work desk area" className="w-full h-full object-cover p-1 pt-0 rounded-b-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdbThcIIdNJvomv8xjJbVAoLlgEbxn91yJITKBLNI5QyHsGI-Id2n497_6synMzHTYgZKzjIeGzkvF2J8hJIUgCNbAZDimM5rfziyQACaHzfoTzADW7sDhh6hEE2s29w8jVFkETfWFkdIZ7irH_WUiDLLBIVZQW_2ZopTmc2e31KKPIg4QXen7XMupSuZhDrvBPVaE4YijkTS-sJSe4q7DfUA5KyeRWw9FK-BtPphQrVCuMlDeeRlFdmlTFgTo6rz90BWI1eX8PuKv" />
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl px-margin md:px-lg">
          {/* Left Content Column */}
          <div className="lg:col-span-2 space-y-xl">
            {/* Title & Header */}
            <section>
              <div className="flex items-start justify-between gap-md mb-xs">
                <h2 className="font-h1-id text-h1-id text-primary">Kos Elit Musi Palembang</h2>
                <div className="flex-shrink-0 bg-surface-container text-on-surface-variant border border-outline-variant px-3 py-1 rounded font-label-sm text-label-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#F59E0B]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  4.9
                </div>
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                <p>Jl. Jenderal Sudirman, Palembang, Sumatera Selatan</p>
              </div>
              <div className={`mt-md inline-flex items-center gap-2 border px-3 py-1.5 rounded font-label-sm text-label-sm ${isFull ? 'bg-error/10 border-error/20 text-error' : 'bg-[#E8F5E9] border-[#A5D6A7] text-[#2E7D32]'}`}>
                <span className="material-symbols-outlined text-[16px]">{isFull ? 'cancel' : 'check_circle'}</span>
                {isFull ? 'Kamar Penuh' : 'Tersedia'}
              </div>
            </section>

            {/* Facilities */}
            <section className="border-t-[1.5px] border-primary-container/15 pt-xl">
              <h3 className="font-h3-id text-h3-id text-primary mb-md">Fasilitas Utama</h3>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-y-lg gap-x-2">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">wifi</span>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">WiFi Cepat</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">ac_unit</span>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">AC Dingin</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">shower</span>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">Kamar Mandi Dalam</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">directions_car</span>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">Parkir Luas</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">bed</span>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">Kasur Queen</span>
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="border-t-[1.5px] border-primary-container/15 pt-xl">
              <h3 className="font-h3-id text-h3-id text-primary mb-md">Tentang Kos Ini</h3>
              <div className="font-body-md text-body-md text-on-surface-variant space-y-4">
                <p>Nikmati pengalaman hunian eksklusif di jantung kota Palembang. Kos Elit Musi menawarkan kenyamanan paripurna dengan desain interior modern dan fasilitas lengkap layaknya hotel berbintang.</p>
                <p>Lokasi kami sangat strategis, hanya berjarak 10 menit berkendara menuju Ikon Kota, Jembatan Ampera. Selain itu, akses menuju Universitas Sriwijaya (UNSRI) kampus Bukit Besar dan pusat perbelanjaan di kawasan Sudirman dapat dijangkau dengan mudah. Cocok bagi Anda profesional muda maupun mahasiswa yang mencari ketenangan dan kepastian di tengah kesibukan urban.</p>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-surface border-[1.5px] border-primary-container/15 rounded-lg p-lg shadow-[0_2px_4px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.15)] sticky top-28">
              <h3 className="font-h3-id text-h3-id text-primary mb-md">Informasi Pengelola</h3>
              <div className="flex items-center gap-md mb-lg">
                <div className="w-14 h-14 rounded-full bg-surface-dim overflow-hidden border border-outline-variant shrink-0">
                  <img alt="Profile picture of Ibu Desi" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDm670URbvEtyPG-24PW2OFBG1Ha5dGWsjzwZ0Eii0nYpybTWGWfa2KoP16hDGwYsQbaslFd5pEn-xb0qPT5FpGiTo9WpLapC8XZ9YsdoYxKLyeWOZf2yqx_RyCFTny1l8oeMHivcTdoLbECKPg9DsCLYcQL6B3GUihRUgseCDCRv1CeH0lURgfqIEk54b0-ZUw1ocLluBwqqz5WKl9AdnOgc34ZhBtHE2JTIfAPmvzWv547zRPh0Yix-R90hM_pEnxJQ5nwyJpDT-t" />
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">Dikelola oleh Ibu Desi</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Bergabung sejak 2021</p>
                </div>
              </div>
              <button onClick={() => navigate('/chat')} className="w-full py-3 bg-surface-container border border-outline-variant rounded text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors flex justify-center items-center gap-2 active:scale-95">
                <span className="material-symbols-outlined text-[18px]">chat</span>
                Hubungi Pengelola
              </button>
              
              <div className="mt-lg pt-lg border-t border-primary-container/10">
                <div className="flex items-center gap-3 text-on-surface-variant font-body-sm text-body-sm mb-3">
                  <span className="material-symbols-outlined text-[20px]">security</span>
                  <span>Keamanan 24 Jam dengan CCTV</span>
                </div>
                <div className="flex items-center gap-3 text-on-surface-variant font-body-sm text-body-sm">
                  <span className="material-symbols-outlined text-[20px]">cleaning_services</span>
                  <span>Pembersihan kamar 1x seminggu</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-surface-container-lowest border-t-[1.5px] border-primary-container/10 shadow-[0_-4px_20px_rgba(62,39,35,0.15)] z-50 p-4 md:px-lg">
        <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Harga Sewa</span>
            <div className="flex items-baseline gap-1">
              <span className="font-h2-id text-h2-id text-primary">Rp 2.500.000</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">/ bulan</span>
            </div>
          </div>
          <button onClick={() => navigate('/order-confirmation')} disabled={isFull} className={`font-label-md text-label-md px-8 py-3 rounded-md shadow-[0_2px_4px_rgba(62,39,35,0.2)] whitespace-nowrap active:scale-95 transition-all ${isFull ? 'bg-surface-variant text-on-surface-variant cursor-not-allowed' : 'bg-primary text-on-primary hover:bg-tertiary-container border border-on-surface'}`}>
             {isFull ? 'Kamar Penuh' : 'Pesan Sekarang'}
          </button>
        </div>
      </div>
    </div>
  )
}
