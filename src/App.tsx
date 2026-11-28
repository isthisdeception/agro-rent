import { useCallback, useEffect, useMemo, useState } from 'react';
import { Tractor } from 'lucide-react';
import AddEquipmentModal from './components/AddEquipmentModal';
import BookingModal from './components/BookingModal';
import BookingsDrawer from './components/BookingsDrawer';
import EquipmentCard from './components/EquipmentCard';
import FilterBar from './components/FilterBar';
import KpiBar from './components/KpiBar';
import LoginScreen from './components/LoginScreen';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import { INITIAL_EQUIPMENT } from './data/equipment';
import type { Booking, Category, Equipment, User } from './types';
import { clearAllAgroRentStorage, loadState, saveState } from './utils/storage';

const STORAGE_KEYS = {
  USER: 'agrorent_user',
  EQUIPMENT: 'agrorent_equipment',
  BOOKINGS: 'agrorent_bookings',
} as const;

export default function App() {
  const [user, setUser] = useState<User | null>(() =>
    loadState<User | null>(STORAGE_KEYS.USER, null)
  );
  const [equipment, setEquipment] = useState<Equipment[]>(() =>
    loadState<Equipment[]>(STORAGE_KEYS.EQUIPMENT, INITIAL_EQUIPMENT)
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    loadState<Booking[]>(STORAGE_KEYS.BOOKINGS, [])
  );

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('সব');
  const [availableOnly, setAvailableOnly] = useState(false);

  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [isBookingsOpen, setIsBookingsOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    saveState(STORAGE_KEYS.USER, user);
  }, [user]);

  useEffect(() => {
    saveState(STORAGE_KEYS.EQUIPMENT, equipment);
  }, [equipment]);

  useEffect(() => {
    saveState(STORAGE_KEYS.BOOKINGS, bookings);
  }, [bookings]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const filteredEquipment = useMemo(() => {
    const query = search.trim().toLowerCase();
    return equipment.filter((item) => {
      if (category !== 'সব' && item.category !== category) {
        return false;
      }
      if (availableOnly && !item.available) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        item.name.toLowerCase().includes(query) ||
        item.district.toLowerCase().includes(query) ||
        item.owner.toLowerCase().includes(query)
      );
    });
  }, [equipment, search, category, availableOnly]);

  const kpiStats = useMemo(() => {
    const availableCount = equipment.filter((item) => item.available).length;
    const districtCount = new Set(
      equipment.map((item) => item.district.trim()).filter(Boolean)
    ).size;
    const totalSpent = bookings.reduce((sum, booking) => sum + booking.totalCost, 0);

    return {
      availableCount,
      totalCount: equipment.length,
      districtCount,
      totalSpent,
    };
  }, [equipment, bookings]);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    showToast(`স্বাগতম, ${loggedInUser.name}!`);
  };

  const handleLogout = () => {
    setSelectedEquipment(null);
    setIsBookingsOpen(false);
    setIsAddModalOpen(false);
    setUser(null);
    showToast('সফলভাবে লগআউট করা হয়েছে।');
  };

  const handleResetDemo = () => {
    clearAllAgroRentStorage();
    setEquipment(INITIAL_EQUIPMENT);
    setBookings([]);
    setSearch('');
    setCategory('সব');
    setAvailableOnly(false);
    setSelectedEquipment(null);
    setIsBookingsOpen(false);
    setIsAddModalOpen(false);
    if (user) {
      saveState(STORAGE_KEYS.USER, user);
    }
    showToast('ডেমো তথ্য সফলভাবে রিসেট করা হয়েছে।');
  };

  const handleConfirmBooking = (
    hours: number,
    withOperator: boolean,
    totalCost: number
  ) => {
    if (!selectedEquipment) return;

    const bookedAt = new Date().toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      equipmentId: selectedEquipment.id,
      equipmentName: selectedEquipment.name,
      district: selectedEquipment.district,
      hours,
      withOperator,
      totalCost,
      bookedAt,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setEquipment((prev) =>
      prev.map((item) =>
        item.id === selectedEquipment.id ? { ...item, available: false } : item
      )
    );

    const bookedName = selectedEquipment.name;
    setSelectedEquipment(null);
    showToast(`${bookedName} সফলভাবে বুকিং করা হয়েছে!`);
  };

  const handleCancelBooking = (bookingId: string, equipmentId: string) => {
    setBookings((prev) => prev.filter((booking) => booking.id !== bookingId));
    setEquipment((prev) =>
      prev.map((item) =>
        item.id === equipmentId ? { ...item, available: true } : item
      )
    );
    showToast('বুকিং বাতিল করা হয়েছে এবং যন্ত্রটি পুনরায় উন্মুক্ত হয়েছে।');
  };

  const handleAddEquipment = (
    newEq: Omit<Equipment, 'id' | 'rating' | 'available'>
  ) => {
    const created: Equipment = {
      ...newEq,
      id: `eq-${Date.now()}`,
      rating: 5.0,
      available: true,
    };
    setEquipment((prev) => [created, ...prev]);
    showToast(`"${created.name}" মার্কেটপ্লেসে যুক্ত করা হয়েছে!`);
  };

  const handleClearFilters = () => {
    setSearch('');
    setCategory('সব');
    setAvailableOnly(false);
  };

  if (!user) {
    return (
      <>
        <LoginScreen onLogin={handleLogin} />
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
      <Navbar
        user={user}
        bookingCount={bookings.length}
        onOpenBookings={() => setIsBookingsOpen(true)}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onResetDemo={handleResetDemo}
        onLogout={handleLogout}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <section className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              কৃষি যন্ত্রপাতি মার্কেটপ্লেস
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              আপনার এলাকার নির্ভরযোগ্য কৃষি যন্ত্র ঘণ্টাভিত্তিক ভাড়ায় বুকিং করুন
            </p>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-500">
            মোট প্রদর্শিত যন্ত্র: {filteredEquipment.length.toLocaleString('bn-BD')}টি
          </p>
        </section>

        <KpiBar
          availableCount={kpiStats.availableCount}
          totalCount={kpiStats.totalCount}
          districtCount={kpiStats.districtCount}
          totalSpent={kpiStats.totalSpent}
        />

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          availableOnly={availableOnly}
          onAvailableOnlyChange={setAvailableOnly}
        />

        {filteredEquipment.length === 0 ? (
          <section className="bg-white border border-slate-200 rounded-xl p-8 sm:p-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-[#EEF4F1] text-[#154131] flex items-center justify-center mx-auto mb-3.5">
              <Tractor className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              কোনো যন্ত্র খুঁজে পাওয়া যায়নি
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-md mx-auto">
              আপনার নির্বাচিত ধরন বা অনুসন্ধানের সাথে মিল রয়েছে এমন কোনো কৃষি যন্ত্র বর্তমানে নেই।
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-4 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#154131] hover:bg-[#1D5440] text-white text-sm font-medium transition-colors"
            >
              সব ফিল্টার মুছুন
            </button>
          </section>
        ) : (
          <section
            aria-label="কৃষি যন্ত্রের তালিকা"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {filteredEquipment.map((item) => (
              <EquipmentCard
                key={item.id}
                item={item}
                onSelect={(selected) => setSelectedEquipment(selected)}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>অ্যাগ্রোরেন্ট — বাংলাদেশের কৃষকদের আধুনিক যন্ত্রপাতি শেয়ারিং প্ল্যাটফর্ম</p>
          <p>সর্বস্বত্ব সংরক্ষিত</p>
        </div>
      </footer>

      {selectedEquipment && (
        <BookingModal
          item={selectedEquipment}
          onClose={() => setSelectedEquipment(null)}
          onConfirm={handleConfirmBooking}
        />
      )}

      <BookingsDrawer
        isOpen={isBookingsOpen}
        bookings={bookings}
        onClose={() => setIsBookingsOpen(false)}
        onCancelBooking={handleCancelBooking}
      />

      <AddEquipmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddEquipment}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
