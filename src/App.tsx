import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LZString from 'lz-string';
import { QRCodeSVG } from 'qrcode.react';
import {
  Sparkles as SparkleIcon,
  Volume2,
  VolumeX,
  PlusCircle,
  Trash2,
  Copy,
  Check,
  X,
  RotateCcw,
  Share2,
  Upload,
  Image as ImageIcon,
  FileText,
  Scissors,
  Loader2,
  Heart,
  Printer
} from 'lucide-react';

import LoginScene from './components/LoginScene';
import CakeScene from './components/CakeScene';
import EnvelopeScene from './components/EnvelopeScene';
import ScrapbookScene from './components/ScrapbookScene';
import BalloonGameScene from './components/BalloonGameScene';
import QrModal from './components/QrModal';

export interface MemoryItem {
  id: number;
  url: string;
  caption: string;
  date: string;
}

export interface LetterItem {
  id: number;
  title: string;
  content: string;
}

export interface CardDataPayload {
  senderName: string;
  recipientName: string;
  dob: string;
  relationship: string;
  memories: MemoryItem[];
  letters: LetterItem[];
}

const SHOWCASE_TEMPLATE: CardDataPayload = {
  senderName: "Sarah",
  recipientName: "Alex",
  dob: "2000-08-15",
  relationship: "best_friend",
  memories: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&auto=format&fit=crop&q=80",
      caption: "The day we conquered the mountain trail! 🏔️",
      date: "2023-04-12"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=80",
      caption: "Late night road trip and stargazing ✨",
      date: "2024-01-20"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&auto=format&fit=crop&q=80",
      caption: "Unstoppable laughter at the annual party 🥂",
      date: "2024-11-05"
    }
  ],
  letters: [
    {
      id: 1,
      title: "Page 1: To My Partner-in-Crime",
      content: "Happy Birthday Alex! Looking back at everything we have been through, I can't imagine surviving half those chaotic days without you by my side. Thank you for all the late-night talks, unfiltered chaotic moments, and always being the one I can count on."
    },
    {
      id: 2,
      title: "Page 2: Promises for the Future",
      content: "I hope this upcoming year brings you the massive success, endless joy, and happiness you truly deserve. I will always have your back no matter where life takes us! Here is to another legendary year together!"
    }
  ]
};

const RELATIONSHIP_PRESETS: Record<string, string> = {
  best_friend: "Happy Birthday to my favorite human! 🎉 Thanks for all the unfiltered chaotic moments, late-night phone calls, and always being the one I can count on. No matter how crazy life gets, you will always be my best friend!",
  lover: "Happy Birthday to the love of my life ❤️ Every single day with you feels like a dream. Thank you for filling my world with so much warmth, joy, and laughter. I love you more than words can express!",
  special_person: "Happy Birthday! ✨ You bring a very rare, beautiful light wherever you go. I hope today gives you back all the happiness and peace you share with everyone around you.",
  spouse: "To my partner in life and adventure: Happy Birthday! 🥂 Thank you for building this incredible life with me. I love you endlessly and am so grateful for every moment we share.",
  friend: "Wishing you a truly wonderful Happy Birthday! 🎂 May this year ahead bring you massive success, boundless health, and countless unforgettable moments!"
};

