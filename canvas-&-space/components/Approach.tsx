import React from 'react';
import { Brain, Search, Palette, LucideIcon } from 'lucide-react';
import { APPROACH_DATA } from '../constants';
import { ModalType } from '../types';

interface ApproachProps {
  onCardClick: (key: ModalType) => void;
}

const ICONS: Record<string, LucideIcon> = {
  philosophy: Brain,
  curation: Search,
  bespoke: Palette,
};

export const Approach: React.FC<ApproachProps> = ({ onCardClick }) => {
  return (
    <section className="w-full bg-zinc-900 py-24 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-serif text-gold-400 mb-16 tracking-wider border-l-4 border-gold-500 pl-6">
          НАШ ПОДХОД
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {APPROACH_DATA.map((item) => {
            const Icon = ICONS[item.iconName];
            return (
              <div 
                key={item.key}
                onClick={() => onCardClick(item.key)}
                className="group p-8 cursor-pointer border border-transparent hover:border-zinc-800 bg-transparent hover:bg-zinc-950/50 transition-all duration-500 rounded-sm"
              >
                <div className="mb-6 inline-flex p-4 rounded-full bg-zinc-800 group-hover:bg-zinc-800 shadow-none group-hover:shadow-[0_0_20px_rgba(197,160,40,0.3)] transition-all duration-500">
                  <Icon 
                    size={32} 
                    className="text-zinc-400 group-hover:text-gold-400 transition-colors duration-500" 
                  />
                </div>
                
                <h3 className="text-xl font-serif text-zinc-200 mb-4 tracking-widest uppercase group-hover:text-gold-200 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors">
                  {item.shortDesc}
                </p>

                <div className="mt-6 h-[1px] w-12 bg-zinc-800 mx-auto group-hover:w-24 group-hover:bg-gold-600 transition-all duration-500"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};