import React from 'react';
import { NAV_ITEMS } from '../constants';
import { ModalType } from '../types';

interface HeaderProps {
  onNavClick: (key: ModalType) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavClick }) => {
  return (
    <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="font-serif text-2xl tracking-widest text-zinc-100 cursor-pointer select-none">
          CANVAS <span className="text-gold-500">&</span> SPACE
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-12">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => onNavClick(item.modalKey)}
              className="group relative text-zinc-400 hover:text-white transition-colors duration-300 py-2"
            >
              <span className="inline-block transform transition-transform duration-300 group-hover:scale-110 origin-center text-sm uppercase tracking-widest font-sans font-light">
                {item.label}
              </span>
              {/* Underline effect */}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-500 transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100"></span>
            </button>
          ))}
        </nav>
        
        {/* Mobile menu placeholder */}
        <div className="md:hidden text-zinc-400">
           Меню
        </div>
      </div>
    </header>
  );
};