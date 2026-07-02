import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-bg font-sans selection:bg-brand-red selection:text-white">
      {/* Decorative floating blurred accents in background */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full bg-brand-red/5 blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[45%] h-[55%] rounded-full bg-brand-red/3 blur-[120px] pointer-events-none z-0"></div>

      <Navbar />
      
      <main className="flex-grow flex flex-col w-full relative z-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
