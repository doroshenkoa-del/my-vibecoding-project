export type ModalType = 
  | 'collections' 
  | 'artists' 
  | 'process' 
  | 'inquiry' 
  | 'philosophy' 
  | 'curation' 
  | 'bespoke' 
  | 'brand'
  | null;

export interface NavItem {
  label: string;
  modalKey: ModalType;
}

export interface GalleryItem {
  id: number;
  url: string;
  title: string;
}

export interface ApproachItem {
  key: ModalType;
  title: string;
  iconName: 'philosophy' | 'curation' | 'bespoke';
  shortDesc: string;
  fullDesc: string;
}