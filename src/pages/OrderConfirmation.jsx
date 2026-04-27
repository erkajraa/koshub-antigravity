import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

export default function OrderConfirmation() {
  const navigate = useNavigate()
  const { userOrders, setUserOrders, userHistory, setUserHistory, userNotifications, setUserNotifications } = useUser()

  const handleConfirmOrder = () => {
    const newOrder = {
      id: Date.now(),
      property: 'Kos Elit Musi Palembang',
      location: 'Ilir Barat I, Palembang',
      status: 'Lunas',
      dueDate: '24 Mar 2024',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3bSknyBjKwYCgG1XlrjgbAxtVX2xbn1mBtUZ-BQmSaGj9Ppm4wqTZr-qvOM7s43iaMrkc2SxK2z3iT2ddib09-bAPCQXQs2m2zDes1v9t3u4MLICLVdhROMDbPEVR4bs7tgYNuKaBrYgG__5kopxYyBNOV5t_bfQSmSXXfN63n6wC-Rmx136BQtoLX02EIQV9EvEjbSs1_ScC9wovINa913WQwR6pMjcz0jvmBsCi3_KyRgf4c5f-UTjnMCwbPIBl1wXT4Y4T0udR'
    }
    setUserOrders([...userOrders, newOrder])
    setUserHistory([...userHistory, newOrder])
    setUserNotifications([{
      id: Date.now(),
      title: 'Pemesanan Berhasil',
      message: `Sudah memesan di Kos Elit Musi Palembang dengan harga Rp 2.500.000. Masa sewa dari 01 Nov 2023 - 01 Des 2023.`,
      time: 'Baru saja',
      unread: true
    }, ...userNotifications])
    navigate('/payment-success')
  }

  return (
    <div className="bg-[#FFFBF7] min-h-screen text-on-background font-inter pb-28">
      <header className="sticky top-0 z-40 bg-[#FFFBF7] border-b-[1.5px] border-[#3E2723]/10">
        <div className="flex justify-between items-center px-4 py-4 max-w-md mx-auto">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-[#F5E6DA] active:scale-95 transition-all">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h1 className="text-body-lg font-semibold text-primary">Konfirmasi</h1>
          <button className="p-2 -mr-2 rounded-full hover:bg-[#F5E6DA] active:scale-95 transition-all">
            <span className="material-symbols-outlined text-primary">more_vert</span>
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-5 py-6 space-y-6 flex flex-col items-center">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-16 h-16 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mb-2 shadow-sm border border-secondary/20">
            <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
          </div>
          <h2 className="text-h2-id font-bold text-primary">Hampir Selesai!</h2>
          <p className="text-body-sm text-on-surface-variant px-4">Tinjau kembali pesanan Anda sebelum mengonfirmasi.</p>
        </div>

        <div className="w-full bg-surface-container-lowest border-[1.5px] border-[#3E2723]/10 rounded-2xl shadow-[0_4px_12px_rgba(62,39,35,0.05)] overflow-hidden">
          <div className="h-48 w-full">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB66ZOy5AvSwAnTy-FUin54i7ThomMZ2Z4loz9HJg2Q0Uzz2jU1BVP5Azm9sWlcU2ZikukldPdjLJm5LPwd96N9iGcdLlM_oury7pUI1P91WNcnSEA7CuIdE3Vr-zWeDjoro03S3IARnHUVXQ8vrIlMtR4Lbz9arth71Lijf94vp9Ip9ukDf8Hog6E03SIR-_5_vHQd7j40yfyr3g8T74Mc7DzQ5ua4eXT-8sHodA6R4T_Q5BZZt1aF78OF7VdkgUs1t2GysCfOXJuD" alt="Room" className="w-full h-full object-cover" />
          </div>
          <div className="p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex flex-col gap-1">
                <h3 className="text-h3-id font-bold text-primary">Kos Elit Musi Palembang</h3>
                <div className="flex items-center gap-1 text-on-surface-variant text-body-sm">
                  <span className="material-symbols-outlined text-[16px]">location_on</span>
                  Ilir Barat I, Palembang
                </div>
              </div>
              <span className="bg-surface-container text-on-surface-variant text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded border border-[#3E2723]/10 shrink-0">Premium</span>
            </div>

            <div className="border-t-[1.5px] border-dashed border-[#3E2723]/15 pt-4 space-y-3">
              <div className="flex justify-between items-center text-body-sm">
                <span className="text-on-surface-variant">Durasi Sewa</span>
                <span className="font-semibold text-primary">1 Bulan</span>
              </div>
              <div className="flex justify-between items-center text-body-sm">
                <span className="text-on-surface-variant">Mulai Sewa</span>
                <span className="font-semibold text-primary">01 Nov 2023</span>
              </div>
            </div>

            <div className="border-t-[1.5px] border-dashed border-[#3E2723]/15 pt-4 flex justify-between items-center">
              <span className="text-label-md font-semibold text-primary">Total Harga</span>
              <span className="text-h3-id font-bold text-secondary">Rp 2.500.000</span>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#FAF0E6] border border-[#E6D5C3] rounded-xl p-4 flex gap-3 text-body-sm text-[#5C4D40]">
          <span className="material-symbols-outlined text-[20px] shrink-0 text-primary" style={{fontVariationSettings: "'FILL' 1"}}>info</span>
          <p><strong>Informasi:</strong> Pengelola akan segera menghubungi Anda melalui WhatsApp atau telepon setelah konfirmasi dilakukan.</p>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full bg-[#FFFBF7] p-4 border-t-[1.5px] border-[#3E2723]/10 shadow-[0_-4px_12px_rgba(62,39,35,0.05)] z-50">
        <div className="max-w-md mx-auto">
          <button onClick={handleConfirmOrder} className="w-full py-4 bg-primary text-white rounded-xl font-label-md shadow-[0_4px_12px_rgba(39,19,16,0.3)] hover:bg-primary-container active:scale-95 transition-all text-base">
            Konfirmasi Pemesanan
          </button>
        </div>
      </div>
    </div>
  )
}
