
import React from 'react';
import { User } from '../types.ts';

interface LayoutProps {
  user: User | null;
  onLogout: () => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout, children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="bg-white border-b border-slate-100 h-14 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#0ea5e9] rounded-md flex items-center justify-center text-white text-sm font-bold">
              M
            </div>
            <h1 className="text-lg font-bold tracking-tight text-slate-700">Mindful Journal</h1>
          </div>
          
          {user && (
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                <i className="fa-regular fa-user text-xs"></i>
                <span className="font-medium">{user.name}</span>
              </div>
              <button 
                onClick={onLogout}
                className="text-slate-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <i className="fa-solid fa-right-from-bracket"></i>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto py-8 px-4">
        {children}
      </main>

      <footer className="border-t border-slate-50 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-slate-300 text-[10px] tracking-widest uppercase">
          Mindful Journaling System
        </div>
      </footer>
    </div>
  );
};

export default Layout;
