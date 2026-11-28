import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

/**
 * ব্যবহারকারীর জন্য সংক্ষিপ্ত সফলতা বা তথ্যমূলক বিজ্ঞপ্তি টোস্ট।
 */
export default function Toast({ message, onClose }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-50 max-w-[calc(100vw-2rem)]"
    >
      <div className="bg-[#154131] text-white border border-[#1D5440] shadow-lg rounded-full px-4 py-2.5 flex items-center gap-2.5 text-sm font-medium">
        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-200" aria-hidden="true" />
        <span className="leading-snug break-words">{message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="বিজ্ঞপ্তি বন্ধ করুন"
          className="ml-1 p-1 rounded-full text-emerald-100 hover:text-white hover:bg-[#1D5440] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
