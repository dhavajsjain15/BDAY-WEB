import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Trophy, RotateCcw, Heart, Award } from 'lucide-react';

interface BalloonGameSceneProps {
  targetScore?: number;
  onNextPage: () => void;
}

interface Balloon {
  id: number;
  x: number;
  y: number;
  color: string;
  speed: number;
  size: number;
  compliment: string;
}

const SURPRISE_COMPLIMENTS = [
  "✨ You make every room brighter!",
  "💖 You are a true one-of-a-kind soul!",
  "🌟 Your smile is genuinely contagious!",
  "🎉 Unstoppable energy & legend status!",
  "🥂 Pure joy & kindness in human form!",
  "👑 Deserving of all the happiness in the world!",
  "🚀 May your year ahead be absolutely iconic!",
  "🔥 Unmatched vibes always!"
];

export default function BalloonGameScene({ targetScore = 5, onNextPage }: BalloonGameSceneProps) {
  const [score, setScore] = useState(0);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [activeSurprise, setActiveSurprise] = useState<string | null>(null);
  const [gameCompleted, setGameCompleted] = useState(false);

  // Colors
  const balloonColors = ['#FF2E93', '#7B2CBF', '#FFEAA7', '#00b894', '#0984e3', '#e17055'];

  useEffect(() => {
    // Generate initial balloons
    const initialBalloons: Balloon[] = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
      color: balloonColors[i % balloonColors.length],
      speed: Math.random() * 1.5 + 0.8,
      size: Math.random() * 20 + 65,
      compliment: SURPRISE_COMPLIMENTS[i % SURPRISE_COMPLIMENTS.length]
    }));
    setBalloons(initialBalloons);
  }, []);

  const handlePopBalloon = (id: number, compliment: string) => {
    if (navigator.vibrate) navigator.vibrate([15, 30, 15]);

    // Pop sparkles
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#FF2E93', '#FFEAA7', '#7B2CBF']
    });

    // Remove popped balloon & increment score
    setBalloons((prev) => prev.filter((b) => b.id !== id));
    setActiveSurprise(compliment);

    const newScore = score + 1;
    setScore(newScore);

    if (newScore >= targetScore && !gameCompleted) {
      setGameCompleted(true);
    }

    // Respawn a new balloon
    setTimeout(() => {
      setBalloons((prev) => [
        ...prev,
        {
          id: Date.now(),
          x: Math.random() * 80 + 10,
          y: 90,
          color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
          speed: Math.random() * 1.5 + 0.8,
          size: Math.random() * 20 + 65,
          compliment: SURPRISE_COMPLIMENTS[Math.floor(Math.random() * SURPRISE_COMPLIMENTS.length)]
        }
      ]);
    }, 600);
  };

  return (
    <div className="w-full h-full min-h-[100dvh] relative overflow-hidden bg-radial from-[#1A102F] via-[#0B0D13] to-[#040508] flex flex-col items-center justify-center p-4 select-none">
      
      {/* Top Header */}
      <div className="absolute top-20 sm:top-24 left-0 right-0 z-10 text-center pointer-events-none px-4 space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF2E93]/20 border border-[#FF2E93]/30 text-xs font-bold text-[#FFEAA7]">
          <Trophy className="w-3.5 h-3.5 text-[#FF2E93]" />
          <span>SURPRISE BALLOON ARCADE</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display pink-purple-text drop-shadow-[0_0_25px_rgba(255,46,147,0.5)]">
          🎈 Pop Balloons For Surprises!
        </h1>
        <p className="text-xs text-[#A0A5B5]">
          Score: <strong className="text-[#FF2E93] text-sm">{score}</strong> / {targetScore} | Pop any balloon to unlock a secret compliment!
        </p>
      </div>

      {/* Floating Surprise Toast Popup */}
      <AnimatePresence>
        {activeSurprise && (
          <motion.div
            key={activeSurprise}
            initial={{ scale: 0.7, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="absolute top-44 z-30 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#FF2E93] via-[#7B2CBF] to-[#6c5ce7] text-white text-sm sm:text-base font-extrabold shadow-[0_10px_30px_rgba(255,46,147,0.6)] border border-white/30 flex items-center gap-2 pointer-events-none"
          >
            <Sparkles className="w-5 h-5 text-[#FFEAA7] animate-spin" />
            <span>{activeSurprise}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Balloons Stage Container */}
      <div className="w-full h-full absolute inset-0 overflow-hidden">
        {balloons.map((b) => (
          <motion.div
            key={b.id}
            initial={{ y: '100vh', x: `${b.x}vw` }}
            animate={{ y: '-20vh' }}
            transition={{ duration: 12 / b.speed, repeat: Infinity, ease: 'linear' }}
            onClick={() => handlePopBalloon(b.id, b.compliment)}
            style={{ width: `${b.size}px`, height: `${b.size * 1.25}px` }}
            className="absolute cursor-pointer flex items-center justify-center group"
          >
            {/* Balloon Body */}
            <div
              style={{ background: b.color }}
              className="w-full h-full rounded-t-full rounded-b-3xl shadow-[0_10px_25px_rgba(0,0,0,0.5)] border border-white/30 relative flex items-center justify-center group-hover:scale-110 transition-transform"
            >
              <Heart className="w-6 h-6 text-white/80 fill-white/80" />
              {/* String */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-0.5 h-7 bg-white/40" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Completion Victory Modal */}
      {gameCompleted && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute z-40 bg-[#14141e]/95 border-2 border-[#FF2E93] p-6 sm:p-8 rounded-3xl text-center max-w-sm w-full space-y-4 shadow-2xl backdrop-blur-md"
        >
          <div className="w-16 h-16 rounded-full pink-purple-gradient mx-auto flex items-center justify-center shadow-lg">
            <Award className="w-9 h-9 text-white" />
          </div>
          <h3 className="text-2xl font-extrabold pink-purple-text font-display">
            🎉 Surprise Mastery!
          </h3>
          <p className="text-xs text-slate-300">
            You popped all the balloons and unlocked all your birthday compliments!
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setScore(0);
                setGameCompleted(false);
              }}
              className="flex-1 py-3 rounded-2xl bg-white/10 text-white text-xs font-bold flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Replay
            </button>
            <button
              onClick={onNextPage}
              className="flex-2 py-3 rounded-2xl pink-purple-gradient text-white text-xs font-bold shadow-lg"
            >
              Back To Cake 🎂
            </button>
          </div>
        </motion.div>
      )}

      {/* Bottom Dock Navigation */}
      <div className="absolute bottom-20 left-0 right-0 z-20 text-center pointer-events-auto px-4">
        <button
          onClick={onNextPage}
          className="px-8 py-3.5 rounded-full pink-purple-gradient text-white text-sm sm:text-base font-bold shadow-[0_0_30px_rgba(255,46,147,0.6)] hover:scale-105 active:scale-95 transition-transform"
        >
          Re-Visit Cake Stage 🎂 ➔
        </button>
      </div>
    </div>
  );
}
