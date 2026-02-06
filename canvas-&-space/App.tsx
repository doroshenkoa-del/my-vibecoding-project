import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Approach } from './components/Approach';
import { GalleryCorridor } from './components/GalleryCorridor';
import { Specs } from './components/Specs';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';
import { Lightbox } from './components/Lightbox';
import { ModalType } from './types';
import { APPROACH_DATA, NAV_ITEMS } from './constants';

const App: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const closeModals = () => setActiveModal(null);

  // Helper to render modal content based on key
  const renderModalContent = () => {
    if (!activeModal) return null;

    // Check Approach Data
    const approachItem = APPROACH_DATA.find(i => i.key === activeModal);
    if (approachItem) {
      return (
        <div>
          <p className="mb-6 italic text-gold-500/80 font-serif text-xl">"{approachItem.shortDesc}"</p>
          <p>{approachItem.fullDesc}</p>
        </div>
      );
    }

    // Check Nav Items / Other fixed modals
    switch (activeModal) {
      case 'collections':
        return (
          <div className="space-y-12">
            {[
              {
                title: "Коллекция «Альпийский Свет»",
                author: "Инна Зодченко",
                desc: "Вдохновившись красотой видов Альп, художница воплотила свет и тень на масштабных полотнах.",
                img: "https://picsum.photos/seed/alps_mountains/800/500"
              },
              {
                title: "Коллекция «Степной Ветер»",
                author: "Марк Смирнов",
                desc: "Бескрайние горизонты и текстуры сухой травы. Ощущение свободы и простора в каждом штрихе.",
                img: "https://picsum.photos/seed/steppe_field/800/500"
              },
              {
                title: "Коллекция «Лесная Чаща»",
                author: "Елена Белова",
                desc: "Глубокие зеленые и коричневые тона, передающие таинственность древнего леса и игру солнечных лучей.",
                img: "https://picsum.photos/seed/deep_forest_green/800/500"
              },
              {
                title: "Коллекция «Морская Гладь»",
                author: "Дмитрий Орлов",
                desc: "Минималистичные морские пейзажи для пространств, требующих покоя и медитативного созерцания.",
                img: "https://picsum.photos/seed/calm_sea/800/500"
              }
            ].map((col, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-6 border-b border-zinc-800 pb-8 last:border-0 last:pb-0">
                 <img src={col.img} className="w-full md:w-1/2 h-48 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-500" alt={col.title} />
                 <div className="flex flex-col justify-center">
                    <h3 className="text-xl text-gold-400 font-serif mb-2">{col.title}</h3>
                    <p className="text-sm text-zinc-500 uppercase tracking-widest mb-4">{col.author}</p>
                    <p className="text-zinc-300 text-sm leading-relaxed">{col.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        );

      case 'artists':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: "Инна Зодченко",
                role: "Пейзажная Живопись",
                bio: "Мастер света и тени, Инна создает полотна, которые дышат горным воздухом. Её работы находятся в частных коллекциях Европы.",
                img: "https://picsum.photos/seed/artist_inna_face/300/300"
              },
              {
                name: "Марк Смирнов",
                role: "Природный Абстракционизм",
                bio: "Марк исследует текстуры земли и камня. Его искусство — это тактильное путешествие по диким местам.",
                img: "https://picsum.photos/seed/artist_mark_face/300/300"
              },
              {
                name: "Елена Белова",
                role: "Ботаническая Скульптура",
                bio: "Елена работает с природными формами, создавая объекты, напоминающие застывшие растения и корни.",
                img: "https://picsum.photos/seed/artist_elena_face/300/300"
              },
               {
                name: "Алексей Волков",
                role: "Digital Landscape",
                bio: "Пионер цифрового пейзажа, создающий масштабные проекции нетронутой природы для футуристических интерьеров.",
                img: "https://picsum.photos/seed/artist_alex_face/300/300"
              }
            ].map((artist, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                 <img src={artist.img} className="w-20 h-20 rounded-full object-cover border border-zinc-700" alt={artist.name} />
                 <div>
                    <h4 className="text-white font-bold">{artist.name}</h4>
                    <p className="text-gold-500 text-xs uppercase mb-2">{artist.role}</p>
                    <p className="text-zinc-400 text-xs leading-relaxed">{artist.bio}</p>
                 </div>
              </div>
            ))}
          </div>
        );

      case 'process':
        return (
          <div className="space-y-8">
             <div className="relative aspect-video w-full overflow-hidden rounded-sm">
                <img src="https://picsum.photos/seed/art_studio_light/800/450" className="w-full h-full object-cover opacity-80" alt="Студия" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                   <p className="text-white font-serif text-lg">"Природа — лучший художник"</p>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-zinc-800 p-4 rounded-sm">
                   <div className="text-gold-500 text-4xl font-serif mb-2">01</div>
                   <h4 className="text-white font-bold mb-2">Пленэр</h4>
                   <p className="text-zinc-400 text-xs">Работа на открытом воздухе. Поиск света и естественной композиции.</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-sm">
                   <div className="text-gold-500 text-4xl font-serif mb-2">02</div>
                   <h4 className="text-white font-bold mb-2">Холст & Масло</h4>
                   <p className="text-zinc-400 text-xs">Перенос впечатлений в студии. Наслоение красок для глубины неба и земли.</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-sm">
                   <div className="text-gold-500 text-4xl font-serif mb-2">03</div>
                   <h4 className="text-white font-bold mb-2">Детализация</h4>
                   <p className="text-zinc-400 text-xs">Проработка листвы, бликов на воде и финальное покрытие лаком.</p>
                </div>
             </div>

             <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                <img src="https://picsum.photos/seed/palette_nature/300/200" className="h-32 w-auto rounded-sm flex-shrink-0 grayscale hover:grayscale-0 transition-all" alt="Detail 1" />
                <img src="https://picsum.photos/seed/brush_stroke_green/300/200" className="h-32 w-auto rounded-sm flex-shrink-0 grayscale hover:grayscale-0 transition-all" alt="Detail 2" />
                <img src="https://picsum.photos/seed/canvas_texture/300/200" className="h-32 w-auto rounded-sm flex-shrink-0 grayscale hover:grayscale-0 transition-all" alt="Detail 3" />
             </div>
          </div>
        );

      case 'inquiry':
        return (
            <form className="space-y-4">
                <p className="mb-4 text-sm text-zinc-400">Заинтересованы в приобретении? Оставьте свои контакты ниже.</p>
                <input type="email" placeholder="Email адрес" className="w-full bg-zinc-800 border border-zinc-700 p-3 text-white focus:outline-none focus:border-gold-500 transition-colors placeholder:text-zinc-600" />
                <textarea placeholder="Ваше сообщение" rows={4} className="w-full bg-zinc-800 border border-zinc-700 p-3 text-white focus:outline-none focus:border-gold-500 transition-colors placeholder:text-zinc-600"></textarea>
                <button type="button" className="bg-gold-600 text-black font-bold py-3 px-8 hover:bg-gold-500 transition-colors w-full uppercase tracking-widest text-xs">Отправить запрос</button>
            </form>
        );

      case 'brand':
        return (
          <div className="space-y-6">
             <h3 className="text-2xl text-white font-serif">PROSTO / БРУС СИБИРИ</h3>
             <div className="w-16 h-1 bg-gold-600"></div>
             <p className="text-lg text-zinc-300">Мы — премиальное архитектурное бюро, специализирующееся на строительстве из сибирского кедра и лиственницы.</p>
             <p className="text-zinc-400">Объединяя вековые традиции деревообработки с современным минимализмом, мы создаем дома, которые живут в гармонии с природой.</p>
             
             <div className="bg-zinc-800/50 p-6 border-l-2 border-gold-600">
               <p className="italic text-zinc-300 mb-2">"Наше партнерство с Canvas & Space подчеркивает синергию между натуральными текстурами дерева и пейзажной живописью."</p>
             </div>

             <ul className="grid grid-cols-2 gap-4 text-zinc-400 text-sm mt-4">
               <li className="flex items-center space-x-2"><div className="w-1 h-1 bg-gold-500 rounded-full"></div><span>Сибирская лиственница</span></li>
               <li className="flex items-center space-x-2"><div className="w-1 h-1 bg-gold-500 rounded-full"></div><span>Экологичность</span></li>
               <li className="flex items-center space-x-2"><div className="w-1 h-1 bg-gold-500 rounded-full"></div><span>Премиальный дизайн</span></li>
               <li className="flex items-center space-x-2"><div className="w-1 h-1 bg-gold-500 rounded-full"></div><span>Долговечность</span></li>
             </ul>
          </div>
        );
      default:
        return <p>Контент скоро появится.</p>;
    }
  };

  const getModalTitle = () => {
    if(!activeModal) return '';
    const approachItem = APPROACH_DATA.find(i => i.key === activeModal);
    if(approachItem) return approachItem.title;
    
    // Check nav items
    const navItem = NAV_ITEMS.find(i => i.modalKey === activeModal);
    if(navItem) return navItem.label;

    if(activeModal === 'brand') return 'О нашем партнере';
    
    return activeModal.charAt(0).toUpperCase() + activeModal.slice(1);
  }

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 font-sans selection:bg-gold-500 selection:text-black">
      
      <Header onNavClick={setActiveModal} />
      
      <main>
        <Hero 
          onMainImageClick={() => setLightboxOpen(true)} 
          onProcessClick={setActiveModal} 
        />
        
        <Approach onCardClick={setActiveModal} />
        
        <GalleryCorridor />
        
        <Specs />
      </main>

      <Footer onBrandClick={setActiveModal} />

      {/* Modals & Overlays */}
      <Modal 
        isOpen={activeModal !== null} 
        onClose={closeModals} 
        title={getModalTitle()}
      >
        {renderModalContent()}
      </Modal>

      <Lightbox 
        isOpen={lightboxOpen} 
        onClose={() => setLightboxOpen(false)} 
      />
    </div>
  );
};

export default App;