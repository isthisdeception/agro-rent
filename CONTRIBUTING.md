# Contributing to AgroRent (অ্যাগ্রোরেন্ট)

Thank you for helping improve AgroRent!

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks

Before opening a pull request, verify that all checks pass locally:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Product & UI Standards

- **100% Bengali UI:** All visible user-facing labels, placeholders, error messages, and sample data must be written in natural Bengali (`বাংলা`).
- **Design System:** Keep the minimal editorial palette (`#FAF9F6` canvas, `#FFFFFF` cards, `#154131` primary accent, `Hind Siliguri` font).
- **Responsiveness:** Verify layout across `375px` mobile and `1440px` desktop widths with zero horizontal overflow.
- **Branching & Commits:** Use focused branches and conventional commit messages (`feat:`, `fix:`, `docs:`, `chore:`).
