import { Search, X } from 'lucide-react';
import type { Category } from '../types';

interface FilterBarProps {
  search: string;
  onSearchChange: (v: string) => void;
  category: Category;
  onCategoryChange: (c: Category) => void;
  availableOnly: boolean;
  onAvailableOnlyChange: (v: boolean) => void;
}

const CATEGORIES: Category[] = ['সব', 'জমি চাষ', 'ফসল কাটা', 'সেচ', 'স্প্রে'];

export default function FilterBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  availableOnly,
  onAvailableOnlyChange,
}: FilterBarProps) {
  return (
    <section
      aria-label="যন্ত্র অনুসন্ধান ও ফিল্টার"
      className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 space-y-3.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <label htmlFor="equipment-search" className="sr-only">
            যন্ত্রের নাম, জেলা বা মালিক খুঁজুন
          </label>
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="equipment-search"
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="যন্ত্রের নাম, জেলা বা মালিক খুঁজুন..."
            className="w-full pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-[#FAF9F6] border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#154131] focus:ring-1 focus:ring-[#154131] transition-colors"
          />
          {search.length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="অনুসন্ধান মুছুন"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={availableOnly}
          onClick={() => onAvailableOnlyChange(!availableOnly)}
          className={`inline-flex items-center justify-between sm:justify-start gap-2.5 px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer shrink-0 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#154131] focus-visible:ring-offset-1 ${
            availableOnly
              ? 'bg-[#EEF4F1] border-[#154131]/30 text-[#154131]'
              : 'bg-[#FAF9F6] border-slate-200 text-slate-700 hover:bg-[#EEF4F1]'
          }`}
        >
          <span>শুধুমাত্র খালি যন্ত্র</span>
          <span
            aria-hidden="true"
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
              availableOnly ? 'bg-[#154131]' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                availableOnly ? 'translate-x-[18px]' : 'translate-x-1'
              }`}
            />
          </span>
        </button>
      </div>

      <div
        role="group"
        aria-label="যন্ত্রের ধরন নির্বাচন"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar"
      >
        {CATEGORIES.map((item) => {
          const isActive = category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(item)}
              className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full border text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#154131] focus-visible:ring-offset-1 ${
                isActive
                  ? 'bg-[#154131] border-[#154131] text-white hover:bg-[#1D5440]'
                  : 'bg-[#FAF9F6] border-slate-200 text-slate-700 hover:bg-[#EEF4F1] hover:text-[#154131]'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </section>
  );
}
