import React from 'react';
import { Phone } from 'lucide-react';

const Hotline: React.FC = () => {
  return (
    <a
      href="tel:19001000" 
      className="fixed bottom-8 right-8 z-[9999] flex items-center justify-center group"
      aria-label="Gọi hotline"
    >
      <div className="absolute -inset-2 rounded-full bg-teal-400 opacity-20 group-hover:opacity-40 animate-ping"></div>
      <div className="relative flex items-center bg-teal-900 hover:bg-teal-800 text-white rounded-full px-6 py-4 shadow-[0_8px_30px_rgb(0,0,0,0.3)] transition-all duration-300 hover:scale-105 border border-teal-700/50 backdrop-blur-sm">
        <Phone className="w-6 h-6 mr-0 md:mr-3 animate-[tada_2s_infinite]" />
        <div className="hidden md:flex flex-col items-start">
           <span className="text-[10px] uppercase tracking-wider text-teal-200 leading-none mb-1">Hotline 24/7</span>
           <span className="font-bold text-xl leading-none font-mono tracking-wide">1900 1000</span>
        </div>
      </div>
    </a>
  );
};

export default Hotline;