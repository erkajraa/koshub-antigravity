import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const initialKosData = [
  {
    id: 1,
    title: 'Kos Ampera Indah',
    location: 'Ilir Barat I, Palembang',
    rating: '4.8',
    price: '1.500.000',
    facilities: ['wifi', 'ac_unit', 'shower'],
    status: 'Tersedia',
    category: 'Kos Putri',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBPob03YOS_DNAxBQgNkYjnEQOtW6K3sgCp-jOw-Q4aWfw8Ua-X-zSLl_HfIXHK-YfiidXHqIIO1WRsb31GyBRMWtukjifQfpwZ5DgXyLV1r27LgDkfhaDmyAcRQcCWMcRXUEq4j7LDz8NbAfZrglMjLDbO5p8OV2niXskFGeoSO4oftO7_y89IJ-8W54ECso2xlQWIHQRVLtzEzYF1P5hp-ijqkcAf9Kxn05wdy1zq5wzpa7k3mlbGI2sTuJsc-Y_xCYEdbEeHlNb'
  },
  {
    id: 2,
    title: 'Signature Residence',
    location: 'Jakabaring, Palembang',
    rating: '4.9',
    price: '2.200.000',
    facilities: ['wifi', 'ac_unit', 'directions_car'],
    status: 'Tersedia',
    category: 'Campuran',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeURusql9eTbEntZVqJUssANfRdgGDAjXXr6o_fdsjl1i2-V4yy56Hzc9HJQ_3LS7_Jywnej3nVRaHUltyW35a8eG5qfZKJ7zIh5MSdCkB_7-8tulANx4R1wCWXn4j7lEWwHJ-waYfwV9HyZfqNf-7luqACxQULtPtHHbsKyffFt6DPfDGHOTfWsHMjyIgHCDhjJvQzQQKmzWCGAObeodPd0hlG5DDIl4kGvJRTTU4YcnyWD-2DrbtFGgVeibhvwCiKTImvqah1CUF'
  },
  {
    id: 3,
    title: 'Griya Musi Modern',
    location: 'Sako, Palembang',
    rating: '4.5',
    price: '1.200.000',
    facilities: ['wifi', 'ac_unit'],
    status: 'Penuh',
    category: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkOTu3kLPBaqZlEGQAJHFMVOyLrf3CH3BPr09wHwEi_D7AszIroA87lqnjjvL92XW1_OlWwRr-nowMDcNTN9CpisYlN42iOZw2Ev6rdbfb9jcJ88Jk9mG6m6zA0pQR6eNSWj_4ijrNetCuiu_2AVR-Z-FIDst46LzZBEN9LXbl5U7qpAmMgCmwOze-nAo_n4xjKveEAQTihXY5sxKxMVDMh4WlYmYqDZpvqEf19ai6-l9u-FjqYzLdASbORo64XC-9hKzMEH4qzHsi'
  }
]

