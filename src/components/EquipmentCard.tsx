import { MapPin, Star, User } from 'lucide-react';
import type { Equipment } from '../types';

interface EquipmentCardProps {
  item: Equipment;
  onSelect: (item: Equipment) => void;
}

export default function EquipmentCard({ item, onSelect }: EquipmentCardProps) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between transition-all duration-150 hover:border-slate-300 hover:shadow-sm">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="bg-[#EEF4F1] text-[#154131] text-xs font-medium px-2.5 py-1 rounded-md">
            {item.category}
          </span>

          {item.available ? (
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-medium px-2.5 py-1 rounded-full">
              ভাড়ার জন্য প্রস্তুত
            </span>
          ) : (
            <span className="bg-amber-50 text-amber-800 border border-amber-200 text-xs font-medium px-2.5 py-1 rounded-full">
              বুকড
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-1.5">
          {item.name}
        </h3>

        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
          {item.specs}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.district}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 min-w-0">
            <User className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.owner}</span>
          </span>

          <span
            className="inline-flex items-center gap-1 font-medium text-slate-800"
            aria-label={`রেটিং ${item.rating.toLocaleString('bn-BD')}`}
          >
            <Star
              className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0"
              aria-hidden="true"
            />
            <span>{item.rating.toLocaleString('bn-BD')}</span>
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 mt-4">
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-bold text-slate-900">
            ৳{item.ratePerHour.toLocaleString('bn-BD')}
          </span>
          <span className="text-xs text-slate-500">/ঘণ্টা</span>
        </div>

        <button
          type="button"
          disabled={!item.available}
          onClick={() => onSelect(item)}
          aria-label={`${item.name} - ভাড়া হিসাব ও বুকিং`}
          className={
            item.available
              ? 'px-4 py-2 rounded-lg text-sm font-medium bg-[#154131] hover:bg-[#1D5440] text-white transition-colors cursor-pointer'
              : 'px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
          }
        >
          ভাড়া হিসাব ও বুকিং
        </button>
      </div>
    </article>
  );
}
