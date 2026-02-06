import React, { useEffect, useState } from 'react';
import { MAIN_PAINTING_URL, STUDIO_THUMB_1, STUDIO_THUMB_2 } from '../constants';
import { ModalType } from '../types';

interface HeroProps {
  onMainImageClick: () => void;
  onProcessClick: (key: ModalType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onMainImageClick, onProcessClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 py-12 md:py-20 overflow-hidden min-h-[80vh] flex flex-col justify-center">
      
      {/* Title Block - Fades in up */}
      <div className={`mb-12 transition-all duration-1000 ease-out delay-100 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <h1 className="text-5xl md:text-7xl font-serif text-gold-400 mb-4 tracking-tight">
          CANVAS <span className="text-zinc-100">&</span> SPACE
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-gold-600 to-transparent mb-6"></div>
        <p className="text-zinc-400 max-w-lg font-light leading-relaxed">
          Преображение пространства с помощью широкоформатной абстрактной живописи. Курируется для современных коллекционеров и одухотворенных интерьеров.
        </p>
      </div>

      {/* Visual Composition - Slides in from Right */}
      <div className={`relative grid grid-cols-1 lg:grid-cols-12 gap-6 transition-all duration-1000 ease-out delay-300 transform ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
        
        {/* Main Image (Art Focus) */}
        <div className="lg:col-span-9 relative group cursor-pointer" onClick={onMainImageClick}>
          <div className="overflow-hidden bg-zinc-800 shadow-2xl border border-zinc-800/50">
             {/* Background: Blurred Studio/Canvas Texture instead of Room */}
             <div className="relative aspect-[16/9]">
                <img 
                  src="https://picsum.photos/seed/studio_blur_dark/1600/900" 
                  alt="Студия / Фон" 
                  className="w-full h-full object-cover opacity-50 blur-sm transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* The "Painting" prominently displayed */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[60%] shadow-[0_10px_50px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-105 z-10">
                   <img src={MAIN_PAINTING_URL} alt="Главная Картина" className="w-full h-auto border-2 border-zinc-600/30" />
                </div>
                
                {/* Overlay Text */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute bottom-6 left-6 text-xs tracking-[0.2em] text-zinc-300 uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                    Нажмите для просмотра галереи
                </div>
             </div>
          </div>
        </div>

        {/* Side Stack (Tools / Process) */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-6 h-full justify-center">
          {[STUDIO_THUMB_1, STUDIO_THUMB_2].map((src, idx) => (
             <div 
               key={idx}
               onClick={() => onProcessClick('process')}
               className="relative group cursor-pointer w-full aspect-square overflow-hidden border border-zinc-800 bg-zinc-900"
             >
                <img 
                  src={src} 
                  alt={idx === 0 ? "Палитра и Краски" : "Мольберт и Кисти"} 
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:contrast-110" 
                />
                <div className="absolute inset-0 bg-gold-900/0 group-hover:bg-gold-900/20 transition-all duration-300 flex items-center justify-center">
                   <span className="text-white text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-center px-2 shadow-black drop-shadow-md">
                      {idx === 0 ? "Палитра" : "Инструменты"}
                   </span>
                </div>
             </div>
          ))}
        </div>

      </div>
    </section>
  );
};