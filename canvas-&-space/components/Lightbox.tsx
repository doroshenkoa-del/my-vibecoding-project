import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../constants';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  startIndex?: number;
}

export const Lightbox: React.FC<LightboxProps> = ({ isOpen, onClose, startIndex = 0 }) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  if (!isOpen) return null;

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const currentItem = GALLERY_ITEMS[currentIndex];

  return (
    <div className="fixed inset-0 z-[110] bg-black flex items-center justify-center animate-in fade-in duration-300">
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-20"
      >
        <X size={32} />
      </button>

      {/* Navigation */}
      <button 
        onClick={handlePrev}
        className="absolute left-4 md:left-8 text-white/50 hover:text-white hover:scale-110 transition-all z-20"
      >
        <ChevronLeft size={48} />
      </button>

      <button 
        onClick={handleNext}
        className="absolute right-4 md:right-8 text-white/50 hover:text-white hover:scale-110 transition-all z-20"
      >
        <ChevronRight size={48} />
      </button>

      {/* Image Container */}
      <div className="relative w-full h-full p-4 md:p-12 flex flex-col items-center justify-center">
        <img 
          src={currentItem.url} 
          alt={currentItem.title}
          className="max-h-[85vh] max-w-full object-contain shadow-2xl"
        />
        <div className="mt-4 text-center">
          <h3 className="text-2xl font-serif text-gold-400">{currentItem.title}</h3>
          <p className="text-zinc-500 text-sm mt-1">{currentIndex + 1} / {GALLERY_ITEMS.length}</p>
        </div>
      </div>
    </div>
  );
};