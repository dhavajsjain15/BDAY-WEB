import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Sparkles, PartyPopper } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';

export const CandleBlowOverlay: React.FC = () => {
  const { isCandleBlown, blowCandles } = useBirthday();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {!isCandleBlown ? (
          <button
            onClick={blowCandles}
            className="group relative px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 text-white font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:shadow-[0_0_45px_rgba(236,72,153,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3"
          >
            <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md group-hover:rotate-12 transition-transform">
              <Flame className="w-5 h-5 text-amber-200 fill-amber-300 animate-pulse" />
            </div>
            <span>Make a Wish & Blow Candles! 🎂</span>
            <Sparkles className="w-4 h-4 text-amber-200" />
          </button>
        ) : (
          <div className="px-6 py-3 rounded-2xl backdrop-blur-xl bg-slate-900/80 border border-emerald-500/40 text-emerald-300 font-bold text-xs sm:text-sm shadow-2xl flex items-center gap-2">
            <PartyPopper className="w-5 h-5 text-emerald-400 animate-bounce" />
            <span>Candles Blown! Happy Birthday! 🎉</span>
          </div>
        )}
      </motion.div>
    </div>
  );
};
