import React from 'react';
import { Volume2, VolumeX, Music, Settings, Sparkles } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';
import type { ThemeMode } from '../../types/birthday';

export const GlassNavbar: React.FC = () => {
  const {
    friendName,
    soundEnabled,
    isPlayingMusic,
    theme,
    toggleSound,
    toggleMusic,
    setTheme,
    openCustomizer,
  } = useBirthday();


  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3 sm:px-8">
      <div className="max-w-7xl mx-auto backdrop-blur-xl bg-slate-900/60 border border-white/10 rounded-2xl px-5 py-3 shadow-2xl flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-pink-500/30">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-300 to-amber-300">
              Happy Birthday {friendName}! 🎉
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">Special Birthday Experience</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Theme Dropdown / Buttons */}
          <div className="hidden md:flex items-center bg-slate-800/80 p-1 rounded-xl border border-white/10">
            {(['galaxy', 'sunset', 'cyberpunk', 'rosegold'] as ThemeMode[]).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-3 py-1 text-xs font-medium rounded-lg capitalize transition-all ${
                  theme === t
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Music Toggle */}
          <button
            onClick={toggleMusic}
            className={`p-2.5 rounded-xl border transition-all flex items-center gap-2 text-xs font-semibold ${
              isPlayingMusic
                ? 'bg-pink-500/20 border-pink-500/50 text-pink-300 shadow-lg shadow-pink-500/20 animate-pulse'
                : 'bg-slate-800/80 border-white/10 text-slate-300 hover:bg-slate-700'
            }`}
            title="Toggle Birthday Song"
          >
            <Music className="w-4 h-4" />
            <span className="hidden sm:inline">{isPlayingMusic ? 'Playing ♪' : 'Play Song'}</span>
          </button>

          {/* Mute SFX Toggle */}
          <button
            onClick={toggleSound}
            className="p-2.5 rounded-xl bg-slate-800/80 border border-white/10 text-slate-300 hover:bg-slate-700 transition-all"
            title="Toggle Sound Effects"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Edit Customizer Button */}
          <button
            onClick={openCustomizer}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 text-white text-xs font-bold shadow-lg shadow-amber-500/20 hover:scale-105 transition-all flex items-center gap-1.5"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Customize</span>
          </button>
        </div>
      </div>
    </header>
  );
};