export default function App() {
  const [currentScene, setCurrentScene] = useState<number>(0); // 0: Portal, 1: Cake, 2: Envelope, 3: Scrapbook, 4: Balloon Game
  const [cardData, setCardData] = useState<CardDataPayload>(SHOWCASE_TEMPLATE);
  const [isTemplateMode, setIsTemplateMode] = useState(true);
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [shortLink, setShortLink] = useState('');
  const [isShortening, setIsShortening] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Form State
  const [formData, setFormData] = useState<CardDataPayload>({
    senderName: '',
    recipientName: '',
    dob: '',
    relationship: 'best_friend',
    memories: [{ id: 1, url: '', caption: '', date: '' }],
    letters: [{ id: 1, title: 'Happy Birthday!', content: RELATIONSHIP_PRESETS.best_friend }]
  });

  // Check URL Hash for payload
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#card=')) {
      try {
        const compressed = hash.replace('#card=', '');
        const jsonStr = LZString.decompressFromEncodedURIComponent(compressed);
        if (jsonStr) {
          setCardData(JSON.parse(jsonStr));
          setIsTemplateMode(false);
        }
      } catch (err) {
        console.error("Payload error", err);
      }
    }
  }, []);

  const triggerHaptic = () => {
    if (navigator.vibrate) navigator.vibrate(10);
  };

  const handleRelationshipChange = (rel: string) => {
    triggerHaptic();
    setFormData((prev) => ({
      ...prev,
      relationship: rel,
      letters: prev.letters.map((l, i) => i === 0 ? { ...l, content: RELATIONSHIP_PRESETS[rel] || RELATIONSHIP_PRESETS.friend } : l)
    }));
  };

  // Upload Photo File directly from device
  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          updateMemory(idx, 'url', reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload Multiple Photos Batch
  const handleBatchPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          const resultStr = reader.result;
          setFormData((prev) => ({
            ...prev,
            memories: [
              ...prev.memories.filter((m) => m.url !== ''),
              { id: Date.now() + Math.random(), url: resultStr, caption: file.name.replace(/\.[^/.]+$/, ""), date: new Date().toISOString().split('T')[0] }
            ]
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const addMemorySlot = () => {
    triggerHaptic();
    setFormData((prev) => ({
      ...prev,
      memories: [...prev.memories, { id: Date.now(), url: '', caption: '', date: '' }]
    }));
  };

  const updateMemory = (idx: number, field: keyof MemoryItem, value: string) => {
    const updated = [...formData.memories];
    updated[idx] = { ...updated[idx], [field]: value };
    setFormData({ ...formData, memories: updated });
  };

  const removeMemory = (idx: number) => {
    triggerHaptic();
    setFormData((prev) => ({
      ...prev,
      memories: prev.memories.filter((_, i) => i !== idx)
    }));
  };

  // Letter Handlers
  const addLetterSlot = () => {
    triggerHaptic();
    setFormData((prev) => ({
      ...prev,
      letters: [...prev.letters, { id: Date.now(), title: `Letter Page #${prev.letters.length + 1}`, content: '' }]
    }));
  };

  const updateLetter = (idx: number, field: keyof LetterItem, value: string) => {
    const updated = [...formData.letters];
    updated[idx] = { ...updated[idx], [field]: value };
    setFormData({ ...formData, letters: updated });
  };

  const removeLetter = (idx: number) => {
    triggerHaptic();
    setFormData((prev) => ({
      ...prev,
      letters: prev.letters.filter((_, i) => i !== idx)
    }));
  };

  // Automatic Free URL Shortener Service (TinyURL API)
  const shortenFullUrl = async (longUrl: string) => {
    setIsShortening(true);
    try {
      const res = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`);
      if (res.ok) {
        const short = await res.text();
        setShortLink(short.trim());
      } else {
        setShortLink(longUrl);
      }
    } catch (err) {
      console.warn("Shortener fallback", err);
      setShortLink(longUrl);
    } finally {
      setIsShortening(false);
    }
  };

  const handleGenerateLink = (e: React.FormEvent) => {
    e.preventDefault();
    triggerHaptic();
    const jsonStr = JSON.stringify(formData);
    const compressed = LZString.compressToEncodedURIComponent(jsonStr);
    const fullLink = `${window.location.origin}${window.location.pathname}#card=${compressed}`;
    setGeneratedLink(fullLink);
    shortenFullUrl(fullLink);
  };

  const activeDisplayLink = shortLink || generatedLink || window.location.href;

  const copyToClipboard = () => {
    triggerHaptic();
    navigator.clipboard.writeText(activeDisplayLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleAudio = () => {
    triggerHaptic();
    if (audioRef.current) {
      if (isMuted) audioRef.current.play().catch(() => {});
      else audioRef.current.pause();
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="w-full h-[100dvh] bg-black relative overflow-hidden font-sans select-none">
      
      {/* Background Music */}
      <audio
        ref={audioRef}
        autoPlay
        loop
        src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a81d11.mp3?filename=happy-birthday-110031.mp3"
      />

      {/* Top Bar Navigation */}
      <header className="fixed top-0 left-0 right-0 h-14 z-40 flex items-center justify-between px-4 bg-white/5 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <SparkleIcon className="w-4 h-4 text-[#FF2E93]" />
          <span>{isTemplateMode ? "2luv 3D Template" : `Wish for ${cardData.recipientName}`}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => { triggerHaptic(); setShowCreatorModal(true); }}
            className="px-3.5 py-1.5 rounded-full pink-purple-gradient text-white text-xs font-bold flex items-center gap-1.5 shadow-lg hover:scale-105 transition-transform"
          >
            <PlusCircle className="w-3.5 h-3.5" /> Personalize
          </button>
          
          <button
            onClick={toggleAudio}
            className="w-8 h-8 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-[#FF2E93]" />}
          </button>
        </div>
      </header>

      {/* Floating Demo Banner */}
      {isTemplateMode && (
        <div className="fixed top-14 left-0 right-0 z-35 flex justify-center px-4 py-1 pointer-events-none">
          <div className="px-4 py-1 rounded-full bg-[#FF2E93]/20 border border-[#FF2E93]/40 backdrop-blur-md text-[#FFEAA7] text-[11px] sm:text-xs text-center shadow-lg pointer-events-auto">
            💡 <strong>2luv Showcase:</strong> Tap <strong>"Personalize"</strong> above to generate your custom link & QR code!
          </div>
        </div>
      )}

      {/* Dynamic 3D Scene Viewport */}
      <div className="w-full h-full relative">
        <AnimatePresence mode="wait">
          {currentScene === 0 && (
            <motion.div key="portal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full">
              <LoginScene
                presetName={cardData.recipientName}
                presetDob={cardData.dob}
                onLoginSuccess={() => setCurrentScene(1)}
              />
            </motion.div>
          )}

          {currentScene === 1 && (
            <motion.div key="cake" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full">
              <CakeScene
                recipientName={cardData.recipientName}
                senderName={cardData.senderName}
                onNextPage={() => setCurrentScene(2)}
              />
            </motion.div>
          )}

          {currentScene === 2 && (
            <motion.div key="envelope" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full">
              <EnvelopeScene
                senderName={cardData.senderName}
                recipientName={cardData.recipientName}
                letters={cardData.letters}
                onNextPage={() => setCurrentScene(3)}
              />
            </motion.div>
          )}

          {currentScene === 3 && (
            <motion.div key="scrapbook" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full">
              <ScrapbookScene
                memories={cardData.memories}
                senderName={cardData.senderName}
                onNextPage={() => setCurrentScene(4)}
              />
            </motion.div>
          )}

          {currentScene === 4 && (
            <motion.div key="game" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full">
              <BalloonGameScene
                targetScore={5}
                onNextPage={() => setCurrentScene(1)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cyber-Glass Action Dock */}
      {currentScene > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
          <div className="px-4 py-2 rounded-full glass-panel border border-[#FF2E93]/40 shadow-[0_0_25px_rgba(255,46,147,0.3)] flex items-center gap-3">
            <button
              onClick={() => { triggerHaptic(); setCurrentScene(1); }}
              className="text-white hover:text-[#FF2E93] transition-colors"
              title="Restart"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4].map((stepIdx) => (
                <button
                  key={stepIdx}
                  onClick={() => { triggerHaptic(); setCurrentScene(stepIdx); }}
                  className={`h-2 rounded-full transition-all ${
                    currentScene === stepIdx
                      ? 'w-5 pink-purple-gradient shadow-[0_0_10px_#FF2E93]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Printable QR Code Modal */}
      {showQrModal && (
        <QrModal
          senderName={cardData.senderName}
          recipientName={cardData.recipientName}
          shareableUrl={activeDisplayLink}
          onClose={() => setShowQrModal(false)}
        />
      )}

      {/* Creator Studio Modal */}
      <AnimatePresence>
        {showCreatorModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-[#14141e] border border-white/15 rounded-3xl p-6 text-white space-y-4 shadow-2xl"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold font-display pink-purple-text">
                  ✨ Customize 2luv Portal
                </h3>
                <button onClick={() => setShowCreatorModal(false)} className="p-2 rounded-full bg-white/10 text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleGenerateLink} className="space-y-4 text-left">
                {/* Names */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Sender Name (From)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah"
                      value={formData.senderName}
                      onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Recipient Name (To)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex"
                      value={formData.recipientName}
                      onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white"
                    />
                  </div>
                </div>

                {/* Relationship */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Relationship Preset</label>
                  <select
                    value={formData.relationship}
                    onChange={(e) => handleRelationshipChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white"
                  >
                    <option value="best_friend">Best Friend 👯</option>
                    <option value="lover">Lover / Partner ❤️</option>
                    <option value="spouse">Husband / Wife 💍</option>
                    <option value="special_person">Special Person ✨</option>
                    <option value="friend">Friend 🤝</option>
                  </select>
                </div>

                {/* MULTI-PAGE UNLIMITED LETTERS SECTION */}
                <div className="space-y-3 border-t border-white/10 pt-3">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-[#FF2E93] flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-[#FF2E93]" /> Letter Pages ({formData.letters.length} Pages)
                    </label>
                    <button
                      type="button"
                      onClick={addLetterSlot}
                      className="px-2.5 py-1 rounded-lg bg-[#FF2E93] hover:bg-[#e0267e] text-[11px] font-bold"
                    >
                      + Add Letter Page
                    </button>
                  </div>

                  {formData.letters.map((letItem, idx) => (
                    <div key={letItem.id || idx} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                      <div className="flex justify-between text-xs text-slate-300 font-semibold">
                        <span>Letter Page #{idx + 1}</span>
                        {formData.letters.length > 1 && (
                          <button type="button" onClick={() => removeLetter(idx)} className="text-red-400 hover:text-red-300">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <input
                        type="text"
                        placeholder="Letter Page Title..."
                        value={letItem.title}
                        onChange={(e) => updateLetter(idx, 'title', e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/15 text-xs text-white"
                      />
                      <textarea
                        rows={5}
                        required
                        placeholder={`Write content for letter page #${idx + 1}...`}
                        value={letItem.content}
                        onChange={(e) => updateLetter(idx, 'content', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white leading-relaxed resize-y min-h-[120px]"
                      />
                    </div>
                  ))}
                </div>

                {/* UPLOAD IMAGES DIRECTLY FROM DEVICE FILES */}
                <div className="space-y-2 border-t border-white/10 pt-3">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-[#82ccdd] flex items-center gap-1">
                      <ImageIcon className="w-3.5 h-3.5 text-[#82ccdd]" /> Upload Photos From Device
                    </label>
                    <label className="px-2.5 py-1 rounded-lg bg-[#6c5ce7] text-[11px] font-bold cursor-pointer flex items-center gap-1 hover:bg-[#5b4bc4]">
                      <Upload className="w-3 h-3" /> Select Image Files
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleBatchPhotoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {formData.memories.map((mem, idx) => (
                    <div key={mem.id || idx} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                      <div className="flex justify-between text-xs text-slate-300 font-semibold">
                        <span>Photo #{idx + 1}</span>
                        {formData.memories.length > 1 && (
                          <button type="button" onClick={() => removeMemory(idx)} className="text-red-400 hover:text-red-300">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {mem.url ? (
                          <img src={mem.url} alt="preview" className="w-12 h-12 rounded-lg object-cover border border-white/20" />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-black/40 border border-dashed border-white/20 flex items-center justify-center text-slate-500">
                            <ImageIcon className="w-5 h-5" />
                          </div>
                        )}
                        <label className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-slate-300 cursor-pointer flex items-center justify-between hover:border-[#FF2E93]">
                          <span className="truncate">{mem.url ? "File Attached ✓" : "Choose Image File..."}</span>
                          <Upload className="w-3.5 h-3.5 text-slate-400" />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePhotoFileUpload(e, idx)}
                            className="hidden"
                          />
                        </label>
                      </div>

                      <input
                        type="text"
                        placeholder="Caption under photo..."
                        value={mem.caption}
                        onChange={(e) => updateMemory(idx, 'caption', e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/15 text-xs text-white"
                      />
                      <input
                        type="date"
                        value={mem.date}
                        onChange={(e) => updateMemory(idx, 'date', e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/15 text-xs text-white"
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={addMemorySlot}
                    className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-300 flex items-center justify-center gap-1 border border-white/10"
                  >
                    + Add Another Photo Slot
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isShortening}
                  className="w-full py-3.5 rounded-2xl pink-purple-gradient text-white text-xs font-bold shadow-lg flex items-center justify-center gap-1.5 hover:scale-[1.02] transition-transform"
                >
                  {isShortening ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Shortening Web Address...
                    </>
                  ) : (
                    <>
                      <Scissors className="w-4 h-4" /> Generate Link & QR Code 🚀
                    </>
                  )}
                </button>
              </form>

              {/* AUTOMATICALLY GENERATED LINK & INLINE QR CODE OUTPUT */}
              {generatedLink && (
                <div className="p-4 rounded-2xl bg-black/60 border border-emerald-400/50 space-y-3 text-left">
                  <div className="flex justify-between items-center">
                    <p className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <Scissors className="w-3.5 h-3.5 text-emerald-400" /> Short Web Address & QR Code Ready!
                    </p>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {activeDisplayLink.length} chars
                    </span>
                  </div>

                  {/* Web Address Input & Copy Button */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={activeDisplayLink}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-white/15 text-xs text-emerald-300 font-mono font-bold"
                    />
                    <button onClick={copyToClipboard} className="px-3 rounded-xl bg-[#6c5ce7] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#5b4bc4]">
                      {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* AUTOMATICALLY GENERATED QR CODE DISPLAY CARD */}
                  <div className="flex flex-col items-center justify-center bg-[#FAF0E6] p-4 rounded-2xl border-2 border-dashed border-amber-400 shadow-xl space-y-2 text-center my-2">
                    <QRCodeSVG
                      value={activeDisplayLink}
                      size={150}
                      level="H"
                      includeMargin={true}
                      fgColor="#2d3436"
                    />
                    <p className="text-[11px] font-extrabold text-stone-700 flex items-center justify-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-[#FF2E93] fill-[#FF2E93]" /> Scan with phone camera to open 3D portal
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`Check out your 2luv Birthday Surprise for ${formData.recipientName}! ✨ ${activeDisplayLink}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Share2 className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowQrModal(true)}
                      className="py-2.5 rounded-xl bg-[#7B2CBF] hover:bg-[#6a25a5] text-white text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Printer className="w-3.5 h-3.5" /> Print PDF Card
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
