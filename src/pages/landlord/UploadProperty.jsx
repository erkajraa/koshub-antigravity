import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import { LandlordNav } from './Dashboard'

function UploadProperty() {
  const navigate = useNavigate()
  const { myProperties, setMyProperties } = useUser()

  const [form, setForm] = useState({
    title: '',
    location: '',
    price: '',
    status: 'Tersedia'
  })

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newProp = {
      ...form,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&auto=format&fit=crop&q=60' // mock uploaded image
    }
    
    setMyProperties([newProp, ...myProperties])
    navigate('/landlord/dashboard')
  }

  return (
    <div className="bg-slate-950 font-body-md text-white min-h-screen pb-32">
      <header className="bg-slate-900 border-b border-slate-800 flex items-center w-full px-5 h-16 sticky top-0 z-50">
        <Link to="/landlord/dashboard" className="p-2 -ml-2 text-slate-400 hover:text-white transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold ml-2">Tambah Properti Baru</h1>
      </header>

      <main className="px-margin pt-xl space-y-xl max-w-[360px] mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Photo Upload Mock */}
          <div className="w-full h-40 rounded-xl border-2 border-dashed border-slate-700 bg-slate-900 flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:border-blue-500 transition-colors">
            <span className="material-symbols-outlined text-4xl mb-2">add_photo_alternate</span>
            <span className="text-sm font-medium">Unggah Foto (Maks. 5 MB)</span>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Nama Kos</label>
              <input required name="title" value={form.title} onChange={handleChange} placeholder="Contoh: Kos Exclusive Kinari" className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:border-blue-500 outline-none" />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Lokasi / Alamat</label>
              <input required name="location" value={form.location} onChange={handleChange} placeholder="Contoh: Bukit Besar, Palembang" className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:border-blue-500 outline-none" />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Harga per Bulan (Rp)</label>
              <input required type="number" name="price" value={form.price} onChange={handleChange} placeholder="Contoh: 1500000" className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:border-blue-500 outline-none" />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Status Kamar</label>
              <select name="status" value={form.status} onChange={handleChange} className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:border-blue-500 outline-none appearance-none">
                <option value="Tersedia">Tersedia</option>
                <option value="Penuh">Penuh</option>
                <option value="Sisa 1 Kamar">Sisa 1 Kamar</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-4 font-bold active:scale-95 transition-transform mt-4">
            Publikasikan Properti
          </button>
        </form>
      </main>

      <LandlordNav />
    </div>
  )
}

export default UploadProperty
