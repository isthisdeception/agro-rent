import { CalendarCheck, LogOut, Plus, RotateCcw, Tractor } from 'lucide-react';
import type { User } from '../types';

interface NavbarProps {
  user: User;
  bookingCount: number;
  onOpenBookings: () => void;
  onOpenAddModal: () => void;
  onResetDemo: () => void;
  onLogout: () => void;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

function toBengaliNumber(value: number): string {
  return String(Math.max(0, value)).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export default function Navbar({
  user,
  bookingCount,
  onOpenBookings,
  onOpenAddModal,
  onResetDemo,
  onLogout,
}: NavbarProps) {
  const formattedCount = toBengaliNumber(bookingCount);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 py-2.5 md:h-16 md:py-0">
          {/* ব্র্যান্ড ও ব্যবহারকারীর পরিচিতি */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#EEF4F1] text-[#154131] flex items-center justify-center shrink-0 border border-[#154131]/10"
              aria-hidden="true"
            >
              <Tractor className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-base sm:text-lg font-bold tracking-tight text-slate-900 leading-tight truncate">
                অ্যাগ্রোরেন্ট
              </p>
              <p className="text-xs text-slate-500 truncate">
                {user.name} • {user.role}
              </p>
            </div>
          </div>

          {/* মোবাইল উপরের সারি: রিসেট ও লগআউট */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onResetDemo}
              aria-label="ডেমো তথ্য রিসেট করুন"
              className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>রিসেট</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              aria-label="অ্যাকাউন্ট থেকে লগআউট করুন"
              className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>লগআউট</span>
            </button>
          </div>

          {/* ডেস্কটপ ও ট্যাবলেট নেভিগেশন বাটন */}
          <nav
            aria-label="প্রধান নেভিগেশন"
            className="hidden md:flex items-center gap-2 shrink-0"
          >
            <button
              type="button"
              onClick={onOpenAddModal}
              aria-label="নতুন যন্ত্র যোগ করুন"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#154131] hover:bg-[#1D5440] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>নতুন যন্ত্র যোগ</span>
            </button>

            <button
              type="button"
              onClick={onOpenBookings}
              aria-label={`আমার বুকিং তালিকা, মোট ${formattedCount}টি`}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#154131] shrink-0" aria-hidden="true" />
              <span>আমার বুকিং</span>
              <span className="inline-flex items-center justify-center min-w-[1.375rem] h-5 px-1.5 rounded-full bg-[#EEF4F1] text-[#154131] text-xs font-semibold">
                {formattedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onResetDemo}
              aria-label="ডেমো তথ্য রিসেট করুন"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>রিসেট</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              aria-label="অ্যাকাউন্ট থেকে লগআউট করুন"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>লগআউট</span>
            </button>
          </nav>
        </div>

        {/* মোবাইল দ্বিতীয় সারি: নতুন যন্ত্র যোগ ও আমার বুকিং */}
        <nav
          aria-label="মোবাইল দ্রুত নেভিগেশন"
          className="grid grid-cols-2 gap-2 pb-2.5 md:hidden"
        >
          <button
            type="button"
            onClick={onOpenAddModal}
            aria-label="নতুন যন্ত্র যোগ করুন"
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#154131] hover:bg-[#1D5440] text-white text-xs font-medium transition-colors cursor-pointer min-w-0"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">নতুন যন্ত্র যোগ</span>
          </button>

          <button
            type="button"
            onClick={onOpenBookings}
            aria-label={`আমার বুকিং তালিকা, মোট ${formattedCount}টি`}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors cursor-pointer min-w-0"
          >
            <CalendarCheck className="w-4 h-4 text-[#154131] shrink-0" aria-hidden="true" />
            <span className="truncate">আমার বুকিং</span>
            <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-[#EEF4F1] text-[#154131] text-xs font-semibold shrink-0">
              {formattedCount}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
