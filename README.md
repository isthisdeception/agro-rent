# অ্যাগ্রোরেন্ট (AgroRent)

[![CI](https://github.com/isthisdeception/agro-rent/actions/workflows/ci.yml/badge.svg)](https://github.com/isthisdeception/agro-rent/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-154131.svg)](./LICENSE)

বাংলাদেশের কৃষকদের জন্য আধুনিক কৃষি যন্ত্রপাতি শেয়ারিং ও ঘণ্টাভিত্তিক ভাড়া প্ল্যাটফর্ম।

**লাইভ ডেমো:** https://agro-rent.pages.dev/

---

## ডেমো লগইন তথ্য
- **মোবাইল নম্বর:** `01711000000`
- **পাসওয়ার্ড:** `123456`
- লগইন স্ক্রিনে **"ডেমো তথ্য পূরণ করুন"** বাটনে ক্লিক করে এক ক্লিকেই ডেমো তথ্য পূরণ করা যাবে।

## প্রধান ফিচারসমূহ
- **১০০% বাংলা ইন্টারফেস:** সহজ ও পরিচ্ছন্ন বাংলা ইউআই (`Hind Siliguri` ফন্ট)।
- **অনুসন্ধান ও ফিল্টারিং:** যন্ত্রের নাম, জেলা বা মালিকের নাম দিয়ে সার্চ, ক্যাটাগরি ফিল্টার (`সব`, `জমি চাষ`, `ফসল কাটা`, `সেচ`, `স্প্রে`) এবং খালি যন্ত্র ফিল্টার।
- **লাইভ ভাড়া হিসাব ও বুকিং:** ১–১২ ঘণ্টা পর্যন্ত সময় নির্বাচন, অপারেটর সহ/ছাড়া খরচ হিসাব এবং তাৎক্ষণিক বুকিং।
- **আমার বুকিং ও নতুন যন্ত্র যোগ:** স্লাইড-ওভার ড্রয়ারে বুকিং তালিকা দেখা/বাতিল করা এবং মার্কেটপ্লেসে নতুন যন্ত্র যুক্ত করা।
- **লোকাল স্টোরেজ সাপোর্ট:** ব্রাউজারে `localStorage`-এর মাধ্যমে ব্যবহারকারী, যন্ত্র ও বুকিংয়ের তথ্য সংরক্ষিত থাকে।

## প্রযুক্তি (Tech Stack)
- **Frontend:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Hind Siliguri Google Font
- **Icons:** Lucide React
- **Linting & CI:** Oxlint, TypeScript `tsc`, GitHub Actions

## প্রজেক্ট কাঠামো
```text
├── .github/                # CI workflow, Dependabot, PR & issue templates
├── public/
│   ├── _redirects          # Cloudflare Pages SPA fallback routing
│   └── favicon.svg
├── src/
│   ├── components/         # Modular Bengali UI components
│   ├── data/               # Initial Bangladesh equipment catalog & demo user
│   ├── types/              # Shared TypeScript interfaces
│   ├── utils/              # localStorage persistence helpers
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
└── vite.config.ts
```

## লোকাল সেটআপ ও কোয়ালিটি চেক
```bash
npm install
npm run dev
```

কোয়ালিটি ও প্রোডাকশন বিল্ড যাচাই:
```bash
npm run lint
npm run typecheck
npm run build
```

## Cloudflare Pages ডিপ্লয়মেন্ট সেটিংস
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable (প্রয়োজনে):** `NODE_VERSION=22`

## লাইসেন্স
এই প্রজেক্টটি [MIT License](./LICENSE)-এর অধীনে উন্মুক্ত।
