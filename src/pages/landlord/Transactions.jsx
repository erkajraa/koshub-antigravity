import React from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import { LandlordNav } from './Dashboard'

function Transactions() {
  const { transactions, setTransactions, transactionHistory, setTransactionHistory } = useUser()

  const handleAction = (id, actionType) => {
    const trx = transactions.find(t => t.id === id)
    if (window.confirm(`Apakah Anda yakin ingin ${actionType.toLowerCase()} pesanan ini?`)) {
      if (actionType === 'Terima' && trx) {
        // Add to history with an end date simulation
        const endDate = new Date()
        endDate.setMonth(endDate.getMonth() + 1) // adding 1 month for demo
        
        setTransactionHistory([{ 
          ...trx, 
          status: 'Sewa Aktif', 
          endDate: endDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) 
        }, ...transactionHistory])
      }
      
      setTransactions(transactions.filter(t => t.id !== id))
      alert(`Pesanan berhasil di${actionType.toLowerCase()}`)
    }
  }

  return (
    <div className="bg-slate-950 font-body-md text-white min-h-screen pb-32">
      <header className="bg-slate-900 border-b border-slate-800 flex justify-between items-center w-full px-5 h-16 sticky top-0 z-50">
        <h1 className="text-xl font-bold font-['Inter']">Transaksi</h1>
        <button className="text-slate-400 hover:text-white transition-colors">
          <span className="material-symbols-outlined">filter_list</span>
        </button>
      </header>

      <main className="px-margin pt-md space-y-4">
        {transactions.map((trx) => (
          <div key={trx.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 overflow-hidden">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500">Penyewa</span>
                <h4 className="font-bold text-slate-200">{trx.name}</h4>
              </div>
              <span className="px-2 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-bold rounded-md">
                {trx.status}
              </span>
            </div>
            
            <div className="mb-4">
              <span className="text-[10px] uppercase font-bold text-slate-500">Properti</span>
              <p className="text-sm text-slate-300">{trx.property}</p>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-800">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500">Total</span>
                <p className="font-bold text-emerald-400">Rp {trx.amount}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleAction(trx.id, 'Tolak')} className="px-4 py-1.5 border border-slate-700 text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-800 active:scale-95 transition-all">
                  Tolak
                </button>
                <button onClick={() => handleAction(trx.id, 'Terima')} className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-500 active:scale-95 transition-all">
                  Terima
                </button>
              </div>
            </div>
          </div>
        ))}

        {transactions.length === 0 && (
          <div className="text-center py-12 text-slate-500 bg-slate-900 rounded-xl border border-slate-800 border-dashed">
            <span className="material-symbols-outlined text-4xl mb-2 opacity-50">receipt_long</span>
            <p className="text-sm">Belum ada transaksi tertunda</p>
          </div>
        )}

        {/* History Section */}
        <div className="pt-6">
          <h2 className="text-lg font-bold font-['Inter'] mb-4 text-slate-300">Riwayat Transaksi</h2>
          
          <div className="space-y-4">
            {transactionHistory.map((history, idx) => (
              <div key={`hist-${idx}`} className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-4 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-3 opacity-10">
                  <span className="material-symbols-outlined text-6xl">verified</span>
                </div>
                
                <div className="flex justify-between items-start mb-3 relative z-10">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500">Penyewa</span>
                    <h4 className="font-bold text-slate-300">{history.name}</h4>
                  </div>
                  <span className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold rounded-md">
                    {history.status}
                  </span>
                </div>
                
                <div className="mb-3 relative z-10">
                  <span className="text-[10px] uppercase font-bold text-slate-500">Properti</span>
                  <p className="text-sm text-slate-400">{history.property}</p>
                </div>

                <div className="pt-3 border-t border-slate-800/50 relative z-10">
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">event_busy</span>
                    Batas Sewa: <span className="font-bold text-slate-300">{history.endDate}</span>
                  </p>
                </div>
              </div>
            ))}

            {transactionHistory.length === 0 && (
              <div className="text-center py-8 text-slate-500">
                <p className="text-sm">Belum ada riwayat transaksi</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <LandlordNav />
    </div>
  )
}

export default Transactions
