import React from 'react';
import { ModalType } from '../types';

interface FooterProps {
  onBrandClick: (key: ModalType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onBrandClick }) => {
  return (
    <footer className="w-full bg-zinc-950 pt-12 pb-8 border-t border-zinc-900 relative overflow-hidden">
      
      {/* Decorative Blueprint Background (Static) */}
      <div className="absolute bottom-0 w-full h-64 opacity-5 pointer-events-none select-none">
         <img 
            src="https://picsum.photos/seed/blueprint_wide/1600/400" 
            alt="Blueprint" 
            className="w-full h-full object-cover grayscale invert"
         />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-2">
            <h3 className="text-2xl font-serif text-zinc-200 mb-6">CANVAS & SPACE</h3>
            <p className="text-zinc-500 text-sm max-w-sm leading-relaxed">
              Студия, посвященная искусству пустоты. Мы наполняем пространства смыслом, текстурой и тишиной.
            </p>
          </div>

          <div>
             <h4 className="text-gold-600 text-xs tracking-widest uppercase mb-4">Контакты</h4>
             <ul className="text-zinc-400 text-sm space-y-2">
               <li>Inquiry@canvasandspace.com</li>
               <li>+7 (999) 000-0000</li>
               <li>ул. Арт-Квартал, 12, Москва</li>
             </ul>
          </div>

          <div>
            <h4 className="text-gold-600 text-xs tracking-widest uppercase mb-4">Соцсети</h4>
            <div className="flex space-x-4 text-zinc-400">
               <span>IG</span>
               <span>TG</span>
               <span>PIN</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar / Brand Trigger */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between">
           <div className="text-zinc-700 text-xs mb-4 md:mb-0">
             &copy; 2024 Canvas & Space. Все права защищены.
           </div>

           {/* Brand Pop-up Trigger */}
           <button 
             onClick={() => onBrandClick('brand')}
             className="group flex items-center space-x-2 text-zinc-500 hover:text-white transition-colors cursor-pointer"
           >
             <span className="text-xs tracking-widest uppercase font-bold group-hover:text-gold-400 transition-colors">
               PROSTO / БРУС СИБИРИ
             </span>
             <div className="w-2 h-2 bg-gold-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
           </button>
        </div>
      </div>

      {/* Decorative Color Palette (Static) */}
      <div className="absolute bottom-0 right-0 hidden lg:flex">
         <div className="w-16 h-4 bg-[#D4AF37]"></div>
         <div className="w-16 h-4 bg-[#2A2A2A]"></div>
         <div className="w-16 h-4 bg-[#F5F5F0]"></div>
      </div>
    </footer>
  );
};