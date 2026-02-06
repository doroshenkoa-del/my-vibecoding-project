import React, { useState } from 'react';

export const Specs: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="w-full bg-zinc-950 py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/* Left: Title & Info */}
        <div className="lg:col-span-3 mb-8">
           <h2 className="text-3xl font-serif text-gold-400 mb-2">ХАРАКТЕРИСТИКИ & ДЕТАЛИ</h2>
           <p className="text-zinc-600 text-sm uppercase tracking-wider">Технический разбор / Материалы</p>
        </div>

        {/* Center: Technical Drawing */}
        <div className="lg:col-span-2 relative">
          <div 
            className="relative border border-zinc-800 bg-zinc-900/50 p-8 overflow-hidden group cursor-crosshair"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Dimensions Lines (Simulated with simple borders for prototype) */}
            <div className={`absolute top-4 left-4 right-4 h-px bg-zinc-700 transition-colors duration-500 ${isHovered ? 'bg-gold-500/50 shadow-[0_0_10px_rgba(197,160,40,0.5)]' : ''}`}></div>
            <div className={`absolute top-4 bottom-4 left-4 w-px bg-zinc-700 transition-colors duration-500 ${isHovered ? 'bg-gold-500/50 shadow-[0_0_10px_rgba(197,160,40,0.5)]' : ''}`}></div>
            
            {/* The Drawing Image */}
            <img 
              src="https://picsum.photos/seed/techdraw/800/500" 
              alt="Технический Чертеж" 
              className={`w-full h-auto mix-blend-screen opacity-70 transition-all duration-700 ${isHovered ? 'opacity-100 contrast-125' : ''} invert`} 
              style={{ filter: 'invert(1) grayscale(1)' }} // Inverting to make it look like a blueprint on dark mode
            />

            {/* Simulated Highlight Zones */}
            <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 border border-dashed border-zinc-600 rounded-full transition-all duration-700 ${isHovered ? 'border-gold-400 scale-110 opacity-100' : 'scale-90 opacity-0'}`}></div>

            <div className="absolute bottom-2 right-4 text-[10px] text-zinc-500 font-mono">
              РИС 1.2 — МАСШТАБ 1:100
            </div>
          </div>
        </div>

        {/* Right: Palette Swatches (Decorative) */}
        <div className="lg:col-span-1 flex flex-col justify-center space-y-6">
          <h4 className="text-zinc-500 text-xs tracking-[0.2em] uppercase mb-4">Палитра материалов</h4>
          
          <div className="flex items-center space-x-4">
             <div className="w-12 h-12 bg-[#D4AF37] shadow-lg rounded-sm"></div>
             <div className="text-xs text-zinc-400 font-mono">
                ЗОЛОТО ШАМПАНЬ<br/>
                <span className="text-zinc-600">#D4AF37</span>
             </div>
          </div>

          <div className="flex items-center space-x-4">
             <div className="w-12 h-12 bg-[#2a2a2a] shadow-lg rounded-sm border border-zinc-700"></div>
             <div className="text-xs text-zinc-400 font-mono">
                ГЛУБОКИЙ УГОЛЬ<br/>
                <span className="text-zinc-600">#2A2A2A</span>
             </div>
          </div>

          <div className="flex items-center space-x-4">
             <div className="w-12 h-12 bg-[#F5F5F0] shadow-lg rounded-sm"></div>
             <div className="text-xs text-zinc-400 font-mono">
                МЯГКИЙ ЛЕН<br/>
                <span className="text-zinc-600">#F5F5F0</span>
             </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-zinc-800">
            <p className="text-zinc-500 font-serif italic text-sm">
              "Текстуры, поглощающие свет и отражающие наследие."
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};