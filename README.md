# 🍲 Warung Masakan Betawi ARKA

Website pemesanan & katalog digital untuk **Warung Masakan Betawi ARKA** (Cakung Barat, Jakarta Timur) dengan integrasi WhatsApp, Keranjang Pesanan, Ulasan Pelanggan, Tema Terang/Gelap, dan Panel Admin berbasis **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, dan **Supabase**.

> *"Gurih, Sedap, Bumbu Melimpah!"*

---

## ✨ Fitur Utama

### Untuk Pembeli (Pengunjung)
- **Beranda (`/`)**: Hero berbingkai lengkung emas dengan foto *Oblok Nila*, status **Sedang Buka / Tutup / Libur otomatis (WIB)**, keunggulan warung, grid Menu Andalan live, layanan Pesan Harian / Nasi Box / Catering Acara, Cara Pesan 4 Langkah, Cerita Dapur Keluarga di Cakung Barat, **Ulasan Pelanggan interaktif (Rating Bintang 1–5)**, **Galeri Dapur & Pesanan dengan Lightbox Zoom**, FAQ Accordion, dan Banner CTA WhatsApp.
- **Daftar Menu (`/menu`)**: Pencarian real-time, filter kategori (`Semua`, `Lauk`, `Sayur`, `Gorengan`, `Paket`), filter **Tidak Pedas (Ramah Anak)**, dropdown **Urutkan** dengan sorotan hijau yang mengikuti kursor, tombol **Bagikan**, dan tombol **Cetak / Simpan Daftar Menu (PDF)**.
- **Detail Paket & Kalkulator Pesanan (`/detail-paket`)**: Rincian isi paket, pilihan lauk utama, pilihan ukuran porsi (*Reguler*, *Jumbo*, *Paket Nasi Box*), stepper jumlah pesanan, catatan khusus, total estimasi otomatis, tombol **Tambah ke Keranjang**, dan **Pesan via WhatsApp**.
- **Kontak & Lokasi (`/kontak`)**: Peta lokasi Cakung Barat, alamat lengkap, jam operasional, tombol WhatsApp langsung ke kedua nomor (**Mpok Tati** & **Arie**), serta Formulir Pemesanan Cepat yang langsung mengirim format pesanan ke WhatsApp.
- **Keranjang Pesanan Mini (Multi-Menu → 1 Pesan WhatsApp)**: Pembeli bisa memilih beberapa menu sekaligus, tersimpan otomatis di browser, dan mengirim seluruh daftar pesanan dalam satu pesan WhatsApp terformat rapi.
- **Pengalaman Modern & Nyaman**: Tema **Terang & Gelap Hangat (*Warm Dark Mode*)**, efek *Scroll Reveal*, *Hide-on-Scroll Navbar*, *Underline Hover*, *Scroll Progress Bar*, tombol *Kembali ke Atas*, navigasi bawah khusus HP (*Mobile Bottom Nav*), serta halaman 404 khusus ARKA.

### Untuk Pengelola (`/admin`)
- Dilindungi login password sisi server (`/api/admin/login`).
- **Kelola Menu**: Tambah, edit, hapus menu, ubah harga, **upload foto langsung dari HP/PC** ke Supabase Storage, toggle 1-klik **Tersedia / Habis**, tombol **Buka Semua Menu**, cari/filter status, serta atur urutan tampilan menu (`↑` / `↓`).
- **Kelola Ulasan**: Melihat statistik **Rating Rata-Rata** dan moderasi/hapus ulasan pelanggan.
- **Status Warung & Pengumuman**: Aktifkan **Mode Libur Sementara** dan tulis pesan pengumuman khusus yang otomatis tampil di bagian atas website.

---

## 🛠️ Teknologi yang Digunakan

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/) + TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Font:** `Bricolage Grotesque` & `Nunito` (Google Fonts)
- **Ikon:** [Lucide React](https://lucide.dev/)
- **Database & Storage:** [Supabase](https://supabase.com/) (`menus`, `reviews`, `store_settings`, dan bucket `menu-images`)

---

## 📁 Struktur Proyek

```text
├── public/
│   └── images/                  # Foto hidangan, dapur, dan logo resmi ARKA
├── supabase/
│   └── schema.sql               # Script SQL pembuatan tabel, RLS, Storage, & data awal
├── src/
│   ├── app/
│   │   ├── admin/page.tsx       # Halaman Dapur Admin (/admin)
│   │   ├── api/admin/login/     # API verifikasi password admin
│   │   ├── detail-paket/        # Kalkulator Paket Nasi Box (/detail-paket)
│   │   ├── kontak/              # Lokasi & Form Pemesanan Cepat (/kontak)
│   │   ├── menu/                # Daftar Menu, Filter, & Cetak PDF (/menu)
│   │   ├── not-found.tsx        # Halaman 404 khusus ARKA
│   │   ├── layout.tsx           # Root Layout, Font, Metadata Open Graph
│   │   └── page.tsx             # Halaman Beranda (/)
│   ├── components/              # Komponen UI (Navbar, Footer, CartDrawer, dll.)
│   ├── context/                 # CartContext & ThemeContext (Light/Warm Dark)
│   ├── data/menu.ts             # Data default menu, catering, galeri, & FAQ
│   └── lib/                     # Helper WhatsApp & koneksi/CRUD Supabase
└── .env.local                   # Konfigurasi kunci Supabase & password admin (tidak di-commit)
```

---

## 🚀 Cara Menjalankan Secara Lokal

### 1. Clone Repositori & Instal Dependensi
```bash
git clone https://github.com/ardikennedyy/project-mandiri-2.git
cd project-mandiri-2
npm install
```

### 2. Siapkan Database Supabase
1. Buat project baru di [supabase.com](https://supabase.com).
2. Buka menu **SQL Editor** → **New query**, lalu jalankan seluruh isi file `supabase/schema.sql`.

### 3. Buat File `.env.local`
Buat file `.env.local` di root proyek dan isi dengan kredensial Supabase Anda:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_or_anon_key
ADMIN_PASSWORD=your_admin_password
```

### 4. Jalankan Development Server
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda. Untuk masuk ke panel pengelola, buka [http://localhost:3000/admin](http://localhost:3000/admin).

---

## 🌐 Deploy ke Vercel / Netlify

1. Import repositori GitHub **`project-mandiri-2`** ke [Vercel](https://vercel.com) atau [Netlify](https://www.netlify.com).
2. Tambahkan 3 **Environment Variables** (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `ADMIN_PASSWORD`).
3. Klik **Deploy** — website langsung aktif dan terhubung ke database Supabase Anda.

---

## 📍 Informasi Warung

- **Nama:** Warung Masakan Betawi ARKA
- **Pemilik:** Moch Sapari
- **Alamat:** Depan Klinik Gardenia Medika, Jl. Tipar Cakung RT.2/RW.8, Cakung Barat, Kec. Cakung, Kota Jakarta Timur, DKI Jakarta 13910
- **Jam Buka:** Setiap hari, 10.00 – 17.00 WIB
- **WhatsApp:** `0897-9730-665 (Arie — Utama)` · `0858-1065-1514 (Mpok Tati — Cadangan)`
