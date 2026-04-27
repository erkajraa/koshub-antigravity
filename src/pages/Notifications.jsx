import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

export default function Notifications() {
  const navigate = useNavigate()
  const { userNotifications, setUserNotifications } = useUser()

  // Mark all as read when opening page
  React.useEffect(() => {
    if (userNotifications.some(n => n.unread)) {
      setUserNotifications(userNotifications.map(n => ({ ...n, unread: false })))
    }
  }, [])

  return (
    <div className="bg-[#FFFBF7] min-h-screen text-on-background font-inter pb-28">
      <header className="sticky top-0 z-40 bg-[#FFFBF7] border-b-[1.5px] border-[#3E2723]/10">
        <div className="flex items-center px-4 py-4 max-w-md mx-auto gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-surface-variant active:scale-95 transition-all">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h1 className="text-body-lg font-semibold text-primary">Notifikasi</h1>
        </div>
      </header>

      <main className="max-w-md mx-auto px-5 py-6">
        {userNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-on-surface-variant space-y-4">
            <span className="material-symbols-outlined text-6xl opacity-30">notifications_off</span>
            <p className="font-medium">Belum ada notifikasi</p>
          </div>
        ) : (
          <div className="space-y-3">
            {userNotifications.map(notif => (
              <div key={notif.id} className={`bg-surface-container-lowest border-[1.5px] border-[#3E2723]/10 rounded-2xl p-4 flex gap-4 ${notif.unread ? 'bg-[#F5E6DA]/30 border-primary/30' : ''}`}>
                <div className="w-10 h-10 bg-primary-container text-on-primary rounded-full flex items-center justify-center shrink-0 mt-1">
                  <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>sell</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-primary">{notif.title}</h4>
                    <span className="font-label-sm text-on-surface-variant text-[11px] whitespace-nowrap">{notif.time}</span>
                  </div>
                  <p className="text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
