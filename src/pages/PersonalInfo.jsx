import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function PersonalInfo() {
  const navigate = useNavigate()

  return (
    <div className="bg-[#FFFBF7] min-h-screen text-on-background font-inter pb-28">
      <header className="sticky top-0 z-40 bg-[#FFFBF7] border-b-[1.5px] border-[#3E2723]/10">
        <div className="flex items-center px-4 py-4 max-w-md mx-auto gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-surface-variant active:scale-95 transition-all">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h1 className="text-body-lg font-semibold text-primary">Informasi Pribadi</h1>
        </div>
      </header>

      <main className="max-w-md mx-auto px-5 py-6 space-y-4">
        <div className="bg-surface-container-lowest border-[1.5px] border-[#3E2723]/10 rounded-2xl p-4">
          <p className="text-body-sm text-on-surface-variant mb-1">Nama Lengkap</p>
          <p className="font-semibold text-primary">erika</p>
        </div>
        <div className="bg-surface-container-lowest border-[1.5px] border-[#3E2723]/10 rounded-2xl p-4">
          <p className="text-body-sm text-on-surface-variant mb-1">Email</p>
          <p className="font-semibold text-primary">erika@example.com</p>
        </div>
        <div className="bg-surface-container-lowest border-[1.5px] border-[#3E2723]/10 rounded-2xl p-4">
          <p className="text-body-sm text-on-surface-variant mb-1">Nomor Telepon</p>
          <p className="font-semibold text-primary">+62 812-3456-7890</p>
        </div>
      </main>
    </div>
  )
}
