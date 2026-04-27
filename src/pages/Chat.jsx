import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Chat() {
  const navigate = useNavigate()

  return (
    <div className="bg-background min-h-screen text-on-background font-inter flex justify-center">
      <div className="w-full max-w-[360px] bg-surface h-screen shadow-[0_2px_0_0_rgba(62,39,35,0.05),0_12px_24px_-12px_rgba(62,39,35,0.2)] flex flex-col relative overflow-hidden">
        {/* TopAppBar */}
        <header className="flex items-center justify-between px-5 h-16 w-full z-50 fixed top-0 bg-[#FFFBF7] border-b-[1.5px] border-[#3E2723]/15 max-w-[360px]">
          <div className="flex items-center gap-sm">
            <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#F5E6DA] active:scale-95 duration-150">
              <span className="material-symbols-outlined text-[#3E2723]">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <h1 className="font-inter font-semibold tracking-tight text-[#3E2723] text-body-md">Ibu Desi</h1>
              <p className="font-inter text-label-sm text-[#3E2723]/60">Kos Elit Musi Palembang</p>
            </div>
          </div>
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#F5E6DA] active:scale-95 duration-150">
            <span className="material-symbols-outlined text-[#3E2723]">more_vert</span>
          </button>
        </header>

        {/* Chat Content */}
        <main className="flex-1 overflow-y-auto px-5 pt-20 pb-24 flex flex-col gap-4">
          {/* Date Indicator */}
          <div className="flex justify-center my-2">
            <span className="bg-[#F5E6DA] px-3 py-1 rounded-full font-label-sm text-[#5c4131] border border-[#3E2723]/10">Hari ini</span>
          </div>
          
          {/* Property Context Card */}
          <div className="bg-surface-container-lowest p-2 rounded-xl border-[1.5px] border-[#3E2723]/15 shadow-[0_2px_0_0_rgba(62,39,35,0.05),0_12px_24px_-12px_rgba(62,39,35,0.2)] mb-2">
            <div className="flex gap-2">
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-[#3E2723]/10 p-[2px]">
                <img alt="Kos Elit Musi Palembang" className="w-full h-full object-cover rounded-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJfcpnJUIUvkBc2XsrpAhjAMArxfDWcNie6SPM43u34PeKf_xJegkcLxfNYUc9aYpjUXPDOS0bOSUgPGFyQY95amYS4cOgrSHa38McgFzoSMP2SObihhs8KAiOUyfTKveUL6SXvV__4ZA3c7TAGMTwEBuAv6_Rn2cC9h-9yUpiJk4s88beVw7oxxaGxo5S1vi-7-WNyG9CysUXfEG0uHpF4RoPuxmn1SbOgi55evLp7Y9gQN06nH-Ydqlveq4f478t1wJ6p3QIcc77"/>
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-label-md text-primary">Kos Elit Musi</p>
                <p className="font-body-sm text-on-surface-variant">Rp 2.500.000/bulan</p>
                <div className="flex items-center mt-1">
                  <span className="bg-green-100 text-green-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-green-200">TERSEDIA</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Message Bubbles */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col max-w-[85%] self-start">
              <div className="bg-surface-container-lowest border-[1.5px] border-[#3E2723]/15 p-3 rounded-tr-xl rounded-bl-xl rounded-br-xl shadow-[2px_2px_0_0_rgba(62,39,35,0.05)]">
                <p className="font-body-md text-primary">Selamat siang! Apakah ada yang bisa saya bantu terkait unit di Kos Elit Musi?</p>
              </div>
              <span className="font-label-sm text-on-surface-variant mt-1 ml-1">13:05</span>
            </div>
            
            <div className="flex flex-col max-w-[85%] self-end">
              <div className="bg-primary-container border-[1.5px] border-[#3E2723]/10 p-3 rounded-tl-xl rounded-bl-xl rounded-br-xl shadow-[2px_2px_0_0_rgba(62,39,35,0.05)]">
                <p className="font-body-md text-[#EFEBE9]">Siang Ibu Desi, saya ingin tanya apakah kamar dengan balkon masih tersedia untuk bulan depan?</p>
              </div>
              <div className="flex items-center justify-end gap-1 mt-1 mr-1">
                <span className="font-label-sm text-on-surface-variant">13:10</span>
                <span className="material-symbols-outlined text-[16px] text-primary" style={{fontVariationSettings: "'FILL' 0"}}>done_all</span>
              </div>
            </div>
            
            <div className="flex flex-col max-w-[85%] self-start">
              <div className="bg-surface-container-lowest border-[1.5px] border-[#3E2723]/15 p-3 rounded-tr-xl rounded-bl-xl rounded-br-xl shadow-[2px_2px_0_0_rgba(62,39,35,0.05)]">
                <p className="font-body-md text-primary">Masih ada satu unit di lantai 2. Fasilitasnya sudah lengkap dengan AC, Water Heater, dan High-speed Wifi.</p>
              </div>
              <span className="font-label-sm text-on-surface-variant mt-1 ml-1">13:12</span>
            </div>
            
            <div className="flex flex-col max-w-[85%] self-start">
              <div className="bg-surface-container-lowest border-[1.5px] border-[#3E2723]/15 p-1 rounded-tr-xl rounded-bl-xl rounded-br-xl shadow-[2px_2px_0_0_rgba(62,39,35,0.05)]">
                <img alt="Balkon Unit" className="rounded-lg w-full aspect-video object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo1WPsttdCmG6xyJdo0JmQHOeN-hUszF3S2zJgwM9tMIhZPMxPQ1P4tqKtBkeWTjeyMagnis-yek7v8uninhKIguf6ORWUDFVVisJ7J5Qa0SVtRgg_IsyNfoP5dnMMTPX8sjWOLtIa3vlt1GgGoadGDbCKTsV4nHMQCN6-K2T_Z5M8JlVP8SO8T9VxY4XGhSxLEIxEIGa5Rto34D-aX2rhKTM8AheE5lSgW3CGeiLtkS7T-p1BISIgmV3vic9_5hq7Ktvl-df9dNUI"/>
                <div className="p-2">
                  <p className="font-body-sm text-primary italic">Ini foto balkon dari unit lantai 2 tersebut.</p>
                </div>
              </div>
              <span className="font-label-sm text-on-surface-variant mt-1 ml-1">13:13</span>
            </div>
          </div>
        </main>

        {/* Bottom Input Field */}
        <footer className="fixed bottom-0 p-4 bg-[#FFFBF7] border-t-[1.5px] border-[#3E2723]/15 z-50 w-full max-w-[360px]">
          <div className="flex items-end gap-2">
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F5E6DA] text-primary active:scale-95 duration-150 flex-shrink-0">
              <span className="material-symbols-outlined">add</span>
            </button>
            <div className="relative flex-1">
              <textarea className="w-full bg-[#F5E6DA] border-[1.5px] border-[#3E2723]/15 rounded-2xl px-4 py-2 font-body-md focus:ring-0 focus:border-primary-container outline-none resize-none transition-all" placeholder="Ketik pesan..." rows="1"></textarea>
            </div>
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-container text-white shadow-[0_2px_0_0_rgba(62,39,35,0.05),0_12px_24px_-12px_rgba(62,39,35,0.2)] active:scale-95 duration-150 flex-shrink-0">
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>send</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}
