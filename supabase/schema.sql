-- =============================================================
-- SKEMA DATABASE SUPABASE — WARUNG MASAKAN BETAWI ARKA
-- Salin seluruh isi file ini dan jalankan di Supabase SQL Editor
-- =============================================================

-- 1. TABEL MENU
create table if not exists public.menus (
  id text primary key,
  slug text not null,
  name text not null,
  description text not null,
  price integer not null check (price >= 0),
  category text not null check (category in ('Lauk', 'Sayur', 'Gorengan', 'Paket')),
  image text not null,
  is_spicy boolean not null default false,
  is_favorite boolean not null default false,
  is_featured_home boolean not null default false,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. TABEL ULASAN PELANGGAN
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  quote text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  created_at timestamptz not null default now()
);

-- 2B. TABEL PENGATURAN WARUNG (MODE LIBUR, PENGUMUMAN, FOTO UTAMA & GALERI)
create table if not exists public.store_settings (
  id text primary key,
  is_holiday boolean not null default false,
  announcement text not null default '',
  site_images jsonb not null default '{}'::jsonb,
  gallery_items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.store_settings
  add column if not exists site_images jsonb not null default '{}'::jsonb,
  add column if not exists gallery_items jsonb not null default '[]'::jsonb;

-- 3. BERIKAN HAK AKSES ROLE ANON & AUTHENTICATED + AKTIFKAN RLS
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.menus to anon, authenticated;
grant select, insert, update, delete on table public.reviews to anon, authenticated;
grant select, insert, update, delete on table public.store_settings to anon, authenticated;

alter table public.menus enable row level security;
alter table public.reviews enable row level security;
alter table public.store_settings enable row level security;

drop policy if exists "store_settings_select_all" on public.store_settings;
create policy "store_settings_select_all" on public.store_settings
  for select using (true);

drop policy if exists "store_settings_insert_all" on public.store_settings;
create policy "store_settings_insert_all" on public.store_settings
  for insert with check (true);

drop policy if exists "store_settings_update_all" on public.store_settings;
create policy "store_settings_update_all" on public.store_settings
  for update using (true);

insert into public.store_settings (id, is_holiday, announcement)
values ('main', false, '')
on conflict (id) do nothing;

-- Policy tabel menus (publik bisa baca, admin web bisa kelola)
drop policy if exists "menus_select_all" on public.menus;
create policy "menus_select_all" on public.menus
  for select using (true);

drop policy if exists "menus_insert_all" on public.menus;
create policy "menus_insert_all" on public.menus
  for insert with check (true);

drop policy if exists "menus_update_all" on public.menus;
create policy "menus_update_all" on public.menus
  for update using (true);

drop policy if exists "menus_delete_all" on public.menus;
create policy "menus_delete_all" on public.menus
  for delete using (true);

-- Policy tabel reviews (publik bisa baca & kirim ulasan, admin bisa hapus)
drop policy if exists "reviews_select_all" on public.reviews;
create policy "reviews_select_all" on public.reviews
  for select using (true);

drop policy if exists "reviews_insert_all" on public.reviews;
create policy "reviews_insert_all" on public.reviews
  for insert with check (true);

drop policy if exists "reviews_delete_all" on public.reviews;
create policy "reviews_delete_all" on public.reviews
  for delete using (true);

-- 4. STORAGE BUCKET UNTUK UPLOAD FOTO MENU DARI HP
insert into storage.buckets (id, name, public)
values ('menu-images', 'menu-images', true)
on conflict (id) do nothing;

drop policy if exists "menu_images_public_read" on storage.objects;
create policy "menu_images_public_read" on storage.objects
  for select using (bucket_id = 'menu-images');

drop policy if exists "menu_images_public_upload" on storage.objects;
create policy "menu_images_public_upload" on storage.objects
  for insert with check (bucket_id = 'menu-images');

drop policy if exists "menu_images_public_update" on storage.objects;
create policy "menu_images_public_update" on storage.objects
  for update using (bucket_id = 'menu-images');

-- 5. DATA AWAL MENU WARUNG BETAWI ARKA
insert into public.menus (id, slug, name, description, price, category, image, is_spicy, is_favorite, is_featured_home, is_available, sort_order)
values
  ('oblok-nila', 'oblok-nila', 'Oblok Nila', 'Ikan nila segar dimasak dengan bumbu kuning khas Betawi, daun kemangi harum, dan potongan tomat hijau segar.', 28000, 'Lauk', '/images/oblok-nila.jpg', false, true, true, true, 1),
  ('sayur-bandeng-pucung', 'sayur-bandeng-pucung', 'Sayur Bandeng Pucung', 'Ikan bandeng berkuah hitam gurih dari kluwek pilihan dengan sentuhan asam segar dan cabai rawit utuh.', 30000, 'Sayur', '/images/sayur-bandeng-pucung.jpg', false, true, true, true, 2),
  ('sayur-asem', 'sayur-asem', 'Sayur Asem', 'Kuah asam manis menyegarkan dengan jagung manis, melinjo, labu siam, kacang panjang, dan kacang tanah.', 15000, 'Sayur', '/images/sayur-asem.jpg', false, false, true, true, 3),
  ('ayam-goreng', 'ayam-goreng', 'Ayam Goreng', 'Ayam ungkep bumbu rempah tradisional, digoreng garing keemasan di luar dan tetap lembut juicy di dalam.', 24000, 'Lauk', '/images/ayam-goreng.jpg', false, false, true, true, 4),
  ('ayam-goreng-kecap', 'ayam-goreng-kecap', 'Ayam Goreng Kecap', 'Ayam goreng empuk berbalut bumbu kecap manis kental, tumisan bawang merah, dan keharuman rempah nusantara.', 26000, 'Lauk', '/images/ayam-goreng-kecap.jpg', false, false, true, true, 5),
  ('telor-balado', 'telor-balado', 'Telor Balado', 'Telur rebus goreng yang dibalut sambal balado merah merona, pedas manis gurih menggugah selera.', 12000, 'Lauk', '/images/telor-balado.jpg', true, false, true, true, 6),
  ('tempe-tahu', 'tempe-tahu', 'Tempe-Tahu', 'Paket tempe dan tahu goreng kuning renyah dengan bumbu ketumbar bawang putih yang gurih meresap.', 10000, 'Gorengan', '/images/tempe-tahu.jpg', false, false, true, true, 7),
  ('jengkol-balado', 'jengkol-balado', 'Jengkol Balado', 'Jengkol pulen empuk diolah khusus tanpa bau, dimasak dengan sambal balado merah pedas khas dapur Betawi.', 22000, 'Lauk', '/images/jengkol-balado.jpg', true, false, true, true, 8),
  ('paket-nasi-box', 'paket-nasi-box-betawi-komplit', 'Paket Nasi Box Betawi Komplit', 'Nasi putih pulen hangat lengkap dengan Oblok Nila atau Ayam Goreng, Telor Balado, Tempe-Tahu, Sayur Asem, lalapan, dan sambal terasi.', 38000, 'Paket', '/images/paket-nasi-box.jpg', true, true, false, true, 9),
  ('semur-daging', 'semur-daging-betawi', 'Semur Daging Betawi', 'Daging sapi empuk dengan bumbu kecap manis, pala, cengkeh, dan taburan bawang goreng renyah.', 32000, 'Lauk', '/images/semur-daging.jpg', false, true, false, true, 10)
on conflict (id) do nothing;

-- 6. DATA AWAL ULASAN PELANGGAN
insert into public.reviews (name, location, quote, rating)
select 'Ibu Rina', 'Cakung Barat', 'Oblok Nilanya juara banget! Bumbunya melimpah, kuah kuningnya segar nggak amis sama sekali. Anak-anak di rumah langsung lahap.', 5
where not exists (select 1 from public.reviews where name = 'Ibu Rina');

insert into public.reviews (name, location, quote, rating)
select 'Pak Hendra', 'Karyawan Swasta, Pulogadung', 'Pesan 40 nasi box untuk rapat kantor di Pulogadung, datang tepat waktu, nasi masih hangat, dan semua teman kantor puji rasanya!', 5
where not exists (select 1 from public.reviews where name = 'Pak Hendra');

insert into public.reviews (name, location, quote, rating)
select 'Mba Sari', 'Penggilingan', 'Jengkol baladonya empuk banget dan nggak bau. Sayur Bandeng Pucungnya juga bikin kangen masakan nenek dulu. Wajib coba!', 5
where not exists (select 1 from public.reviews where name = 'Mba Sari');
