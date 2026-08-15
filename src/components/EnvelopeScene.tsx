import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mail, Sparkles, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import type { LetterItem } from '../App';

interface EnvelopeSceneProps {
  senderName: string;
  recipientName: string;
  letters: LetterItem[];
  onNextPage: () => void;
}

export default function EnvelopeScene({
  senderName,
  recipientName,
  letters = [],
  onNextPage
}: EnvelopeSceneProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [sealBroken, setSealBroken] = useState(false);
  const [currentLetterIdx, setCurrentLetterIdx] = useState(0);

  // Fallback if no letters provided
  const displayLetters: LetterItem[] = letters.length > 0 ? letters : [
    { id: 1, title: "Happy Birthday!", content: "Wishing you the most wonderful day filled with joy and laughter!" }
  ];

  const activeLetter = displayLetters[currentLetterIdx] || displayLetters[0];
  const totalLetters = displayLetters.length;

  const handleOpenEnvelope = () => {
    if (!sealBroken) {
      setSealBroken(true);
      if (navigator.vibrate) navigator.vibrate([20, 50, 20]);

      confetti({
        particleCount: 60,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#FF2E93', '#7B2CBF', '#FFEAA7']
      });

      setTimeout(() => {
        setIsOpen(true);
      }, 400);
    }
  };

  const handleNextLetter = () => {
    if (navigator.vibrate) navigator.vibrate(10);
    if (currentLetterIdx < totalLetters - 1) {
      setCurrentLetterIdx((prev) => prev + 1);
    } else {
      onNextPage();
    }
  };

  const handlePrevLetter = () => {
    if (navigator.vibrate) navigator.vibrate(10);
    if (currentLetterIdx > 0) {
      setCurrentLetterIdx((prev) => prev - 1);
    }
  };

  return (
    <div className="w-full h-full min-h-[100dvh] relative overflow-hidden bg-radial from-[#1A102F] via-[#0B0D13] to-[#040508] flex flex-col items-center justify-center p-4 select-none">
      
      {/* Header Title */}
      <div className="absolute top-12 left-0 right-0 z-10 text-center pointer-events-none px-4 space-y-1">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display pink-purple-text drop-shadow-[0_0_25px_rgba(255,46,147,0.5)]">
          💌 Wax-Sealed Letters
        </h1>
        <p className="text-xs sm:text-sm text-[#FFEAA7]">
          Sent with love by <strong className="text-[#FF2E93]">{senderName}</strong> for <strong className="text-[#FFEAA7]">{recipientName}</strong>
        </p>
        <p className="text-xs text-[#A0A5B5]">
          {isOpen ? `Reading Letter Page ${currentLetterIdx + 1} of ${totalLetters}` : "Tap the wax seal stamp to break open the envelope!"}
        </p>
      </div>

      {/* 2luv Style Envelope Container */}
      <div className="w-full max-w-sm sm:max-w-md relative flex flex-col items-center justify-center my-auto pt-16">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={handleOpenEnvelope}
              className="w-full aspect-[4/3] bg-gradient-to-br from-[#FFEAA7] via-[#fceabb] to-[#f8b500] rounded-2xl border-2 border-[#e1b12c] shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative cursor-pointer flex flex-col items-center justify-center p-6 text-center group hover:scale-[1.02] transition-transform"
            >
              {/* Envelope Flap Fold Design */}
              <div className="absolute top-0 left-0 right-0 h-1/2 border-b-2 border-[#e1b12c]/40 bg-gradient-to-b from-[#ffeaa7]/50 to-transparent rounded-t-2xl pointer-events-none" />

              {/* Recipient Stamp */}
              <div className="space-y-1 z-10">
                <Mail className="w-8 h-8 mx-auto text-[#d35400] animate-bounce" />
                <span className="text-xs uppercase tracking-widest text-[#7f8c8d] font-bold">Special Delivery For</span>
                <h3 className="text-2xl font-extrabold text-[#2c3e50] font-display">{recipientName}</h3>
                {totalLetters > 1 && (
                  <span className="text-[11px] font-bold text-[#e67e22] block">({totalLetters} Letter Pages Sealed Inside)</span>
                )}
              </div>

              {/* Wax Seal Stamp Icon */}
              <motion.div
                animate={sealBroken ? { scale: [1, 1.4, 0], opacity: [1, 1, 0] } : { scale: [1, 1.05, 1] }}
                transition={sealBroken ? { duration: 0.4 } : { repeat: Infinity, duration: 2 }}
                className="absolute z-20 w-16 h-16 rounded-full bg-gradient-to-br from-[#FF2E93] to-[#c0392b] border-2 border-[#FFEAA7] shadow-[0_8px_25px_rgba(255,46,147,0.6)] flex items-center justify-center"
              >
                <Heart className="w-8 h-8 text-white fill-white" />
              </motion.div>

              <span className="absolute bottom-4 text-[10px] text-[#7f8c8d] font-bold uppercase tracking-wider">
                Tap Seal To Open 💌
              </span>
            </motion.div>
          ) : (
            /* Unfolded Handwritten Letter Card with Multi-Page Order Navigation */
            <motion.div
              key={`letter-page-${currentLetterIdx}`}
              initial={{ y: 30, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full bg-[#FAF0E6] text-[#2d3436] rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/40 space-y-4 text-center relative max-h-[75dvh] flex flex-col"
            >
              {/* Header with Page Counter */}
              <div className="flex justify-between items-center border-b border-stone-300 pb-3 shrink-0">
                <span className="text-xs font-bold text-[#FF2E93] uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Letter {currentLetterIdx + 1} of {totalLetters}
                </span>
                <span className="text-xs font-semibold text-stone-500">From {senderName}</span>
              </div>

              {/* Page Title & Body */}
              <div className="space-y-2 text-left overflow-y-auto pr-2 custom-scrollbar flex-1">
                <h3 className="text-xl font-extrabold text-[#7B2CBF] font-display">
                  {activeLetter.title || `Letter Page #${currentLetterIdx + 1}`}
                </h3>
                <p
                  className="text-xl sm:text-2xl leading-relaxed text-[#2d3436] whitespace-pre-line"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  {activeLetter.content}
                </p>
              </div>

              {/* Handwritten Signature */}
              <div className="text-right pt-2 border-t border-stone-300 shrink-0">
                <span className="text-xs font-semibold text-stone-500">With all my love,</span>
                <p className="text-2xl font-bold text-[#FF2E93]" style={{ fontFamily: "'Caveat', cursive" }}>
                  {senderName} ❤️
                </p>
              </div>

              {/* Sequential Letter Controls: Prev / Next / Continue */}
              <div className="flex items-center gap-2 pt-1 shrink-0">
                {currentLetterIdx > 0 && (
                  <button
                    onClick={handlePrevLetter}
                    className="py-3 px-4 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold flex items-center gap-1 transition-transform active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>
                )}

                <button
                  onClick={handleNextLetter}
                  className="flex-1 py-3.5 rounded-full pink-purple-gradient text-white text-xs sm:text-sm font-bold shadow-[0_0_25px_rgba(255,46,147,0.5)] hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-1"
                >
                  {currentLetterIdx < totalLetters - 1 ? (
                    <>
                      <span>Next Letter ({currentLetterIdx + 2}/{totalLetters})</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  ) : (
                    <span>View Washi-Tape Scrapbook 📸 ➔</span>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
