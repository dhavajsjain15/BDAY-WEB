import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Sparkles } from 'lucide-react';
import type { MemoryItem } from '../App';

interface ScrapbookSceneProps {
  memories: MemoryItem[];
  senderName: string;
  onNextPage: () => void;
}

export default function ScrapbookScene({ memories, senderName, onNextPage }: ScrapbookSceneProps) {
  const [activePhoto, setActivePhoto] = useState<MemoryItem | null>(null);

  // Washi Tape Color Variations
  const washiColors = [
    'bg-[#FF2E93]/40 border-[#FF2E93]/60',
    'bg-[#74b9ff]/40 border-[#74b9ff]/60',
    'bg-[#FFEAA7]/50 border-[#FFEAA7]/70',
    'bg-[#55efc4]/40 border-[#55efc4]/60'
  ];

  return (
    <div className="w-full h-full min-h-[100dvh] relative overflow-y-auto bg-radial from-[#1e3799] via-[#0c2461] to-[#04091a] p-4 pt-16 pb-24">
      
      {/* Header */}
      <div className="text-center space-y-1.5 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF2E93]/20 border border-[#FF2E93]/30 text-xs font-bold text-[#FFEAA7]">
          <Sparkles className="w-3.5 h-3.5 text-[#FF2E93]" />
          <span>WASHI-TAPE SCRAPBOOK</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display pink-purple-text drop-shadow-[0_0_25px_rgba(255,46,147,0.5)]">
          📸 Memory Wall
        </h1>
        <p className="text-xs text-[#82ccdd]">
          Curated with ❤️ by <strong className="text-[#FFEAA7]">{senderName}</strong>. Tap any polaroid to zoom in!
        </p>
      </div>

      {/* Polaroid Grid Layout */}
      <div className="w-full max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-2">
        {memories.map((item, idx) => {
          const washiColor = washiColors[idx % washiColors.length];
          const rotation = idx % 2 === 0 ? 'rotate-1' : '-rotate-2';

          return (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setActivePhoto(item)}
              className={`relative bg-white p-4 rounded-xl shadow-2xl cursor-pointer group hover:scale-105 transition-all duration-300 ${rotation}`}
            >
              {/* Washi Tape Top Left Sticker */}
              <div className={`absolute -top-3 left-4 w-12 h-5 border ${washiColor} -rotate-12 backdrop-blur-xs shadow-xs z-10 pointer-events-none`} />
              
              {/* Washi Tape Top Right Sticker */}
              <div className={`absolute -top-3 right-4 w-12 h-5 border ${washiColor} rotate-12 backdrop-blur-xs shadow-xs z-10 pointer-events-none`} />

              {/* Photo Frame */}
              <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Handwritten Caption & Date Tag */}
              <div className="pt-3 text-center space-y-1">
                <p className="text-xl font-semibold text-slate-800 leading-tight" style={{ fontFamily: "'Caveat', cursive" }}>
                  {item.caption || "Unforgettable moment"}
                </p>
                {item.date && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
                    <Calendar className="w-3 h-3 text-[#FF2E93]" /> {item.date}
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Zoom Modal */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-5 rounded-2xl text-center max-w-sm w-full space-y-3 shadow-2xl"
          >
            <img src={activePhoto.url} alt={activePhoto.caption} className="w-full rounded-xl object-cover max-h-80" />
            <h4 className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Caveat', cursive" }}>
              {activePhoto.caption}
            </h4>
            <span className="text-xs font-semibold text-slate-400">{activePhoto.date}</span>
          </motion.div>
        </div>
      )}

      {/* Bottom Floating Navigation Button */}
      <div className="fixed bottom-6 left-0 right-0 z-30 text-center pointer-events-auto px-4">
        <button
          onClick={onNextPage}
          className="px-8 py-3.5 rounded-full pink-purple-gradient text-white text-sm sm:text-base font-bold shadow-[0_0_30px_rgba(255,46,147,0.6)] hover:scale-105 active:scale-95 transition-transform"
        >
          Play Balloon Arcade Game 🎈 ➔
        </button>
      </div>
    </div>
  );
}
