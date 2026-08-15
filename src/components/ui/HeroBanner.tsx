import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';

export const HeroBanner: React.FC = () => {
  const { friendName, nickname, mainWishMessage, isCandleBlown } = useBirthday();

  return (
    <div className="relative z-10 pt-28 pb-6 px-4 text-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto space-y-4"
      >
        {/* Floating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-pink-500/30 backdrop-blur-md text-xs font-semibold text-pink-300 shadow-xl shadow-pink-500/10 pointer-events-auto">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
          <span>CELEBRATING MY BEST FRIEND</span>
          <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-bounce" />
        </div>

        {/* Dynamic Glowing Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
          <span className="block text-slate-200">HAPPY BIRTHDAY</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-amber-300 drop-shadow-[0_10px_35px_rgba(236,72,153,0.5)]">
            {friendName.toUpperCase()}!
          </span>
        </h1>

        <p className="text-sm sm:text-base text-pink-200/90 font-medium italic">
          "{nickname}" • Best Friend Forever & Always ✨
        </p>

        {/* Main Wish Card (Appears gracefully) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-xl mx-auto backdrop-blur-xl bg-slate-900/70 border border-white/15 p-5 rounded-2xl shadow-2xl pointer-events-auto text-slate-300 text-sm leading-relaxed"
        >
          <div className="flex items-center justify-center gap-2 mb-2 text-amber-400">
            <Star className="w-4 h-4 fill-amber-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">Birthday Wish</span>
            <Star className="w-4 h-4 fill-amber-400" />
          </div>
          <p>{mainWishMessage}</p>

          {isCandleBlown && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="mt-3 py-1.5 px-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold text-xs inline-flex items-center gap-1.5"
            >
              ✨ Wish Made & Sent to the Stars! ✨
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};