function PropertyCard({ data, onDetailClick }) {
  const isFull = data.status === 'Penuh'

  return (
    <div className="bg-surface-bright border border-primary/15 rounded-2xl shadow-[0_2px_4px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.15)] overflow-hidden group flex flex-col">
      <div className="p-1">
        <div className={`relative h-56 rounded-xl overflow-hidden ${isFull ? 'opacity-90' : ''}`}>
          <img 
            alt={data.title} 
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${isFull ? 'grayscale-[20%]' : ''}`}
            src={data.image} 
          />
          {isFull ? (
             <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
               <span className="bg-white/90 text-primary font-bold px-4 py-2 rounded-lg border-2 border-primary/20">PENUH</span>
             </div>
          ) : (
             data.category && (
               <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur text-primary font-label-sm rounded-lg border border-[#3E2723]/10">
                 {data.category}
               </div>
             )
          )}
        </div>
      </div>

      <div className="p-4 space-y-3 flex flex-col justify-between flex-1">
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className={`font-h3-id text-h3-id ${isFull ? 'text-primary/60' : 'text-primary'}`}>{data.title}</h3>
              <div className="flex items-center gap-1 text-on-surface-variant text-body-sm mt-1">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                {data.location}
              </div>
            </div>
            <div className={isFull ? "bg-stone-200 px-2 py-1 rounded text-stone-600 font-label-sm" : "bg-[#F59E0B]/10 px-2 py-1 rounded text-[#D97706] font-label-sm border border-[#F59E0B]/20 flex items-center gap-1"}>
              <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              {data.rating}
            </div>
          </div>

          <div className={`flex gap-2 py-2 mt-2 ${isFull ? 'opacity-50' : ''}`}>
            {data.facilities.map((icon, idx) => (
               <div key={idx} className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                 <span className="material-symbols-outlined text-[16px]">{icon}</span>
               </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-primary-container/10 flex justify-between items-center mt-2">
          <div>
            <span className={`${isFull ? 'text-primary/60' : 'text-primary'} font-bold text-lg`}>Rp {data.price}</span>
            <span className="text-on-surface-variant text-xs">/bulan</span>
          </div>
          <button 
            onClick={() => onDetailClick(data.id)} 
            className={`px-4 py-2 rounded-xl font-label-md transition-colors active:scale-95 ${isFull ? 'bg-error/10 text-error border border-error/20 cursor-not-allowed' : 'bg-primary text-on-primary shadow-md hover:bg-primary-container border border-primary-container/20'}`}
          >
            {isFull ? 'Penuh' : 'Detail'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Home() {
  const navigate = useNavigate()
  const { user, avatarUrl, userNotifications } = useUser()
  const [searchQuery, setSearchQuery] = useState('')

  const handleDetailClick = (id) => {
    navigate(`/kos/${id}`)
  }

  const filteredKos = initialKosData.filter(kos => 
    kos.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    kos.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (kos.category && kos.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
    kos.facilities.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const isHomeActive = searchQuery === ''

  return (
    <div className="bg-background text-on-background font-inter min-h-screen pb-28 relative">
      <header className="sticky top-0 z-40 bg-[#FDF8F5] dark:bg-stone-950 border-b-[1.5px] border-[#3E2723]/15 dark:border-stone-800 shadow-[0_2px_4px_rgba(62,39,35,0.05)] w-full">
        <div className="flex justify-between items-center w-full px-5 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black text-[#3E2723] dark:text-[#EFEBE9] tracking-tighter">KOSHub</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer" onClick={() => navigate('/notifications')}>
              <button className="p-2 transition-colors duration-300 ease-in-out hover:bg-[#F5E6DA] dark:hover:bg-stone-800 rounded-full -mr-2">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              {userNotifications?.some(n => n.unread) && <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>}
            </div>
            <img 
              alt={user.name} 
              className="w-10 h-10 rounded-full border-2 border-primary-container/20 object-cover bg-white" 
              src={user.isGuest ? 'https://ui-avatars.com/api/?name=Guest&background=random' : avatarUrl} 
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-margin mt-md space-y-xl">
        <section className="space-y-gutter">
          <div className="flex flex-col md:flex-row gap-gutter">
            <div className="flex-1 relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary-container/60 group-focus-within:text-primary-container">search</span>
              <input 
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-[1.5px] border-primary-container/15 rounded-xl font-body-md text-primary focus:outline-none focus:ring-2 focus:ring-primary-container/20 transition-all shadow-[0_2px_4px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.15)]" 
                placeholder="Cari area, kos, atau kampus..." 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-gutter py-4 bg-primary text-on-primary rounded-xl font-label-md transition-transform active:scale-95 shadow-md hover:bg-primary-container">
              <span className="material-symbols-outlined text-[20px]">tune</span>
              <span>Filter</span>
            </button>
          </div>
          
          {/* Quick Filters */}
          <div className="flex gap-sm overflow-x-auto pb-2 scrollbar-hide -mx-margin px-margin">
            <button onClick={() => setSearchQuery('Putri')} className={`flex-none px-4 py-2 ${searchQuery.toLowerCase() === 'putri' ? 'bg-secondary-container text-on-secondary-container border border-secondary border-opacity-20' : 'bg-surface-container-highest text-on-surface-variant border border-outline-variant'} rounded-full font-label-sm flex items-center gap-2 transition-colors`}>
              <span className="material-symbols-outlined text-[18px]">female</span>
              Kos Putri
            </button>
            <button onClick={() => setSearchQuery('ac_unit')} className={`flex-none px-4 py-2 ${searchQuery.toLowerCase() === 'ac_unit' ? 'bg-secondary-container text-on-secondary-container border border-secondary border-opacity-20' : 'bg-surface-container-highest text-on-surface-variant border border-outline-variant'} rounded-full font-label-sm flex items-center gap-2 transition-colors`}>
              <span className="material-symbols-outlined text-[18px]">ac_unit</span>
              AC
            </button>
            <button onClick={() => setSearchQuery('wifi')} className={`flex-none px-4 py-2 ${searchQuery.toLowerCase() === 'wifi' ? 'bg-secondary-container text-on-secondary-container border border-secondary border-opacity-20' : 'bg-surface-container-highest text-on-surface-variant border border-outline-variant'} rounded-full font-label-sm flex items-center gap-2 transition-colors`}>
              <span className="material-symbols-outlined text-[18px]">wifi</span>
              WiFi Gratis
            </button>
          </div>
        </section>

        <section className="mb-xl">
          <div className="flex justify-between items-baseline mb-gutter">
            <h2 className="font-h2-id text-h2-id text-primary">{searchQuery ? 'Hasil Pencarian' : 'Rekomendasi di Palembang'}</h2>
            <span className="font-label-sm text-on-surface-variant">{filteredKos.length} properti tersedia</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
             {filteredKos.map(kos => <PropertyCard key={kos.id} data={kos} onDetailClick={handleDetailClick} />)}
             {filteredKos.length === 0 && (
                <div className="col-span-full py-16 flex flex-col items-center justify-center text-on-surface-variant bg-surface-container-low rounded-2xl border border-primary-container/15">
                  <span className="material-symbols-outlined text-5xl mb-3 opacity-40">search_off</span>
                  <p className="font-h3-id text-center">Tidak menemukan kos yang sesuai.</p>
                  <button onClick={() => setSearchQuery('')} className="mt-4 px-6 py-2 border border-outline-variant rounded-full text-sm font-bold text-primary hover:bg-surface-variant transition-colors">
                    Reset Pencarian
                  </button>
                </div>
             )}
          </div>
        </section>

        {isHomeActive && (
          <section className="mt-xl mb-gutter">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter h-auto md:h-[400px]">
              <div className="md:col-span-2 relative border-[1.5px] border-primary-container/15 rounded-2xl overflow-hidden bg-primary-container p-gutter flex flex-col justify-end text-white shadow-[0_2px_4px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.15)]">
                <img alt="Premium Kos" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1RVkl6XQA9yWZYOi7xqkhMAQOZMBWp8YVoBolGD4H5e4qOGjZl774Fb34BW3ZCjgOiCBTub8aoA_DEHbok_x-wt1u3TVETNZY3D4AEUqBbPJhg5o9Qm1JfxZGX1jpY6PxcyMX8DZjWYewE5LMLVjW-e2LMXWqlClYOfIjlSxCkw4x8FZj8dYcVUJCrW7EQ2989Xu0_Pri5wJrOX_tao7QRBmUa7-8KRh9ifUWl8laVspm9POF7wgFAHkOd2F5ubFjT36MgcT17Qhi" />
                <div className="relative z-10 space-y-sm">
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-sm inline-block">Koleksi Premium</span>
                  <h2 className="text-display-id font-display-id leading-tight text-white mb-2">Pengalaman Menginap<br/>Terbaik di Palembang</h2>
                  <p className="text-body-md opacity-90 max-w-md">Temukan hunian eksklusif dengan fasilitas sekelas apartemen hanya di KOSHub.</p>
                </div>
              </div>
              
              <div className="flex flex-col gap-gutter">
                <div className="flex-1 bg-surface-container-high border-[1.5px] border-primary-container/15 rounded-2xl p-lg flex flex-col items-center justify-center text-center space-y-sm shadow-[0_2px_4px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.15)]">
                  <span className="material-symbols-outlined text-4xl text-primary">verified_user</span>
                  <h4 className="font-bold text-primary">Jaminan Keamanan</h4>
                  <p className="text-body-sm text-on-surface-variant">Transaksi 100% aman dan terverifikasi.</p>
                </div>
                <div className="flex-1 bg-secondary-container border-[1.5px] border-primary-container/15 rounded-2xl p-lg flex flex-col items-center justify-center text-center space-y-sm shadow-[0_2px_4px_rgba(62,39,35,0.05),0_12px_20px_rgba(62,39,35,0.15)]">
                  <span className="material-symbols-outlined text-4xl text-on-secondary-container">support_agent</span>
                  <h4 className="font-bold text-on-secondary-container">Bantuan 24/7</h4>
                  <p className="text-body-sm text-on-secondary-fixed-variant">Tim kami siap membantu kendala Anda.</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>



      {/* BottomNavBar Shell - 4 Items (Beranda, Pesanan, Riwayat, Profil) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-safe px-2 bg-[#FDF8F5] dark:bg-stone-900 text-[#3E2723] dark:text-[#D7CCC8] border-t-[1.5px] border-primary-container/15 dark:border-stone-800 shadow-[0px_-4px_12px_rgba(62,39,35,0.05)]">
        <Link to="/home" className="flex flex-col items-center justify-center text-primary bg-[#F5E6DA] rounded-xl px-5 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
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
        <Link to="/profile" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-4 py-1.5 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined">person</span>
          <span className="font-inter text-[11px] font-medium tracking-wider mt-1">Profil</span>
        </Link>
      </nav>
    </div>
  )
}

export default Home
