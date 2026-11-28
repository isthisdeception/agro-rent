import { useEffect } from 'react';
import { X, MapPin, Clock, ClipboardList, UserCheck, Trash2 } from 'lucide-react';
import type { Booking } from '../types';

interface BookingsDrawerProps {
  isOpen: boolean;
  bookings: Booking[];
  onClose: () => void;
  onCancelBooking: (bookingId: string, equipmentId: string) => void;
}

export default function BookingsDrawer({
  isOpen,
  bookings,
  onClose,
  onCancelBooking,
}: BookingsDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalSpend = bookings.reduce((sum, booking) => sum + booking.totalCost, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookings-drawer-title"
      onClick={onClose}
    >
      <div
        className="bg-white border-l border-slate-200 max-w-md w-full h-full flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <h2
              id="bookings-drawer-title"
              className="text-lg font-semibold text-slate-900 truncate"
            >
              আমার বুকিং সমূহ
            </h2>
            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EEF4F1] text-[#154131] border border-slate-200 shrink-0">
              {bookings.length.toLocaleString('bn-BD')}টি
            </span>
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

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {bookings.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#EEF4F1] text-[#154131] flex items-center justify-center mb-4 border border-slate-200">
                <ClipboardList className="w-7 h-7" />
              </div>
              <p className="text-base font-semibold text-slate-900 mb-1.5">
                এখনো কোনো যন্ত্র বুকিং করা হয়নি
              </p>
              <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
                মার্কেটপ্লেস থেকে প্রয়োজনীয় কৃষি যন্ত্র নির্বাচন করে বুকিং করুন।
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {bookings.map((booking) => (
                <li
                  key={booking.id}
                  className="border border-slate-200 rounded-xl p-4 bg-[#FAF9F6]"
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <h3 className="text-base font-semibold text-slate-900 leading-snug break-words">
                      {booking.equipmentName}
                    </h3>
                    <span className="text-base font-bold text-[#154131] whitespace-nowrap shrink-0">
                      ৳{booking.totalCost.toLocaleString('bn-BD')}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-sm text-slate-600 mb-3.5">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                      <span className="truncate">{booking.district}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>
                        {booking.hours.toLocaleString('bn-BD')} ঘণ্টা • {booking.bookedAt}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>
                        {booking.withOperator ? 'অপারেটর সহ' : 'অপারেটর ছাড়া'}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onCancelBooking(booking.id, booking.equipmentId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-700 bg-white border border-rose-200 hover:bg-rose-50 hover:border-rose-300 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>বুকিং বাতিল করুন</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {bookings.length > 0 && (
          <div className="border-t border-slate-200 bg-white px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-600">মোট বুকিং খরচ</p>
                <p className="text-xs text-slate-500">
                  সর্বমোট {bookings.length.toLocaleString('bn-BD')}টি সক্রিয় বুকিং
                </p>
              </div>
              <p className="text-xl font-bold text-[#154131] whitespace-nowrap">
                ৳{totalSpend.toLocaleString('bn-BD')}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
