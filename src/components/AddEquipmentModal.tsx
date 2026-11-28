import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Category, Equipment } from '../types';

type EquipmentCategory = Exclude<Category, 'সব'>;

interface AddEquipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (eq: Omit<Equipment, 'id' | 'rating' | 'available'>) => void;
}

const CATEGORIES: EquipmentCategory[] = [
  'জমি চাষ',
  'ফসল কাটা',
  'সেচ',
  'স্প্রে',
];

interface FormErrors {
  name?: string;
  category?: string;
  district?: string;
  owner?: string;
  ratePerHour?: string;
  operatorFee?: string;
  specs?: string;
}

export default function AddEquipmentModal({
  isOpen,
  onClose,
  onAdd,
}: AddEquipmentModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<EquipmentCategory>('জমি চাষ');
  const [district, setDistrict] = useState('');
  const [owner, setOwner] = useState('');
  const [ratePerHour, setRatePerHour] = useState('');
  const [operatorFee, setOperatorFee] = useState('');
  const [specs, setSpecs] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const resetForm = () => {
    setName('');
    setCategory('জমি চাষ');
    setDistrict('');
    setOwner('');
    setRatePerHour('');
    setOperatorFee('');
    setSpecs('');
    setErrors({});
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'অনুগ্রহ করে যন্ত্রের নাম লিখুন।';
    }
    if (!CATEGORIES.includes(category)) {
      nextErrors.category = 'অনুগ্রহ করে যন্ত্রের ধরন নির্বাচন করুন।';
    }
    if (!district.trim()) {
      nextErrors.district = 'অনুগ্রহ করে জেলার নাম লিখুন।';
    }
    if (!owner.trim()) {
      nextErrors.owner = 'অনুগ্রহ করে মালিকের নাম লিখুন।';
    }

    const parsedRate = Number(ratePerHour);
    if (ratePerHour.trim() === '' || Number.isNaN(parsedRate) || parsedRate <= 0) {
      nextErrors.ratePerHour = 'ঘণ্টাপ্রতি ভাড়া অবশ্যই শূন্যের চেয়ে বেশি হতে হবে।';
    }

    const parsedFee = Number(operatorFee);
    if (operatorFee.trim() === '' || Number.isNaN(parsedFee) || parsedFee < 0) {
      nextErrors.operatorFee = 'অপারেটর ফি শূন্য বা তার চেয়ে বেশি হতে হবে।';
    }

    if (!specs.trim()) {
      nextErrors.specs = 'অনুগ্রহ করে যন্ত্রের সংক্ষিপ্ত বিবরণ লিখুন।';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    onAdd({
      name: name.trim(),
      category,
      district: district.trim(),
      owner: owner.trim(),
      ratePerHour: Number(ratePerHour),
      operatorFee: Number(operatorFee),
      specs: specs.trim(),
    });

    resetForm();
    onClose();
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  const inputBaseClass =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#154131] focus:outline-none focus:ring-2 focus:ring-[#154131]/15 transition-colors';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-equipment-modal-title"
      onClick={handleClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <h2
            id="add-equipment-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            নতুন কৃষি যন্ত্র যোগ করুন
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="বন্ধ করুন"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5 sm:p-6">
          <div>
            <label
              htmlFor="eq-name"
              className="mb-1.5 block text-sm font-medium text-slate-800"
            >
              যন্ত্রের নাম
            </label>
            <input
              id="eq-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="যেমন: মাহিন্দ্রা ৫৭৫ ডিআই ট্রাক্টর"
              className={inputBaseClass}
            />
            {errors.name && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="eq-category"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                ধরন
              </label>
              <select
                id="eq-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as EquipmentCategory);
                  if (errors.category)
                    setErrors((prev) => ({ ...prev, category: undefined }));
                }}
                className={inputBaseClass}
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="eq-district"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                জেলা
              </label>
              <input
                id="eq-district"
                type="text"
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  if (errors.district)
                    setErrors((prev) => ({ ...prev, district: undefined }));
                }}
                placeholder="যেমন: বগুড়া"
                className={inputBaseClass}
              />
              {errors.district && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.district}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="eq-owner"
              className="mb-1.5 block text-sm font-medium text-slate-800"
            >
              মালিকের নাম
            </label>
            <input
              id="eq-owner"
              type="text"
              value={owner}
              onChange={(e) => {
                setOwner(e.target.value);
                if (errors.owner) setErrors((prev) => ({ ...prev, owner: undefined }));
              }}
              placeholder="যেমন: মো. রফিকুল ইসলাম"
              className={inputBaseClass}
            />
            {errors.owner && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.owner}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="eq-rate"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                ঘণ্টাপ্রতি ভাড়া (৳)
              </label>
              <input
                id="eq-rate"
                type="number"
                min={1}
                step="any"
                value={ratePerHour}
                onChange={(e) => {
                  setRatePerHour(e.target.value);
                  if (errors.ratePerHour)
                    setErrors((prev) => ({ ...prev, ratePerHour: undefined }));
                }}
                placeholder="যেমন: ১২০০"
                className={inputBaseClass}
              />
              {errors.ratePerHour && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.ratePerHour}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="eq-operator-fee"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                অপারেটর ফি (৳)
              </label>
              <input
                id="eq-operator-fee"
                type="number"
                min={0}
                step="any"
                value={operatorFee}
                onChange={(e) => {
                  setOperatorFee(e.target.value);
                  if (errors.operatorFee)
                    setErrors((prev) => ({ ...prev, operatorFee: undefined }));
                }}
                placeholder="যেমন: ৩০০"
                className={inputBaseClass}
              />
              {errors.operatorFee && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.operatorFee}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="eq-specs"
              className="mb-1.5 block text-sm font-medium text-slate-800"
            >
              বিবরণ
            </label>
            <textarea
              id="eq-specs"
              rows={3}
              value={specs}
              onChange={(e) => {
                setSpecs(e.target.value);
                if (errors.specs) setErrors((prev) => ({ ...prev, specs: undefined }));
              }}
              placeholder="যন্ত্রের ক্ষমতা, কাজের ধরন ও বিশেষ সুবিধা লিখুন"
              className={`${inputBaseClass} resize-none`}
            />
            {errors.specs && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.specs}</p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-2.5 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              বাতিল
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto rounded-xl bg-[#154131] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D5440] transition-colors"
            >
              যন্ত্র যুক্ত করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
