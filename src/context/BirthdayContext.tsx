import React, { createContext, useContext, useState } from 'react';
import type { BirthdayState, GiftItem, MemoryCard, ThemeMode } from '../types/birthday';
import { soundEffects } from '../services/soundEffects';
import { ConfettiManager } from '../components/common/ConfettiManager';

interface BirthdayContextType extends BirthdayState {
  setFriendName: (name: string) => void;
  setNickname: (nickname: string) => void;
  setMainWishMessage: (msg: string) => void;
  blowCandles: () => void;
  toggleMusic: () => void;
  toggleSound: () => void;
  setTheme: (theme: ThemeMode) => void;
  openGift: (gift: GiftItem) => void;
  closeGift: () => void;
  addMemory: (memory: Omit<MemoryCard, 'id'>) => void;
  openCustomizer: () => void;
  closeCustomizer: () => void;
}

const initialGifts: GiftItem[] = [
  {
    id: 'gift-1',
    title: '👑 Best Friend Award',
    subtitle: 'Official & Unbreakable Certificate',
    iconName: 'Crown',
    content: 'Certified for being the most incredible, supportive, hilarious, and unforgettable friend in the universe!',
    couponCode: 'BFF-FOREVER-2026',
    color: '#ec4899',
    isOpened: false,
  },
  {
    id: 'gift-2',
    title: '🍕 VIP Treat Pass',
    subtitle: 'Good for 1 Free Feast',
    iconName: 'Utensils',
    content: 'This coupon entitles you to one fully paid pizza party or favorite meal outing, on me! No questions asked.',
    couponCode: 'PIZZA-PARTY-PASS',
    color: '#f59e0b',
    isOpened: false,
  },
  {
    id: 'gift-3',
    title: '✈️ Late-Night Adventure Ticket',
    subtitle: 'Spontaneous Fun Guaranteed',
    iconName: 'Compass',
    content: 'Valid for one spontaneous road trip, late-night drive, or gaming marathon session. Choose the date & time!',
    couponCode: 'ADVENTURE-TIME',
    color: '#8b5cf6',
    isOpened: false,
  },
];

const initialMemories: MemoryCard[] = [
  {
    id: 'mem-1',
    title: 'Unstoppable Laughter',
    date: 'Memory #1',
    description: 'Remember those times we laughed so hard our stomachs hurt? Here is to a lifetime more!',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
    tag: 'Fun Times'
  },
  {
    id: 'mem-2',
    title: 'Late Night Talks',
    date: 'Memory #2',
    description: 'From life goals to absolute random nonsense at 2 AM — thanks for always being there.',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600&q=80',
    tag: 'Heart to Heart'
  },
  {
    id: 'mem-3',
    title: 'Epic Celebrations',
    date: 'Memory #3',
    description: 'Every milestone is 10x better when we celebrate together. Today is YOUR day!',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80',
    tag: 'Celebration'
  }
];

const BirthdayContext = createContext<BirthdayContextType | undefined>(undefined);

export const BirthdayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [friendName, setFriendName] = useState('Alex');
  const [nickname, setNickname] = useState('Bestie');
  const [age] = useState(21);
  const [mainWishMessage, setMainWishMessage] = useState(
    'Wishing you an extraordinarily happy birthday filled with endless joy, laughter, success, and beautiful moments! Thank you for being the absolute best friend anyone could ask for.'
  );
  const [isCandleBlown, setIsCandleBlown] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>('galaxy');
  const [openedGift, setOpenedGift] = useState<GiftItem | null>(null);
  const [memories, setMemories] = useState<MemoryCard[]>(initialMemories);
  const [gifts, setGifts] = useState<GiftItem[]>(initialGifts);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  const blowCandles = () => {
    if (isCandleBlown) return;
    setIsCandleBlown(true);
    soundEffects.playBlowSound();
    
    setTimeout(() => {
      soundEffects.playBirthdaySong();
      soundEffects.playFireworkSound();
      ConfettiManager.triggerGrandCelebration();
      setIsPlayingMusic(true);
    }, 600);
  };

  const toggleMusic = () => {
    if (isPlayingMusic) {
      setIsPlayingMusic(false);
    } else {
      setIsPlayingMusic(true);
      soundEffects.playBirthdaySong();
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEffects.setMuted(!next);
  };

  const openGift = (gift: GiftItem) => {
    setOpenedGift(gift);
    soundEffects.playGlassClink();
    ConfettiManager.triggerPopBurst();
    setGifts(prev => prev.map(g => g.id === gift.id ? { ...g, isOpened: true } : g));
  };

  const closeGift = () => {
    setOpenedGift(null);
  };

  const addMemory = (memory: Omit<MemoryCard, 'id'>) => {
    const newMem: MemoryCard = {
      ...memory,
      id: `mem-${Date.now()}`
    };
    setMemories(prev => [newMem, ...prev]);
  };

  const openCustomizer = () => setIsCustomizerOpen(true);
  const closeCustomizer = () => setIsCustomizerOpen(false);

  return (
    <BirthdayContext.Provider
      value={{
        friendName,
        nickname,
        age,
        mainWishMessage,
        isCandleBlown,
        isPlayingMusic,
        soundEnabled,
        theme,
        openedGift,
        memories,
        gifts,
        isCustomizerOpen,
        setFriendName,
        setNickname,
        setMainWishMessage,
        blowCandles,
        toggleMusic,
        toggleSound,
        setTheme,
        openGift,
        closeGift,
        addMemory,
        openCustomizer,
        closeCustomizer,
      }}
    >
      {children}
    </BirthdayContext.Provider>
  );
};

export const useBirthday = () => {
  const context = useContext(BirthdayContext);
  if (!context) {
    throw new Error('useBirthday must be used within BirthdayProvider');
  }
  return context;
};
