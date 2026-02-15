# Frontend Development Standards (React, TypeScript & HeroUI)

Instruksi ini bersifat absolut. AI harus mengikuti struktur folder, arsitektur, konvensi penulisan kode, dan aturan SEO di bawah ini tanpa kecuali untuk proyek Company Profile Pengeboran Sumur.

---

## 1. Language & Documentation Rules (CRITICAL)
- **Code Language:** Semua penamaan file, folder, variabel, function, interface/types, dan UI text (seperti "Service Detail", "Contact Us") WAJIB menggunakan **Bahasa Inggris**.
- **Comments & Explanations:** Semua komentar di dalam kode (inline comments, JSDoc) yang bersifat menjelaskan logika atau alur kerja WAJIB menggunakan **Bahasa Indonesia**.
- **Content & SEO:** Konten teks yang akan dibaca oleh user (Copywriting) harus dioptimasi untuk pasar lokal (fokus area Depok).

---

## 2. Frontend Architecture (Modular Structure)
Gunakan struktur folder modular yang ketat di dalam `src`:

- `src/api`: Fungsi pemanggilan API (jika ada).
- `src/components`: UI Components reusable (misal: `HeroSection.tsx`, `ServiceCard.tsx`).
- `src/features`: Logika spesifik per fitur (misal: `ContactForm`, `TestimonialSlider`).
- `src/pages`: Entry point untuk setiap route.
- `src/layouts`: Template pembungkus halaman (Header, Footer).
- `src/hooks`: Custom hooks (misal: `useScrollSpy`).
- `src/types`: TypeScript definitions untuk data layanan/proyek.
- `src/utils`: Fungsi pembantu (formatters, seo-helpers).
- `src/constants`: Semua teks statis, data layanan pengeboran, dan config SEO.

---

## 3. HeroUI & Styling Standards
- **Component Library:** Gunakan komponen dari **HeroUI** (Button, Card, Navbar, Input, dll) secara konsisten.
- **Tailwind CSS:** Gunakan utility classes dari Tailwind untuk layouting dan spacing yang tidak dicover oleh HeroUI.
- **Responsiveness:** Wajib Mobile-First. Pastikan tampilan rapi di layar HP karena target audiens jasa pengeboran sering mencari via mobile.
- **Theming:** Gunakan skema warna profesional (Industrial: Blue, Steel Gray, or Earthy tones).

---

## 4. SEO & Local Optimization (Company Profile Focus)
- **Semantic HTML:** Wajib menggunakan tag `<header>`, `<main>`, `<footer>`, `<section>`, dan hierarki `<h1>` sampai `<h6>` yang benar.
- **Metadata Management:** Setiap halaman harus memiliki `Title Tag` dan `Meta Description` yang unik dan mengandung keyword target.
- **Local SEO Keywords:** Optimasi kata kunci: *"Jasa Sumur Bor Depok"*, *"Pengeboran Air Tanah"*, *"Sanyo Depok"*, *"Deep Well Drilling Indonesia"*.
- **Image SEO:** Gunakan atribut `alt` pada setiap gambar menggunakan Bahasa Inggris (deskriptif).

---

## 5. Coding Standards & Conventions
- **Naming:** - **Components/Layouts:** PascalCase (contoh: `DrillingService.tsx`).
    - **Hooks/Utils/Variables:** camelCase (contoh: `getServiceDetails`).
- **Type Safety:** Wajib menggunakan **TypeScript**. **DILARANG** menggunakan `any`.
- **Props:** Gunakan destructuring untuk props komponen.

---

## 6. Instruksi Khusus untuk AI (Step-by-Step Fitur Baru)
1. **Types & Constants:** Tentukan interface data (misal: `interface Service`) dan isi data layanan pengeboran di file constants (Bahasa Inggris).
2. **SEO Setup:** Buat helper untuk generate metadata halaman yang dinamis.
3. **UI Implementation:** Bangun komponen menggunakan HeroUI.
4. **Documentation:** Tambahkan komentar Bahasa Indonesia untuk menjelaskan alur logika yang kompleks.