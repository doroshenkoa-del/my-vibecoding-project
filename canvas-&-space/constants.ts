import { NavItem, GalleryItem, ApproachItem } from './types';
import { Brain, Search, Palette } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Коллекции', modalKey: 'collections' },
  { label: 'Художники', modalKey: 'artists' },
  { label: 'Процесс', modalKey: 'process' },
  { label: 'Запрос', modalKey: 'inquiry' },
];

// Landscape Art Images & Studio Tools
export const MAIN_PAINTING_URL = "https://picsum.photos/seed/mountain_landscape_art/1200/800";
export const STUDIO_THUMB_1 = "https://picsum.photos/seed/artist_palette_oils/400/400"; // Paints/Palette
export const STUDIO_THUMB_2 = "https://picsum.photos/seed/paint_brushes_jar/400/400"; // Brushes/Easel tools

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, url: "https://picsum.photos/seed/foggy_lake/1200/800", title: "Туманное Озеро" },
  { id: 2, url: "https://picsum.photos/seed/golden_sunset_field/1200/800", title: "Золотой Закат" },
  { id: 3, url: "https://picsum.photos/seed/rocky_mountain/1200/800", title: "Горный Хребет" },
  { id: 4, url: "https://picsum.photos/seed/deep_forest/1200/800", title: "Лесная Тишина" },
  { id: 5, url: "https://picsum.photos/seed/ocean_cliff/1200/800", title: "Северный Берег" },
];

export const APPROACH_DATA: ApproachItem[] = [
  {
    key: 'philosophy',
    title: 'Философия',
    iconName: 'philosophy',
    shortDesc: 'Мы верим, что искусство — это душа пространства. Наши работы созданы, чтобы пробуждать эмоции.',
    fullDesc: 'В Canvas & Space наша философия основана на убеждении, что искусство — это не просто украшение, а сердцебиение интерьера. Мы исследуем пересечение сырой материальности и утонченной эстетики. Каждый мазок намерен, каждый цвет выбран для создания особого эмоционального резонанса в архитектурной пустоте.'
  },
  {
    key: 'curation',
    title: 'Кураторство',
    iconName: 'curation',
    shortDesc: 'Отобранная экспертами коллекция работ, воплощающих баланс, глубину и изысканность.',
    fullDesc: 'Наш процесс кураторства строг и глубоко личен. Мы ищем по всему миру новые таланты и признанных мастеров, чьи работы выходят за рамки трендов. Мы ищем произведения, которые ведут диалог с окружением, создавая связь между зрителем, пространством и холстом.'
  },
  {
    key: 'bespoke',
    title: 'Индивидуальный заказ',
    iconName: 'bespoke',
    shortDesc: 'Создавайте вместе с нами уникальные произведения, идеально подходящие для вашего интерьера.',
    fullDesc: 'Для тех, кто ищет по-настоящему уникальное, наш сервис Bespoke предлагает совместное путешествие. От первых эскизов до подбора цветов под вашу конкретную палитру интерьера, мы проведем вас через создание заказанного шедевра, который будет принадлежать только вам.'
  }
];

export const TECHNICAL_DRAWING_URL = "https://picsum.photos/seed/blueprint1/800/600"; // Placeholder for tech drawing
