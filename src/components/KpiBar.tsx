import type { LucideIcon } from 'lucide-react';
import { CheckCircle2, MapPin, Wallet } from 'lucide-react';

interface KpiBarProps {
  availableCount: number;
  totalCount: number;
  districtCount: number;
  totalSpent: number;
}

interface KpiItem {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
}

export default function KpiBar({
  availableCount,
  totalCount,
  districtCount,
  totalSpent,
}: KpiBarProps) {
  const items: KpiItem[] = [
    {
      id: 'available',
      label: 'ভাড়ার জন্য প্রস্তুত',
      value: `${availableCount.toLocaleString('bn-BD')} / ${totalCount.toLocaleString('bn-BD')} টি যন্ত্র`,
      icon: CheckCircle2,
    },
    {
      id: 'districts',
      label: 'সক্রিয় জেলা',
      value: `${districtCount.toLocaleString('bn-BD')} টি জেলা`,
      icon: MapPin,
    },
    {
      id: 'spent',
      label: 'মোট বুকিং খরচ',
      value: `৳${totalSpent.toLocaleString('bn-BD')}`,
      icon: Wallet,
    },
  ];

  return (
    <section aria-label="মূল পরিসংখ্যান" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map(({ id, label, value, icon: Icon }) => (
        <div
          key={id}
          className="flex items-center gap-4 rounded-xl border border-slate-200 bg-[#FFFFFF] p-4 sm:p-5"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EEF4F1] text-[#154131]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-500 sm:text-sm">
              {label}
            </p>
            <p className="mt-0.5 truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {value}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
