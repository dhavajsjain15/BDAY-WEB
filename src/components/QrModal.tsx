import { QRCodeSVG } from 'qrcode.react';
import { Printer, X, Sparkles, Heart } from 'lucide-react';

interface QrModalProps {
  senderName: string;
  recipientName: string;
  shareableUrl: string;
  onClose: () => void;
}

export default function QrModal({ senderName, recipientName, shareableUrl, onClose }: QrModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#FAF0E6] text-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-[#FFEAA7] relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Printable Physical Card Mockup Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FF2E93]/15 text-[#FF2E93] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Printable Physical Gift Card
          </div>
          <h2 className="text-2xl font-extrabold text-[#7B2CBF] font-display">
            A Special Birthday Delivery
          </h2>
          <p className="text-xs text-stone-500 font-semibold">
            For <strong className="text-[#FF2E93]">{recipientName}</strong> from <strong className="text-[#7B2CBF]">{senderName}</strong>
          </p>
        </div>

        {/* QR Code SVG Display */}
        <div className="flex flex-col items-center justify-center bg-white p-6 rounded-2xl border-2 border-dashed border-amber-300 shadow-md space-y-3">
          <QRCodeSVG
            value={shareableUrl}
            size={180}
            level="H"
            includeMargin={true}
            fgColor="#2d3436"
          />
          <p className="text-xs text-stone-500 font-bold flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 text-[#FF2E93] fill-[#FF2E93]" /> Scan with any phone camera to unlock 3D portal
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="w-full py-3.5 rounded-2xl bg-[#7B2CBF] hover:bg-[#6a25a5] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
          >
            <Printer className="w-4 h-4" /> Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
}
