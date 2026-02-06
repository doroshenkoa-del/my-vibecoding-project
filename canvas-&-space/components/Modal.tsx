import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => setShow(false), 300);
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!show && !isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Content Container */}
      <div 
        className={`
          relative bg-zinc-900 border border-zinc-800 w-full max-w-2xl mx-4 shadow-2xl 
          transform transition-all duration-500 ease-out flex flex-col max-h-[90vh]
          ${isOpen ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'}
        `}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors z-10"
        >
          <X size={24} />
        </button>

        {/* Header (Fixed) */}
        <div className="p-8 md:p-12 pb-0 md:pb-0 shrink-0">
          <h2 className="text-3xl font-serif text-gold-400 mb-6 tracking-wide border-b border-zinc-800 pb-4">
            {title}
          </h2>
        </div>
        
        {/* Scrollable Body */}
        <div className="p-8 md:p-12 pt-0 md:pt-4 text-zinc-300 font-sans leading-relaxed text-lg overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};