import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sparkles, Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles as SparklesIcon, Calendar, User, ArrowRight, PartyPopper } from 'lucide-react';

interface LoginSceneProps {
  onLoginSuccess: (name: string) => void;
  presetName?: string;
  presetDob?: string;
}

export default function LoginScene({ onLoginSuccess, presetName = '', presetDob = '' }: LoginSceneProps) {
  const [name, setName] = useState(presetName);
  const [dob, setDob] = useState(presetDob);
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(presetName && presetDob));
  const [isBirthdayToday, setIsBirthdayToday] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [showModal, setShowModal] = useState(false);

  // Synchronize preset props if updated dynamically
  useEffect(() => {
    if (presetName) setName(presetName);
    if (presetDob) {
      setDob(presetDob);
      setIsLoggedIn(true);
    }
  }, [presetName, presetDob]);

  // Calculate live countdown timer
  useEffect(() => {
    if (!dob) return;

    const timer = setInterval(() => {
      const now = new Date();
      const birthDate = new Date(dob);

      const nextBday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate());
      if (now > nextBday) {
        nextBday.setFullYear(now.getFullYear() + 1);
      }

      const isToday = now.getMonth() === birthDate.getMonth() && now.getDate() === birthDate.getDate();

      if (isToday) {
        setIsBirthdayToday(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setIsBirthdayToday(false);
        const diff = nextBday.getTime() - now.getTime();
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [dob]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !dob) return;

    setIsLoggedIn(true);

    const now = new Date();
    const birthDate = new Date(dob);
    const isToday = now.getMonth() === birthDate.getMonth() && now.getDate() === birthDate.getDate();

    if (isToday) {
      setIsBirthdayToday(true);
      setShowModal(true);
      confetti({ particleCount: 120, spread: 100, origin: { y: 0.5 }, colors: ['#FF2E93', '#7B2CBF', '#FFEAA7'] });
    }
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="w-full h-full min-h-[100dvh] relative overflow-hidden bg-radial from-[#1A102F] via-[#0B0D13] to-[#040508] flex items-center justify-center p-4">
      
      {/* Ambient 3D Starfield Background */}
      <Canvas style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Float speed={2}>
          <Sparkles count={180} scale={10} size={3} speed={0.4} color="#FF2E93" />
        </Float>
      </Canvas>

      {/* Main Glassmorphism Form Card */}
      <div className="relative z-10 w-full max-w-[440px]">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card-glow rounded-3xl p-6 sm:p-8 text-center space-y-6"
        >
          {/* Header */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF2E93]/15 border border-[#FF2E93]/30 text-xs font-bold text-[#FFEAA7]">
              <SparklesIcon className="w-3.5 h-3.5 text-[#FF2E93]" />
              <span>SPATIAL BIRTHDAY PORTAL</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display pink-purple-text">
              Reveal Experience ✨
            </h1>
            <p className="text-xs sm:text-sm text-[#A0A5B5]">
              Enter recipient details to unlock the 3D portal
            </p>
          </div>

          {!isLoggedIn ? (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Name Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#F8F9FA] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#FF2E93]" /> Recipient Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#FF2E93] transition-colors"
                />
              </div>

              {/* DOB Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#F8F9FA] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#FF2E93]" /> Date of Birth
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF2E93] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl pink-purple-gradient text-white font-bold text-sm shadow-[0_0_25px_rgba(255,46,147,0.5)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>Unlock Portal 🚀</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-[#FFEAA7]">Welcome, {name}! 👋</h2>
              
              {/* Neumorphic HUD Countdown Clock Display */}
              <div className="grid grid-cols-4 gap-2 py-2">
                {[
                  { label: 'DAYS', val: pad(timeLeft.days) },
                  { label: 'HRS', val: pad(timeLeft.hours) },
                  { label: 'MINS', val: pad(timeLeft.minutes) },
                  { label: 'SECS', val: pad(timeLeft.seconds) },
                ].map((item, i) => (
                  <div key={i} className="hud-tile py-2.5 rounded-xl text-center">
                    <div className="text-lg sm:text-xl font-extrabold font-display pink-purple-text">
                      {item.val}
                    </div>
                    <div className="text-[9px] font-bold text-[#A0A5B5] tracking-wider mt-0.5">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {!isBirthdayToday && (
                <p className="text-xs text-[#FFEAA7] bg-[#FFEAA7]/10 p-2.5 rounded-xl border border-[#FFEAA7]/20">
                  Your birthday isn't today, but you can sneak peek early!
                </p>
              )}

              <button
                onClick={() => onLoginSuccess(name)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
              >
                {isBirthdayToday ? "Enter Birthday Party 🎉" : "Preview 3D Experience 🔑"}
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Celebration Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="glass-card-glow p-8 rounded-3xl text-center max-w-md space-y-4">
              <PartyPopper className="w-12 h-12 text-[#FFEAA7] mx-auto animate-bounce" />
              <h1 className="text-3xl font-extrabold pink-purple-text">🎉 HAPPY BIRTHDAY! 🎉</h1>
              <p className="text-sm text-[#F8F9FA]/90">
                Today is your special day, <strong className="text-[#FFEAA7]">{name}</strong>! We have prepared a 3D birthday celebration just for you.
              </p>
              <button
                onClick={() => {
                  setShowModal(false);
                  onLoginSuccess(name);
                }}
                className="w-full py-3.5 rounded-full pink-purple-gradient text-white text-sm font-bold shadow-xl"
              >
                Blow The Candles 🎂
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
