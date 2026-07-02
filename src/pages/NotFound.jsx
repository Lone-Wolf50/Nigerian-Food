import React from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import Button from '../components/Shared/Button';

export default function NotFound() {
  usePageTitle('Page Not Found');

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-6 py-12 text-center max-w-md mx-auto w-full z-10">
      
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-8 md:p-10 w-full flex flex-col items-center gap-6 shadow-2xl relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute w-[200px] h-[200px] rounded-full bg-brand-red/5 blur-[40px] pointer-events-none"></div>

        {/* Warning Icon */}
        <div className="w-16 h-16 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red relative animate-[pulse_2s_infinite]">
          <FaExclamationTriangle size={24} />
        </div>

        {/* 404 Headings */}
        <div className="flex flex-col gap-2 relative">
          <span className="font-serif text-6xl md:text-7xl font-extrabold text-brand-red tracking-wider">
            404
          </span>
          <h1 className="font-serif text-xl md:text-2xl font-bold text-white uppercase tracking-wide">
            Page Not Found
          </h1>
          <p className="text-brand-textMuted text-sm leading-relaxed mt-2 max-w-[280px]">
            The route you have traversed does not exist or may have been repositioned.
          </p>
        </div>

        {/* CTA */}
        <Button to="/" variant="primary" className="w-full mt-2 relative">
          Back to Home
        </Button>

      </div>

    </div>
  );
}
