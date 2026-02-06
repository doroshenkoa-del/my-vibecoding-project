import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../constants';

export const GalleryCorridor: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollPos, setScrollPos] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.clientWidth * 0.6; // Scroll 60% of width
      
      const newPos = direction === 'left' 
        ? container.scrollLeft - scrollAmount 
        : container.scrollLeft + scrollAmount;

      container.scrollTo({
        left: newPos,
        behavior: 'smooth'
      });
      setScrollPos(newPos);
    }
  };

  return (
    <section className="w-full bg-black py-24 relative group">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 mb-8 flex items-end justify-between">
        <h2 className="text-2xl font-serif text-zinc-500 tracking-widest">
           ГАЛЕРЕЯ-КОРИДОР
        </h2>
      </div>

      {/* Slider Container */}
      <div className="relative w-full h-[60vh] flex items-center">
        
        {/* Left Arrow */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-4 md:left-12 z-20 p-3 bg-black/50 backdrop-blur-sm border border-zinc-700 rounded-full text-zinc-300 hover:text-gold-400 hover:border-gold-500 transition-all duration-300 active:scale-95"
        >
          <ArrowLeft size={24} />
        </button>

        {/* Scroll Area */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-12 overflow-x-auto no-scrollbar px-[10vw] h-full items-center snap-x snap-mandatory"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <div 
              key={item.id}
              className="relative shrink-0 w-[70vw] md:w-[40vw] h-[80%] snap-center transition-transform duration-500 hover:scale-105 cursor-grab active:cursor-grabbing grayscale hover:grayscale-0"
            >
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                draggable={false}
              />
              <div className="absolute bottom-[-40px] left-0 text-sm tracking-widest text-zinc-500 font-serif">
                {String(idx + 1).padStart(2, '0')} — {item.title}
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button 
          onClick={() => scroll('right')}
          className="absolute right-4 md:right-12 z-20 p-3 bg-black/50 backdrop-blur-sm border border-zinc-700 rounded-full text-zinc-300 hover:text-gold-400 hover:border-gold-500 transition-all duration-300 active:scale-95"
        >
          <ArrowRight size={24} />
        </button>
      </div>
    </section>
  );
};