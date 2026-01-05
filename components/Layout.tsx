
import React from 'react';
import { BUSINESS_NAME, LOGO } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  onLogout?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, title, onLogout }) => {
  return (
    <div className="min-h-screen bg-blue-700 flex flex-col items-center p-4">
      <header className="w-full max-w-4xl flex items-center justify-between border-2 border-white p-4 rounded-xl bg-blue-600 mb-6 shadow-2xl">
        <div className="flex items-center gap-3">
          {LOGO}
          <h1 className="text-black text-2xl font-black uppercase tracking-tight">{BUSINESS_NAME}</h1>
        </div>
        {onLogout && (
          <button 
            onClick={onLogout}
            className="bg-white text-black px-4 py-2 rounded-lg font-bold border-2 border-black hover:bg-gray-100 transition-all"
          >
            Logout
          </button>
        )}
      </header>

      <main className="w-full max-w-4xl bg-blue-600 border-2 border-white rounded-2xl p-6 shadow-2xl relative">
        {title && (
          <h2 className="text-black text-xl font-bold mb-6 border-b-2 border-white pb-2">
            {title}
          </h2>
        )}
        {children}
      </main>

      <footer className="mt-8 text-black text-sm font-medium border-t border-white pt-4 w-full max-w-4xl text-center">
        © 2024 {BUSINESS_NAME} - Powered by Rajamanickam
      </footer>
    </div>
  );
};
