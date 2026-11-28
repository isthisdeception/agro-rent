import React, { useState } from 'react';
import { Tractor, Phone, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import type { User } from '../types';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

const DEMO_MOBILE = '01711000000';
const DEMO_PASSWORD = '123456';

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleAutofill = () => {
    setMobile(DEMO_MOBILE);
    setPassword(DEMO_PASSWORD);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedMobile = mobile.trim();
    if (!trimmedMobile || !password) {
      setError('অনুগ্রহ করে মোবাইল নম্বর ও পাসওয়ার্ড উভয়ই লিখুন।');
      return;
    }

    if (trimmedMobile === DEMO_MOBILE && password === DEMO_PASSWORD) {
      setError('');
      onLogin({
        name: 'মোঃ করিম মিয়া',
        role: 'কৃষক, বগুড়া',
        mobile: DEMO_MOBILE,
      });
      return;
    }

    setError('সঠিক মোবাইল নম্বর বা পাসওয়ার্ড দিন। নিচের ডেমো তথ্য ব্যবহার করতে পারেন।');
  };

  return (
    <main className="min-h-screen w-full bg-[#FAF9F6] text-slate-900 flex items-center justify-center px-4 py-8 sm:px-6">
      <section
        aria-labelledby="login-brand-heading"
        className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8"
      >
        <header className="flex flex-col items-center text-center mb-7">
          <div className="w-12 h-12 rounded-xl bg-[#EEF4F1] border border-[#154131]/15 flex items-center justify-center mb-3.5">
            <Tractor className="w-6 h-6 text-[#154131]" aria-hidden="true" />
          </div>
          <h1
            id="login-brand-heading"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            অ্যাগ্রোরেন্ট
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            কৃষি যন্ত্রপাতি ভাড়া হাব
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="login-mobile"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              মোবাইল নম্বর
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </span>
              <input
                id="login-mobile"
                name="mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  if (error) setError('');
                }}
                placeholder="01711000000"
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#154131] focus:ring-2 focus:ring-[#154131]/15 transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              পাসওয়ার্ড
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Lock className="w-4 h-4" aria-hidden="true" />
              </span>
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••••"
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#154131] focus:ring-2 focus:ring-[#154131]/15 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখুন'}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-700"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#154131] hover:bg-[#1D5440] active:bg-[#123729] text-white font-semibold text-sm py-2.5 px-4 transition-colors focus:outline-none focus:ring-2 focus:ring-[#154131]/30 cursor-pointer"
          >
            লগইন করুন
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-slate-200 bg-[#FAF9F6] p-4">
          <div className="flex flex-col gap-1 text-xs sm:text-sm text-slate-600">
            <p className="font-medium text-slate-800 mb-0.5">ডেমো লগইন তথ্য</p>
            <p>
              মোবাইল নম্বর:{' '}
              <span className="font-semibold text-slate-900 select-all">
                01711000000
              </span>
            </p>
            <p>
              পাসওয়ার্ড:{' '}
              <span className="font-semibold text-slate-900 select-all">
                123456
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleAutofill}
            className="mt-3 w-full rounded-lg border border-[#154131]/25 bg-[#EEF4F1] hover:bg-[#e1ece6] text-[#154131] font-medium text-xs sm:text-sm py-2 px-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[#154131]/20 cursor-pointer"
          >
            ডেমো তথ্য পূরণ করুন
          </button>
        </div>
      </section>
    </main>
  );
}
