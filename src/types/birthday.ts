export type ThemeMode = 'galaxy' | 'sunset' | 'cyberpunk' | 'rosegold';

export interface MemoryCard {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl: string;
  tag: string;
}

export interface GiftItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  content: string;
  couponCode?: string;
  color: string;
  isOpened: boolean;
}

export interface BirthdayState {
  friendName: string;
  nickname: string;
  age: number;
  mainWishMessage: string;
  isCandleBlown: boolean;
  isPlayingMusic: boolean;
  soundEnabled: boolean;
  theme: ThemeMode;
  openedGift: GiftItem | null;
  memories: MemoryCard[];
  gifts: GiftItem[];
  isCustomizerOpen: boolean;
}
