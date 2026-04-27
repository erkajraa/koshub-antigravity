import React from 'react';

export default function Home() {
  return (
    <div className="font-body-md text-on-background pb-32 bg-gradient-home min-h-screen">
      <header className="bg-[#FFFDF5] dark:bg-stone-900 border-b-[1.5px] border-[#3E2723]/10 dark:border-stone-800 shadow-[0px_2px_4px_rgba(62,39,35,0.05),0px_12px_24px_rgba(62,39,35,0.1)] docked full-width top-0 z-50 flex justify-between items-center w-full px-5 h-16 sticky">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border-2 border-primary/10 overflow-hidden active:scale-95 duration-200 transition-colors shrink-0">
              <img alt="Foto profil pengguna" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfo2jxVSgxhyiY05-dhzZJbfg17_xc6CqIZknb_5xow-Q9eSHMTxuC4VYP5uNT5kARXmwuimFjUe2w7Zr1_9Rflph1R-furpF1IxrLEYLlH09maaV84Gaxk8WLm5IhtoQh0DWAN_I2PEJ89oxAd8Si4bKczBlBsKsQlUNudELNlfYN4pPE4SO6wjb13QIzkzfBfv9-r8rmai93oSz_8aOzhwh3uiMjT7HdTBI2-7x8T_EBGAh_4wGstZQV_4oc-kkGWi3yc7v3vMPl"/>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-outline font-bold leading-none">Halo,</span>
              <span className="text-sm font-semibold text-primary-container leading-tight">Erika Juaria</span>
            </div>
          </div>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F5E6DA] dark:hover:bg-stone-800 transition-colors active:scale-95 duration-200">
          <span className="material-symbols-outlined text-[#3E2723] dark:text-[#D7CCC8]">notifications</span>
        </button>
      </header>

      <main className="px-margin pt-xl space-y-xl">
        <section className="space-y-md">
          <h1 className="font-display-id text-display-id text-primary-container leading-tight tracking-tight">
            Temukan Hunian Impianmu di <span className="text-secondary">Sumatera Selatan</span>
          </h1>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline">search</span>
            </div>
            <input className="w-full h-14 pl-12 pr-4 bg-[#F5E6DA] border-[1.5px] border-primary/10 rounded-xl focus:border-primary-container focus:ring-0 text-body-md placeholder-outline/70 sharp-deep-shadow transition-all" placeholder="Cari area, nama kos, atau kampus..." type="text"/>
          </div>
        </section>

        <section>
          <div className="flex gap-sm overflow-x-auto pb-2 scrollbar-hide">
            <button className="flex items-center gap-2 px-md py-sm bg-primary-container text-white rounded-full border border-primary text-label-md whitespace-nowrap active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[18px]">tune</span>
              Semua Filter
            </button>
            <button className="flex items-center gap-2 px-md py-sm bg-surface-container-highest border border-primary/10 text-primary-container rounded-full text-label-md whitespace-nowrap hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined text-[18px]">apartment</span>
              Kos Putri
            </button>
            <button className="flex items-center gap-2 px-md py-sm bg-surface-container-highest border border-primary/10 text-primary-container rounded-full text-label-md whitespace-nowrap hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined text-[18px]">king_bed</span>
              AC
            </button>
            <button className="flex items-center gap-2 px-md py-sm bg-surface-container-highest border border-primary/10 text-primary-container rounded-full text-label-md whitespace-nowrap hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined text-[18px]">wifi</span>
              WiFi 24 Jam
            </button>
          </div>
        </section>

        <section className="space-y-lg">
          <div className="flex justify-between items-end">
            <h2 className="font-h2-id text-h2-id text-primary">Rekomendasi di Palembang</h2>
            <button className="text-label-md text-secondary hover:underline">Lihat Semua</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {/* Card 1 */}
            <div className="bg-surface-container-lowest rounded-2xl border-[1.5px] border-[#3E2723]/15 sharp-deep-shadow overflow-hidden group">
              <div className="relative h-56 m-xs rounded-xl overflow-hidden">
                <img alt="Kos Exclusive Ilir Barat" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMqEqvBggZ5yQP5xvJHB6Xwy2cZubxwrdWywdTvyxqkTZa7jNZ7aEnFA7VWxlbrJru1oEtYC5OyvtSaiVgnJksiUbYzKby6aYm3v25SZU8MuGzpD92QkiH57H2BtXSdyuRr9l1GofNEjRHWbon6bn1nIF5AejTErrExqylh0QcIlBq8fpqwdYTZtvZANrlqhVkz3wWkIODlPOuIjKFvsV0-M-hGmj5RXLm0mwCUvz098--nickJTHyKuTemAC-NKSwJKqnBKhzCd4r"/>
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] border border-[#2E7D32]/20 rounded-full text-label-sm font-bold">Tersedia</span>
                </div>
                <button className="absolute top-3 right-3 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-primary active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="p-lg pt-2 space-y-md">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-h3-id text-h3-id text-primary">Kos Exclusive Kinari</h3>
                    <div className="flex items-center gap-1 text-on-surface-variant text-body-sm mt-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      Ilir Barat I, Palembang
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-secondary-container/30 px-2 py-1 rounded-lg">
                    <span className="material-symbols-outlined text-secondary fill-current text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    <span className="text-label-sm text-secondary">4.8</span>
                  </div>
                </div>
                <div className="flex gap-md py-sm">
                  <div className="w-10 h-10 rounded-full bg-[#F5E6DA] flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-xl">ac_unit</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F5E6DA] flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-xl">wifi</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F5E6DA] flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-xl">shower</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-sm border-t border-[#3E2723]/10">
                  <div className="flex flex-col">
                    <span className="text-label-sm text-on-surface-variant">Mulai dari</span>
                    <span className="text-h3-id text-primary">Rp 1.500.000<span className="text-body-sm font-normal">/bln</span></span>
                  </div>
                  <button className="px-lg py-sm bg-primary text-white rounded-xl text-label-md hover:bg-primary-container transition-colors active:scale-95 duration-200">
                    Detail
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-container-lowest rounded-2xl border-[1.5px] border-[#3E2723]/15 sharp-deep-shadow overflow-hidden group">
              <div className="relative h-56 m-xs rounded-xl overflow-hidden">
                <img alt="Kos Modern Bukit Besar" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv5h4tQC1QIHBoeo1G30Rqcj3MeRhZyQpyACcgMHdTYC9DbGWGWhtDK3WOek0qh7fXvQDfxY2LLH2shwT0AsLxpjh_qtfNwgx_fVFMGImBc_L-HEg3VjkRUDaCTOBY8sQL2WoiPndU126f7F_bPYWkWvxk_8X2AUwhCDQ9ISN8cpBgh2-0xrJlFTH40YlQfDJXcPUQ9SHNqTAJM6gyJgSTVnCYDWDbf4n--UAGJKLqlZlHV_ZipXPQQrKSBOSFtERmaDXjK6icSsrq"/>
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-3 py-1 bg-[#FFF3E0] text-[#E65100] border border-[#E65100]/20 rounded-full text-label-sm font-bold">Sisa 1 Kamar</span>
                </div>
                <button className="absolute top-3 right-3 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-primary active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="p-lg pt-2 space-y-md">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-h3-id text-h3-id text-primary">Pondok Hijau UNSRI</h3>
                    <div className="flex items-center gap-1 text-on-surface-variant text-body-sm mt-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      Bukit Besar, Palembang
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-secondary-container/30 px-2 py-1 rounded-lg">
                    <span className="material-symbols-outlined text-secondary fill-current text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    <span className="text-label-sm text-secondary">4.6</span>
                  </div>
                </div>
                <div className="flex gap-md py-sm">
                  <div className="w-10 h-10 rounded-full bg-[#F5E6DA] flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-xl">garage</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F5E6DA] flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-xl">wifi</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F5E6DA] flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-xl">laundry</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-sm border-t border-[#3E2723]/10">
                  <div className="flex flex-col">
                    <span className="text-label-sm text-on-surface-variant">Mulai dari</span>
                    <span className="text-h3-id text-primary">Rp 850.000<span className="text-body-sm font-normal">/bln</span></span>
                  </div>
                  <button className="px-lg py-sm bg-primary text-white rounded-xl text-label-md hover:bg-primary-container transition-colors active:scale-95 duration-200">
                    Detail
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary-container rounded-2xl p-lg text-white space-y-md sharp-deep-shadow relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-h3-id text-h3-id">Pemilik Properti?</h3>
            <p className="text-body-sm opacity-80 max-w-[70%]">Pasangkan hunian Anda sekarang dan temukan penyewa yang tepat dengan mudah.</p>
            <button className="mt-md px-lg py-sm bg-[#F5E6DA] text-primary-container rounded-xl text-label-md font-bold active:scale-95 transition-transform">Daftar Sekarang</button>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-10">
            <span className="material-symbols-outlined text-[160px]">home_work</span>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 w-full z-50 bg-[#FFFDF5] dark:bg-stone-900 border-t-[1.5px] border-[#3E2723]/10 rounded-t-2xl shadow-[0px_-4px_16px_rgba(62,39,35,0.08)] flex justify-around items-center h-20 px-2 pb-safe">
        <a className="flex flex-col items-center justify-center text-[#3E2723] dark:text-stone-50 bg-[#F5E6DA] dark:bg-stone-800 rounded-xl px-4 py-1 active:scale-90 duration-150 group" href="#">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>home_app_logo</span>
          <span className="font-inter text-[11px] font-medium">Beranda</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#3E2723]/50 dark:text-stone-500 hover:opacity-80 transition-opacity active:scale-90 duration-150" href="#">
          <span className="material-symbols-outlined">search</span>
          <span className="font-inter text-[11px] font-medium">Cari</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#3E2723]/50 dark:text-stone-500 hover:opacity-80 transition-opacity active:scale-90 duration-150" href="#">
          <span className="material-symbols-outlined">favorite</span>
          <span className="font-inter text-[11px] font-medium">Favorit</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#3E2723]/50 dark:text-stone-500 hover:opacity-80 transition-opacity active:scale-90 duration-150" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="font-inter text-[11px] font-medium">Profil</span>
        </a>
      </nav>
    </div>
  );
}
