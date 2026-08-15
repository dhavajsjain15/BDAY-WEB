import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Compass, Crown, Utensils, X, Copy, Check } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';

export const GiftRevealModal: React.FC = () => {
  const { openedGift, closeGift, friendName } = useBirthday();
  const [copied, setCopied] = React.useState(false);

  if (!openedGift) return null;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown':
        return <Crown className="w-8 h-8 text-amber-400" />;
      case 'Utensils':
        return <Utensils className="w-8 h-8 text-amber-400" />;
      case 'Compass':
        return <Compass className="w-8 h-8 text-amber-400" />;
      default:
        return <Award className="w-8 h-8 text-amber-400" />;
    }
  };

  const copyCoupon = () => {
    if (openedGift.couponCode) {
      navigator.clipboard.writeText(openedGift.couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-slate-900 border border-amber-500/40 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-5 text-center overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={closeGift}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Icon Badge */}
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-lg shadow-amber-500/20">
            {getIcon(openedGift.iconName)}
          </div>

          {/* Header */}
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Surprise Gift Unlocked!
            </span>
            <h3 className="text-2xl font-black text-slate-100">{openedGift.title}</h3>
            <p className="text-xs font-semibold text-slate-400">{openedGift.subtitle}</p>
          </div>

          {/* Content Box */}
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-white/10 text-slate-200 text-sm leading-relaxed">
            "{openedGift.content}"
          </div>

          {/* Coupon Code Section */}
          {openedGift.couponCode && (
            <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/20 to-pink-500/20 border border-amber-500/30 flex items-center justify-between">
              <div className="text-left">
                <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wide block">
                  Voucher Code for {friendName}
                </span>
                <span className="font-mono font-bold text-sm text-white">
                  {openedGift.couponCode}
                </span>
              </div>
              <button
                onClick={copyCoupon}
                className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-all flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          )}

          <button
            onClick={closeGift}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold text-white text-sm shadow-xl hover:opacity-95 transition-all"
          >
            Claim Gift & Continue Party 🎉
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
