import React, { useEffect, useState } from 'react';
import { Clock, MapPin, UserCheck, X } from 'lucide-react';
import type { Equipment } from '../types';

interface BookingModalProps {
  item: Equipment;
  onClose: () => void;
  onConfirm: (hours: number, withOperator: boolean, totalCost: number) => void;
}

const formatBn = (value: number): string => value.toLocaleString('bn-BD');

/**
 * যন্ত্রপাতি ভাড়ার সময় ও অপারেটর নির্বাচন করে বুকিং নিশ্চিত করার মডাল।
 */
export default function BookingModal({
  item,
  onClose,
  onConfirm,
}: BookingModalProps) {
  const [hours, setHours] = useState<number>(3);
  const [withOperator, setWithOperator] = useState<boolean>(false);

  const baseCost = item.ratePerHour * hours;
  const operatorCost = withOperator ? item.operatorFee : 0;
  const totalCost = baseCost + operatorCost;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onConfirm(hours, withOperator, totalCost);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-lg">
        {/* হেডার */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-200">
          <div className="min-w-0">
            <span className="inline-block text-xs font-medium text-[#154131] bg-[#EEF4F1] px-2.5 py-0.5 rounded-full mb-1.5">
              {item.category}
            </span>
            <h2
              id="booking-modal-title"
              className="text-lg font-bold text-slate-900 leading-snug break-words"
            >
              {item.name}
            </h2>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.district}</span>
              <span className="text-slate-300" aria-hidden="true">•</span>
              <span className="truncate">মালিক: {item.owner}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ফর্ম কন্টেন্ট */}
        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* ঘণ্টা নির্বাচন */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="booking-hours-slider"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-900"
              >
                <Clock className="w-4 h-4 text-[#154131]" aria-hidden="true" />
                <span>ভাড়ার সময়কাল</span>
              </label>
              <span className="text-sm font-bold text-[#154131] bg-[#EEF4F1] px-3 py-1 rounded-lg">
                {formatBn(hours)} ঘণ্টা
              </span>
            </div>

            <input
              id="booking-hours-slider"
              type="range"
              min={1}
              max={12}
              step={1}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              aria-label="ভাড়ার সময়কাল ঘণ্টায়"
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#154131]"
            />

            <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
              <span>{formatBn(1)} ঘণ্টা</span>
              <span>{formatBn(6)} ঘণ্টা</span>
              <span>{formatBn(12)} ঘণ্টা</span>
            </div>
          </div>

          {/* অপারেটর চেকবক্স */}
          <label
            htmlFor="with-operator-checkbox"
            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
              withOperator
                ? 'border-[#154131] bg-[#EEF4F1]'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <input
              id="with-operator-checkbox"
              type="checkbox"
              checked={withOperator}
              onChange={(e) => setWithOperator(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#154131] cursor-pointer shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <UserCheck className="w-4 h-4 text-[#154131] shrink-0" aria-hidden="true" />
                  <span>দক্ষ অপারেটর সহ</span>
                </span>
                <span className="text-sm font-semibold text-[#154131] shrink-0">
                  + ৳{formatBn(item.operatorFee)}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                যন্ত্রটি নিরাপদে পরিচালনার জন্য অভিজ্ঞ অপারেটর যুক্ত করুন
              </p>
            </div>
          </label>

          {/* খরচের বিস্তারিত হিসাব */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-xl p-4 space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-500">
              খরচের সম্ভাব্য হিসাব
            </h3>

            <div className="flex items-center justify-between text-sm text-slate-700">
              <span>
                মূল ভাড়া (৳{formatBn(item.ratePerHour)} × {formatBn(hours)} ঘণ্টা)
              </span>
              <span className="font-medium text-slate-900">
                ৳{formatBn(baseCost)}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm text-slate-700">
              <span>অপারেটর ফি</span>
              <span className="font-medium text-slate-900">
                ৳{formatBn(operatorCost)}
              </span>
            </div>

            <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">
                মোট সম্ভাব্য খরচ
              </span>
              <span className="text-lg font-bold text-[#154131]">
                ৳{formatBn(totalCost)}
              </span>
            </div>
          </div>

          {/* ফুটার বাটন */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              বাতিল
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#154131] hover:bg-[#1D5440] text-sm font-semibold text-white transition-colors"
            >
              বুকিং নিশ্চিত করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
