import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, User, MessageSquare, Palette, Heart } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';
import type { ThemeMode } from '../../types/birthday';

export const CustomizerModal: React.FC = () => {
  const {
    friendName,
    nickname,
    mainWishMessage,
    theme,
    isCustomizerOpen,
    setFriendName,
    setNickname,
    setMainWishMessage,
    setTheme,
    closeCustomizer,
  } = useBirthday();

  if (!isCustomizerOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-lg bg-slate-900 border border-pink-500/40 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6 text-left"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-slate-100">Personalize Birthday Site</h3>
            </div>
            <button
              onClick={closeCustomizer}
              className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Controls */}
          <div className="space-y-4 text-xs">
            {/* Friend Name */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-pink-400" /> Best Friend's Name
              </label>
              <input
                type="text"
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-white/10 text-white font-medium focus:outline-none focus:border-pink-500"
                placeholder="Enter friend's name"
              />
            </div>

            {/* Nickname */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-300 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-pink-400" /> Nickname / Tag
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-white/10 text-white font-medium focus:outline-none focus:border-pink-500"
                placeholder="e.g. Bestie, Buddy, Buddy"
              />
            </div>

            {/* Wish Message */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-300 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-pink-400" /> Personal Birthday Wish
              </label>
              <textarea
                value={mainWishMessage}
                onChange={(e) => setMainWishMessage(e.target.value)}
                rows={4}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-white/10 text-white font-medium focus:outline-none focus:border-pink-500 leading-relaxed"
                placeholder="Write your custom birthday wish note..."
              />
            </div>

            {/* Theme Selector */}
            <div className="space-y-2">
              <label className="font-bold text-slate-300 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-pink-400" /> Color Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['galaxy', 'sunset', 'cyberpunk', 'rosegold'] as ThemeMode[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTheme(t)}
                    className={`py-2 px-3 rounded-xl capitalize font-bold text-center border transition-all ${
                      theme === t
                        ? 'bg-pink-500/20 border-pink-500 text-pink-300'
                        : 'bg-slate-800 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={closeCustomizer}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 text-slate-950 font-bold text-sm shadow-xl hover:opacity-95 transition-all"
          >
            Apply & Save Customizations ✨
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
