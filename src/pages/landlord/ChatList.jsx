import React from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import { LandlordNav } from './Dashboard'

function ChatList() {
  const { chats } = useUser()

  return (
    <div className="bg-slate-950 font-body-md text-white min-h-screen pb-32">
      <header className="bg-slate-900 border-b border-slate-800 flex justify-between items-center w-full px-5 h-16 sticky top-0 z-50">
        <h1 className="text-xl font-bold font-['Inter']">Kotak Masuk</h1>
        <button className="text-slate-400 hover:text-white transition-colors">
          <span className="material-symbols-outlined">search</span>
        </button>
      </header>

      <main className="px-margin pt-md">
        <div className="space-y-2">
          {chats.map((chat) => (
            <div key={chat.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex gap-4 items-center cursor-pointer hover:bg-slate-800 transition-colors">
              <div className="w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center text-blue-200 font-bold shrink-0">
                {chat.name.charAt(0)}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-1">
                  <h4 className={`text-sm truncate ${chat.unread > 0 ? 'font-bold text-slate-100' : 'text-slate-300'}`}>{chat.name}</h4>
                  <span className="text-[10px] text-slate-500">{chat.time}</span>
                </div>
                <p className={`text-xs truncate ${chat.unread > 0 ? 'font-medium text-slate-300' : 'text-slate-500'}`}>
                  {chat.lastMessage}
                </p>
              </div>
              {chat.unread > 0 && (
                <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                  {chat.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      <LandlordNav />
    </div>
  )
}

export default ChatList
