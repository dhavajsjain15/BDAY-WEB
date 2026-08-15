import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Heart, Plus, Sparkles } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';

export const MemoryGallery: React.FC = () => {
  const { memories, addMemory, friendName } = useBirthday();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;
    addMemory({
      title: newTitle,
      date: `Memory #${memories.length + 1}`,
      description: newDesc,
      imageUrl: newUrl || 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
      tag: 'Special Memory'
    });
    setNewTitle('');
    setNewDesc('');
    setNewUrl('');
    setShowAddForm(false);
    setCurrentIndex(0);
  };

  const currentMem = memories[currentIndex];

  return (
    <section className="relative z-10 py-16 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-bold uppercase tracking-wider">
          <Camera className="w-3.5 h-3.5" />
          <span>Memories & Moments</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-100">
          Our Favorite Memories Together 📸
        </h2>
        <p className="text-sm text-slate-400">
          Swipable polaroid memories celebrating your bond with {friendName}.
        </p>
      </div>

      {/* Polaroid Card Display */}
      <div className="relative flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {currentMem && (
            <motion.div
              key={currentMem.id}
              initial={{ rotate: -5, scale: 0.9, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 5, scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-md bg-slate-900 border border-white/20 p-5 rounded-3xl shadow-2xl space-y-4 backdrop-blur-xl"
            >
              {/* Photo Container */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 border border-white/10 group">
                <img
                  src={currentMem.imageUrl}
                  alt={currentMem.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-bold text-amber-300 border border-amber-500/30">
                  {currentMem.tag}
                </div>
              </div>

              {/* Memory Details */}
              <div className="space-y-1.5 px-1">
                <div className="flex items-center justify-between text-xs text-pink-400 font-semibold">
                  <span>{currentMem.date}</span>
                  <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-100">{currentMem.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{currentMem.description}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={prevCard}
            className="p-3 rounded-full bg-slate-800 border border-white/10 text-slate-200 hover:bg-pink-500 hover:text-white transition-all shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <span className="text-xs font-bold text-slate-400">
            {currentIndex + 1} / {memories.length}
          </span>

          <button
            onClick={nextCard}
            className="p-3 rounded-full bg-slate-800 border border-white/10 text-slate-200 hover:bg-pink-500 hover:text-white transition-all shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="ml-4 px-4 py-2 rounded-xl bg-pink-500/20 border border-pink-500/40 text-pink-300 text-xs font-bold hover:bg-pink-500 hover:text-white transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Memory</span>
          </button>
        </div>

        {/* Add Memory Modal Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddSubmit}
            className="mt-6 w-full max-w-md bg-slate-900/90 border border-pink-500/30 p-5 rounded-2xl space-y-3 backdrop-blur-xl shadow-2xl text-left"
          >
            <h4 className="text-sm font-bold text-pink-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Add a New Shared Memory
            </h4>
            <input
              type="text"
              placeholder="Memory Title (e.g. Goa Trip 2025)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-pink-500"
              required
            />
            <textarea
              placeholder="What made this moment special?"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-pink-500"
              required
            />
            <input
              type="url"
              placeholder="Image URL (optional)"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-pink-500"
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-xs font-bold text-white shadow-md"
              >
                Save Memory
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
