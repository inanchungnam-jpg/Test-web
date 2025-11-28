import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Trang chủ', href: '#home' },
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Chức năng', href: '#features' },
  { label: 'Tin tức', href: '#news' },
  { label: 'Hỏi đáp', href: '#faq' },
  { label: 'Liên hệ', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-teal-950/95 backdrop-blur-md shadow-lg py-3 border-white/10' 
          : 'bg-transparent py-6 border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Area */}
        <div className="flex items-center space-x-3 md:space-x-4 group cursor-pointer">
          <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 overflow-hidden border-2 border-teal-500/30">
             <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmK4XvGVvb4KGNVcTIC38lq_buHVIMcwOMYA&s" 
              alt="Logo Quảng Trị" 
              className="w-full h-full object-cover"
             />
          </div>
          <div className="flex flex-col text-white">
            <span className="text-[10px] md:text-xs font-medium leading-tight uppercase tracking-wider opacity-90 text-teal-100">VĂN PHÒNG UBND TỈNH QUẢNG TRỊ</span>
            <span className="font-bold uppercase tracking-wider text-xs md:text-sm mt-0.5 leading-tight">Trung tâm điều hành thông tin</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 lg:space-x-10">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs lg:text-sm font-semibold uppercase tracking-widest text-white/90 hover:text-white relative group py-2 transition-colors"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-teal-200 transition-colors focus:outline-none p-1"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden absolute w-full bg-teal-950/98 backdrop-blur-xl border-t border-teal-800/50 transition-all duration-500 ease-in-out overflow-hidden shadow-2xl ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-8 py-8 space-y-6 h-screen">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-white text-lg font-bold uppercase tracking-widest hover:text-teal-300 transition-colors border-b border-teal-900/50 pb-4 last:border-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;