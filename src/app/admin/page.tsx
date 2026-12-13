"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CalendarOff,
  CheckCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Image as ImageIcon,
  ImagePlus,
  Lock,
  LogOut,
  Megaphone,
  MessageSquare,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings,
  Star,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { GALLERY_ITEMS, type MenuItem } from "@/data/menu";
import {
  deleteMenu,
  deleteReview,
  fetchMenus,
  fetchReviews,
  fetchStoreSettings,
  markAllMenusAvailable,
  toggleMenuAvailability,
  updateMenuOrderBatch,
  updateStoreSettings,
  uploadMenuImage,
  upsertMenu,
  type GalleryPhotoItem,
  type ReviewItem,
  type SiteImages,
  type StoreSettings,
} from "@/lib/store";
import { formatRupiah } from "@/lib/whatsapp";

const SESSION_KEY = "warung-arka-admin-auth";
const CATEGORIES: MenuItem["category"][] = ["Lauk", "Sayur", "Gorengan", "Paket"];

type AdminTab = "menus" | "photos" | "reviews" | "settings";
type AvailabilityFilter = "all" | "available" | "soldout";

const SITE_IMAGE_SLOTS: {
  key: keyof SiteImages;
  title: string;
  subtitle: string;
  defaultSrc: string;
}[] = [
  {
    key: "heroImage",
    title: "Foto Hero Beranda",
    subtitle: "Foto utama di dalam bingkai lengkung emas halaman Beranda",
    defaultSrc: "/images/oblok-nila.jpg",
  },
  {
    key: "storyImage",
    title: "Foto Cerita Kami",
    subtitle: "Foto dapur keluarga Mpok Tati di bagian Cerita Kami",
    defaultSrc: "/images/dapur-mpok-tati.jpg",
  },
  {
    key: "paketImage",
    title: "Foto Paket & Header Menu",
    subtitle: "Foto utama di halaman Detail Paket & banner Daftar Menu",
    defaultSrc: "/images/paket-nasi-box.jpg",
  },
];

interface MenuFormState {
  id: string;
  name: string;
  price: string;
  category: MenuItem["category"];
  description: string;
  image: string;
  isSpicy: boolean;
  isFavorite: boolean;
  isFeaturedHome: boolean;
  isAvailable: boolean;
}

const EMPTY_FORM: MenuFormState = {
  id: "",
  name: "",
  price: "",
  category: "Lauk",
  description: "",
  image: "/images/oblok-nila.jpg",
  isSpicy: false,
  isFavorite: false,
  isFeaturedHome: true,
  isAvailable: true,
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 48);
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("menus");
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>({
    isHoliday: false,
    announcement: "",
    siteImages: {},
    galleryItems: GALLERY_ITEMS,
  });
  const [settingsReady, setSettingsReady] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);

  const [dbReady, setDbReady] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Search & Filter state for menus
  const [menuSearch, setMenuSearch] = useState("");
  const [availabilityFilter, setAvailabilityFilter] =
    useState<AvailabilityFilter>("all");
  const [reordering, setReordering] = useState(false);

  // Modal Form State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MenuFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "true") {
        setAuthenticated(true);
      }
    } catch {
      // Ignore sessionStorage errors
    }
  }, []);

  const showNotice = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3000);
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    const [menuRes, reviewRes, settingsRes] = await Promise.all([
      fetchMenus(true),
      fetchReviews(true),
      fetchStoreSettings(true),
    ]);
    setMenus(menuRes.items);
    setReviews(reviewRes.items);
    setStoreSettings({
      ...settingsRes.settings,
      siteImages: settingsRes.settings.siteImages ?? {},
      galleryItems:
        settingsRes.settings.galleryItems &&
        settingsRes.settings.galleryItems.length > 0
          ? settingsRes.settings.galleryItems
          : GALLERY_ITEMS,
    });
    setSettingsReady(settingsRes.source === "supabase");

    if (menuRes.source === "fallback" || reviewRes.source === "fallback") {
      setDbReady(false);
      setDbError(menuRes.error || reviewRes.error || "Tabel Supabase belum dibuat.");
    } else {
      setDbReady(true);
      setDbError(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadData();
    }
  }, [authenticated, loadData]);

  const filteredMenus = useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    return menus.filter((m) => {
      const isAvail = m.isAvailable !== false;
      const matchesFilter =
        availabilityFilter === "all" ||
        (availabilityFilter === "available" && isAvail) ||
        (availabilityFilter === "soldout" && !isAvail);
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [menus, menuSearch, availabilityFilter]);

  const isFiltered =
    menuSearch.trim().length > 0 || availabilityFilter !== "all";

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return "0.0";
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Password salah.");
        setLoggingIn(false);
        return;
      }

      window.sessionStorage.setItem(SESSION_KEY, "true");
      setAuthenticated(true);
      setPassword("");
    } catch {
      setLoginError("Terjadi kesalahan saat masuk. Coba lagi.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setAuthenticated(false);
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingId(item.id);
    setForm({
      id: item.id,
      name: item.name,
      price: String(item.price),
      category: item.category,
      description: item.description,
      image: item.image,
      isSpicy: Boolean(item.isSpicy),
      isFavorite: Boolean(item.isFavorite),
      isFeaturedHome: Boolean(item.isFeaturedHome),
      isAvailable: item.isAvailable !== false,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploading(true);
    setFormError(null);
    const res = await uploadMenuImage(file);
    setUploading(false);

    if (!res.ok || !res.url) {
      setFormError(
        `Gagal upload foto: ${res.error || "Pastikan bucket Storage 'menu-images' sudah dibuat di Supabase."}`
      );
      return;
    }

    setForm((prev) => ({ ...prev, image: res.url! }));
    showNotice("Foto berhasil diunggah!");
  };

  const handleSaveMenu = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsedPrice = Number(form.price.replace(/[^0-9]/g, ""));
    if (!form.name.trim() || !parsedPrice) {
      setFormError("Nama menu dan harga wajib diisi dengan benar.");
      return;
    }

    setSaving(true);
    const id =
      editingId || `${slugify(form.name) || "menu"}-${Date.now().toString(36)}`;
    const slug = slugify(form.name) || id;

    const res = await upsertMenu({
      id,
      slug,
      name: form.name.trim(),
      description:
        form.description.trim() ||
        "Masakan rumahan khas Betawi racikan dapur Warung ARKA.",
      price: parsedPrice,
      category: form.category,
      image: form.image.trim() || "/images/oblok-nila.jpg",
      isSpicy: form.isSpicy,
      isFavorite: form.isFavorite,
      isFeaturedHome: form.isFeaturedHome,
      isAvailable: form.isAvailable,
      sortOrder: editingId
        ? Math.max(1, menus.findIndex((m) => m.id === editingId) + 1)
        : menus.length + 1,
    });
    setSaving(false);

    if (!res.ok) {
      setFormError(res.error || "Gagal menyimpan menu.");
      return;
    }

    setModalOpen(false);
    showNotice(
      editingId ? "Menu berhasil diperbarui!" : "Menu baru berhasil ditambahkan!"
    );
    await loadData();
  };

  const handleToggleAvailable = async (item: MenuItem) => {
    const nextState = item.isAvailable === false;
    setMenus((prev) =>
      prev.map((m) => (m.id === item.id ? { ...m, isAvailable: nextState } : m))
    );
    const res = await toggleMenuAvailability(item.id, nextState);
    if (!res.ok) {
      showNotice(`Gagal ubah status: ${res.error}`);
      await loadData();
      return;
    }
    showNotice(
      `${item.name} ditandai ${nextState ? "Tersedia" : "Habis Hari Ini"}`
    );
  };

  const handleMarkAllAvailable = async () => {
    setMenus((prev) => prev.map((m) => ({ ...m, isAvailable: true })));
    const res = await markAllMenusAvailable();
    if (!res.ok) {
      showNotice(`Gagal membuka semua menu: ${res.error}`);
      await loadData();
      return;
    }
    showNotice("Semua menu berhasil ditandai Tersedia!");
  };

  const handleMoveMenu = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= menus.length || reordering) return;

    const updated = [...menus];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    setMenus(updated);

    setReordering(true);
    const res = await updateMenuOrderBatch(updated.map((m) => m.id));
    setReordering(false);

    if (!res.ok) {
      showNotice(`Gagal menyimpan urutan: ${res.error}`);
      await loadData();
      return;
    }
    showNotice(`Urutan "${moved.name}" diperbarui!`);
  };

  const handleDeleteMenu = async (item: MenuItem) => {
    if (!window.confirm(`Yakin ingin menghapus menu "${item.name}"?`)) return;
    const res = await deleteMenu(item.id);
    if (!res.ok) {
      showNotice(`Gagal menghapus menu: ${res.error}`);
      return;
    }
    setMenus((prev) => prev.filter((m) => m.id !== item.id));
    showNotice(`Menu "${item.name}" dihapus.`);
  };

  const handleDeleteReview = async (rev: ReviewItem) => {
    if (!window.confirm(`Hapus ulasan dari "${rev.name}"?`)) return;
    const res = await deleteReview(rev.id);
    if (!res.ok) {
      showNotice(`Gagal menghapus ulasan: ${res.error}`);
      return;
    }
    setReviews((prev) => prev.filter((r) => r.id !== rev.id));
    showNotice(`Ulasan dari "${rev.name}" dihapus.`);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    const res = await updateStoreSettings(storeSettings);
    setSavingSettings(false);

    if (!res.ok) {
      showNotice(`Gagal menyimpan pengaturan: ${res.error}`);
      return;
    }
    setSettingsReady(true);
    showNotice("Pengaturan & foto website berhasil disimpan!");
  };

  const handleUploadSiteImage = async (
    slot: keyof SiteImages,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingSlot(slot);
    const res = await uploadMenuImage(file);
    setUploadingSlot(null);

    if (!res.ok || !res.url) {
      showNotice(`Gagal upload foto: ${res.error}`);
      return;
    }

    const updated: StoreSettings = {
      ...storeSettings,
      siteImages: {
        ...(storeSettings.siteImages ?? {}),
        [slot]: res.url,
      },
    };
    setStoreSettings(updated);
    const saveRes = await updateStoreSettings(updated);
    if (saveRes.ok) {
      showNotice("Foto utama berhasil diganti & disimpan!");
    } else {
      showNotice(`Foto terunggah, klik Simpan Foto (${saveRes.error})`);
    }
  };

  const handleResetSiteImage = async (slot: keyof SiteImages) => {
    const nextImages = { ...(storeSettings.siteImages ?? {}) };
    delete nextImages[slot];
    const updated: StoreSettings = { ...storeSettings, siteImages: nextImages };
    setStoreSettings(updated);
    const saveRes = await updateStoreSettings(updated);
    if (saveRes.ok) {
      showNotice("Foto dikembalikan ke bawaan.");
    }
  };

  const handleReplaceGalleryPhoto = async (
    id: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingSlot(id);
    const res = await uploadMenuImage(file);
    setUploadingSlot(null);

    if (!res.ok || !res.url) {
      showNotice(`Gagal upload foto galeri: ${res.error}`);
      return;
    }

    const nextGallery = (storeSettings.galleryItems ?? GALLERY_ITEMS).map(
      (item) => (item.id === id ? { ...item, src: res.url! } : item)
    );
    const updated: StoreSettings = {
      ...storeSettings,
      galleryItems: nextGallery,
    };
    setStoreSettings(updated);
    const saveRes = await updateStoreSettings(updated);
    if (saveRes.ok) {
      showNotice("Foto galeri berhasil diperbarui!");
    }
  };

  const handleAddGalleryPhoto = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingSlot("new-gallery");
    const res = await uploadMenuImage(file);
    setUploadingSlot(null);

    if (!res.ok || !res.url) {
      showNotice(`Gagal upload foto galeri: ${res.error}`);
      return;
    }

    const newItem: GalleryPhotoItem = {
      id: `g-${Date.now().toString(36)}`,
      src: res.url,
      alt: "Foto dapur & pesanan Warung Masakan Betawi ARKA",
      caption: "Hidangan Warung ARKA",
    };
    const nextGallery = [
      newItem,
      ...(storeSettings.galleryItems ?? GALLERY_ITEMS),
    ];
    const updated: StoreSettings = {
      ...storeSettings,
      galleryItems: nextGallery,
    };
    setStoreSettings(updated);
    const saveRes = await updateStoreSettings(updated);
    if (saveRes.ok) {
      showNotice("Foto baru berhasil ditambahkan ke Galeri!");
    }
  };

  const handleUpdateGalleryCaption = (id: string, caption: string) => {
    setStoreSettings((prev) => ({
      ...prev,
      galleryItems: (prev.galleryItems ?? GALLERY_ITEMS).map((item) =>
        item.id === id ? { ...item, caption, alt: caption || item.alt } : item
      ),
    }));
  };

  const handleDeleteGalleryPhoto = async (id: string) => {
    if (!window.confirm("Hapus foto ini dari Galeri?")) return;
    const nextGallery = (storeSettings.galleryItems ?? GALLERY_ITEMS).filter(
      (item) => item.id !== id
    );
    const updated: StoreSettings = {
      ...storeSettings,
      galleryItems: nextGallery,
    };
    setStoreSettings(updated);
    const saveRes = await updateStoreSettings(updated);
    if (saveRes.ok) {
      showNotice("Foto dihapus dari Galeri.");
    }
  };

  // ==================== LOGIN SCREEN ====================
  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center px-4 py-12">
        <div className="w-full rounded-3xl border-2 border-[#D4A83A] bg-[#FFF3D8] p-7 shadow-warm-lg sm:p-8">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-[#D4A83A] bg-[#FFF8F0] p-1 shadow-sm">
              <img
                src="/images/logo-arka-icon.png"
                alt="Logo ARKA"
                className="h-full w-full rounded-full object-contain"
              />
            </div>
            <h1 className="font-[var(--font-bricolage)] text-2xl font-extrabold text-[#1F5C3F]">
              Dapur Admin ARKA
            </h1>
            <p className="mt-1 text-xs text-[#6E4A36] sm:text-sm">
              Masukkan password pengelola untuk mengatur menu, harga, status
              warung, dan ulasan.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-[#4A2A1A] sm:text-sm"
              >
                Password Admin
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E4A36]" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password..."
                  className="w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] py-3 pl-10 pr-11 text-sm text-[#4A2A1A] focus:border-[#1F5C3F] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Tampilkan atau sembunyikan password"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E4A36] hover:text-[#1F5C3F]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4.5 w-4.5" />
                  ) : (
                    <Eye className="h-4.5 w-4.5" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="rounded-xl border border-[#C8321E]/40 bg-[#C8321E]/10 px-3.5 py-2.5 text-xs font-bold text-[#C8321E]">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-[#1F5C3F] py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#16442E] disabled:opacity-60"
            >
              {loggingIn ? "Memeriksa..." : "Masuk ke Dapur Admin"}
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link
              href="/"
              className="hover-underline text-xs font-semibold text-[#6E4A36] hover:text-[#1F5C3F]"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==================== DASHBOARD ====================
  const availableCount = menus.filter((m) => m.isAvailable !== false).length;
  const soldOutCount = menus.length - availableCount;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Toast Notice */}
      {notice && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 animate-page-in">
          <div className="flex items-center gap-2 rounded-full border border-[#D4A83A] bg-[#1F5C3F] px-5 py-2.5 text-xs font-bold text-white shadow-lg sm:text-sm">
            <CheckCircle2 className="h-4 w-4 text-[#E8C97A]" />
            <span>{notice}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border-2 border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5C3F] px-3 py-1 text-[11px] font-bold text-[#FFF8F0]">
              Panel Pengelola
            </span>
            {storeSettings.isHoliday && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C8321E] px-3 py-1 text-[11px] font-bold text-white">
                <CalendarOff className="h-3 w-3" />
                Mode Libur Aktif
              </span>
            )}
          </div>
          <h1 className="mt-2 font-[var(--font-bricolage)] text-2xl font-extrabold text-[#4A2A1A] sm:text-3xl">
            Dapur Admin Warung Betawi ARKA
          </h1>
          <p className="mt-1 text-xs text-[#6E4A36] sm:text-sm">
            Kelola daftar menu, harga, urutan tampilan, status libur, dan ulasan
            pelanggan secara langsung.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4A83A] bg-[#FFF8F0] px-3.5 py-2.5 text-xs font-bold text-[#4A2A1A] hover:bg-[#F6E9CC]"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#C8321E]/40 bg-[#C8321E]/10 px-3.5 py-2.5 text-xs font-bold text-[#C8321E] hover:bg-[#C8321E] hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>
      </div>

      {/* Warning jika schema.sql belum dijalankan */}
      {!dbReady && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#C8321E]/45 bg-[#C8321E]/10 p-4 text-xs text-[#C8321E] sm:text-sm">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-extrabold">
              Database Supabase belum memiliki tabel `menus` / `reviews`
            </p>
            <p className="mt-1 text-[#4A2A1A]">
              Jalankan file <code>supabase/schema.sql</code> di{" "}
              <strong>Supabase → SQL Editor</strong> terlebih dahulu agar
              perubahan menu &amp; ulasan tersimpan permanen.
              {dbError ? ` (${dbError})` : ""}
            </p>
          </div>
        </div>
      )}

      {/* Ringkasan Cepat + Statistik Rating Rata-Rata */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-4 shadow-xs">
          <p className="text-xs font-semibold text-[#6E4A36]">Total Menu</p>
          <p className="mt-1 font-[var(--font-bricolage)] text-2xl font-extrabold text-[#4A2A1A]">
            {menus.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-4 shadow-xs">
          <p className="text-xs font-semibold text-[#6E4A36]">Tersedia</p>
          <p className="mt-1 font-[var(--font-bricolage)] text-2xl font-extrabold text-[#1F5C3F]">
            {availableCount}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-4 shadow-xs">
          <p className="text-xs font-semibold text-[#6E4A36]">Habis Hari Ini</p>
          <p className="mt-1 font-[var(--font-bricolage)] text-2xl font-extrabold text-[#C8321E]">
            {soldOutCount}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-4 shadow-xs">
          <p className="text-xs font-semibold text-[#6E4A36]">Ulasan Masuk</p>
          <p className="mt-1 font-[var(--font-bricolage)] text-2xl font-extrabold text-[#4A2A1A]">
            {reviews.length}
          </p>
        </div>
        <div className="col-span-2 rounded-2xl border border-[#D4A83A] bg-[#FFF3D8] p-4 shadow-xs sm:col-span-1">
          <p className="text-xs font-semibold text-[#6E4A36]">
            Rating Rata-Rata
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            <Star className="h-5 w-5 fill-[#D4A83A] text-[#D4A83A]" />
            <span className="font-[var(--font-bricolage)] text-2xl font-extrabold text-[#4A2A1A]">
              {averageRating}
            </span>
            <span className="text-xs font-semibold text-[#6E4A36]">/ 5.0</span>
          </div>
        </div>
      </div>

      {/* Tabs + Tambah Menu */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("menus")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
              activeTab === "menus"
                ? "bg-[#1F5C3F] text-white shadow-sm"
                : "border border-[#D4A83A]/60 bg-[#FFF3D8] text-[#4A2A1A]"
            }`}
          >
            <UtensilsCrossed className="h-4 w-4" />
            <span>Kelola Menu ({menus.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("photos")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
              activeTab === "photos"
                ? "bg-[#1F5C3F] text-white shadow-sm"
                : "border border-[#D4A83A]/60 bg-[#FFF3D8] text-[#4A2A1A]"
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>Foto &amp; Galeri</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("reviews")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
              activeTab === "reviews"
                ? "bg-[#1F5C3F] text-white shadow-sm"
                : "border border-[#D4A83A]/60 bg-[#FFF3D8] text-[#4A2A1A]"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>Ulasan ({reviews.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("settings")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
              activeTab === "settings"
                ? "bg-[#1F5C3F] text-white shadow-sm"
                : "border border-[#D4A83A]/60 bg-[#FFF3D8] text-[#4A2A1A]"
            }`}
          >
            <Settings className="h-4 w-4" />
            <span>Status &amp; Pengumuman</span>
          </button>
        </div>

        {activeTab === "menus" && (
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-xs font-extrabold text-white shadow-md transition-all hover:bg-[#1DB954] sm:text-sm"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Tambah Menu Baru</span>
          </button>
        )}
      </div>

      {/* TAB 1: KELOLA MENU */}
      {activeTab === "menus" && (
        <div className="mt-5 space-y-4">
          {/* Bar Pencarian, Filter Status & Tombol Buka Semua Menu */}
          <div className="flex flex-col gap-3 rounded-2xl border border-[#D4A83A]/55 bg-[#FFF3D8]/80 p-3.5 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E4A36]" />
              <input
                type="text"
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                placeholder="Cari menu di admin..."
                className="w-full rounded-xl border border-[#D4A83A]/70 bg-[#FFF8F0] py-2 pl-9 pr-3 text-xs text-[#4A2A1A] placeholder:text-[#6E4A36]/65 focus:border-[#1F5C3F] focus:outline-none sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: `Semua (${menus.length})` },
                  { id: "available", label: `Tersedia (${availableCount})` },
                  { id: "soldout", label: `Habis (${soldOutCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAvailabilityFilter(tab.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                    availabilityFilter === tab.id
                      ? "bg-[#1F5C3F] text-white"
                      : "border border-[#D4A83A]/60 bg-[#FFF8F0] text-[#4A2A1A] hover:bg-[#F6E9CC]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              {soldOutCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAllAvailable}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F5C3F] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-xs hover:bg-[#16442E]"
                >
                  <CheckCheck className="h-3.5 w-3.5 text-[#E8C97A]" />
                  <span>Buka Semua Menu</span>
                </button>
              )}
            </div>
          </div>

          {/* Grid Menu Admin */}
          {filteredMenus.length === 0 ? (
            <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-10 text-center">
              <p className="text-sm font-bold text-[#6E4A36]">
                Tidak ada menu yang cocok dengan filter ini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredMenus.map((item, idx) => {
                const isAvailable = item.isAvailable !== false;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D4A83A]/65 bg-[#FFF3D8] p-4 shadow-warm sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`h-20 w-20 shrink-0 rounded-xl border border-[#D4A83A]/60 object-cover ${
                          isAvailable ? "" : "grayscale"
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="font-[var(--font-bricolage)] text-base font-extrabold text-[#4A2A1A]">
                            {item.name}
                          </h3>
                          {item.isSpicy && (
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#C8321E] px-2 py-0.5 text-[10px] font-bold text-white">
                              <Flame className="h-2.5 w-2.5" /> Pedas
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm font-extrabold text-[#1F5C3F]">
                          {formatRupiah(item.price)}{" "}
                          <span className="text-xs font-semibold text-[#6E4A36]">
                            · {item.category}
                          </span>
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs text-[#6E4A36]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons + Urutan Naik/Turun */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                      <button
                        type="button"
                        onClick={() => handleToggleAvailable(item)}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                          isAvailable
                            ? "border border-[#25D366]/40 bg-[#25D366]/15 text-[#1F5C3F] hover:bg-[#25D366]/25"
                            : "border border-[#C8321E]/40 bg-[#C8321E]/15 text-[#C8321E] hover:bg-[#C8321E]/25"
                        }`}
                      >
                        {isAvailable ? "● Tersedia" : "● Habis"}
                      </button>

                      <div className="flex items-center gap-1.5">
                        {!isFiltered && (
                          <>
                            <button
                              type="button"
                              disabled={idx === 0 || reordering}
                              onClick={() => handleMoveMenu(idx, "up")}
                              title="Naikkan urutan"
                              aria-label={`Naikkan urutan ${item.name}`}
                              className="inline-flex items-center justify-center rounded-xl border border-[#D4A83A]/70 bg-[#FFF8F0] p-1.5 text-[#4A2A1A] hover:bg-[#1F5C3F] hover:text-white disabled:opacity-35"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === menus.length - 1 || reordering}
                              onClick={() => handleMoveMenu(idx, "down")}
                              title="Turunkan urutan"
                              aria-label={`Turunkan urutan ${item.name}`}
                              className="inline-flex items-center justify-center rounded-xl border border-[#D4A83A]/70 bg-[#FFF8F0] p-1.5 text-[#4A2A1A] hover:bg-[#1F5C3F] hover:text-white disabled:opacity-35"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="inline-flex items-center gap-1 rounded-xl border border-[#D4A83A] bg-[#FFF8F0] px-3 py-1.5 text-xs font-bold text-[#4A2A1A] hover:bg-[#1F5C3F] hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMenu(item)}
                          aria-label={`Hapus ${item.name}`}
                          className="inline-flex items-center justify-center rounded-xl border border-[#C8321E]/35 bg-[#FFF8F0] p-1.5 text-[#C8321E] hover:bg-[#C8321E] hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: KELOLA FOTO UTAMA & GALERI */}
      {activeTab === "photos" && (
        <div className="mt-5 space-y-8">
          {/* Foto Utama Website */}
          <div className="rounded-3xl border border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm">
            <h2 className="font-[var(--font-bricolage)] text-xl font-extrabold text-[#4A2A1A]">
              Foto Utama Website
            </h2>
            <p className="mt-1 text-xs text-[#6E4A36] sm:text-sm">
              Ganti foto Hero Beranda, foto Cerita Kami, dan foto Paket Nasi Box
              langsung dari galeri HP/PC Anda.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              {SITE_IMAGE_SLOTS.map((slot) => {
                const currentSrc =
                  storeSettings.siteImages?.[slot.key] || slot.defaultSrc;
                const isCustom = Boolean(storeSettings.siteImages?.[slot.key]);
                const isUploadingThis = uploadingSlot === slot.key;

                return (
                  <div
                    key={slot.key}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#D4A83A]/65 bg-[#FFF8F0] shadow-xs"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F6E9CC]">
                      <img
                        src={currentSrc}
                        alt={slot.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-[var(--font-bricolage)] text-sm font-extrabold text-[#4A2A1A]">
                        {slot.title}
                      </h3>
                      <p className="mt-1 flex-1 text-xs text-[#6E4A36]">
                        {slot.subtitle}
                      </p>

                      <div className="mt-3.5 flex items-center gap-2">
                        <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1F5C3F] px-3 py-2 text-xs font-bold text-white hover:bg-[#16442E]">
                          <ImagePlus className="h-3.5 w-3.5" />
                          <span>
                            {isUploadingThis ? "Mengunggah..." : "Ganti Foto"}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={isUploadingThis}
                            onChange={(e) => handleUploadSiteImage(slot.key, e)}
                            className="hidden"
                          />
                        </label>

                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => handleResetSiteImage(slot.key)}
                            title="Kembalikan foto bawaan"
                            className="inline-flex items-center justify-center rounded-xl border border-[#D4A83A] bg-[#FFF3D8] p-2 text-[#4A2A1A] hover:bg-[#F6E9CC]"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Galeri Dapur & Pesanan */}
          <div className="rounded-3xl border border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-[var(--font-bricolage)] text-xl font-extrabold text-[#4A2A1A]">
                  Galeri Dapur &amp; Pesanan (
                  {(storeSettings.galleryItems ?? GALLERY_ITEMS).length} Foto)
                </h2>
                <p className="mt-1 text-xs text-[#6E4A36] sm:text-sm">
                  Tambah foto baru, ganti foto, atau ubah judul keterangan
                  galeri di Beranda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#1DB954]">
                  <Plus className="h-4 w-4" />
                  <span>
                    {uploadingSlot === "new-gallery"
                      ? "Mengunggah..."
                      : "Tambah Foto Galeri"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploadingSlot === "new-gallery"}
                    onChange={handleAddGalleryPhoto}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleSaveSettings}
                  disabled={savingSettings}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F5C3F] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#16442E] disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>
                    {savingSettings ? "Menyimpan..." : "Simpan Keterangan"}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(storeSettings.galleryItems ?? GALLERY_ITEMS).map((photo) => {
                const isUploadingThis = uploadingSlot === photo.id;
                return (
                  <div
                    key={photo.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#D4A83A]/65 bg-[#FFF8F0] shadow-xs"
                  >
                    <div className="aspect-square w-full overflow-hidden bg-[#F6E9CC]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="space-y-2.5 p-3">
                      <input
                        type="text"
                        value={photo.caption}
                        onChange={(e) =>
                          handleUpdateGalleryCaption(photo.id, e.target.value)
                        }
                        placeholder="Judul foto..."
                        className="w-full rounded-lg border border-[#D4A83A]/70 bg-[#FFF3D8]/60 px-2.5 py-1.5 text-xs font-bold text-[#4A2A1A] focus:border-[#1F5C3F] focus:outline-none"
                      />
                      <div className="flex items-center gap-1.5">
                        <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-[#1F5C3F] bg-[#FFF3D8] py-1.5 text-[11px] font-bold text-[#1F5C3F] hover:bg-[#1F5C3F] hover:text-white">
                          <ImagePlus className="h-3 w-3" />
                          <span>{isUploadingThis ? "Upload..." : "Ganti"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={isUploadingThis}
                            onChange={(e) =>
                              handleReplaceGalleryPhoto(photo.id, e)
                            }
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => handleDeleteGalleryPhoto(photo.id)}
                          aria-label={`Hapus foto ${photo.caption}`}
                          className="inline-flex items-center justify-center rounded-lg border border-[#C8321E]/35 bg-[#FFF3D8] p-1.5 text-[#C8321E] hover:bg-[#C8321E] hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: KELOLA ULASAN */}
      {activeTab === "reviews" && (
        <div className="mt-5 space-y-3.5">
          {reviews.length === 0 ? (
            <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-10 text-center">
              <p className="text-sm font-semibold text-[#6E4A36]">
                Belum ada ulasan pelanggan.
              </p>
            </div>
          ) : (
            reviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D4A83A]/65 bg-[#FFF3D8] p-5 shadow-xs sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex gap-0.5 text-[#D4A83A]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#D4A83A]" />
                      ))}
                    </div>
                    <span className="text-sm font-extrabold text-[#1F5C3F]">
                      {rev.name}
                    </span>
                    <span className="text-xs text-[#6E4A36]">
                      · {rev.location}
                    </span>
                  </div>
                  <p className="text-sm italic text-[#4A2A1A]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteReview(rev)}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#C8321E]/40 bg-[#FFF8F0] px-3.5 py-2 text-xs font-bold text-[#C8321E] hover:bg-[#C8321E] hover:text-white sm:self-center"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: PENGATURAN WARUNG (MODE LIBUR & PENGUMUMAN) */}
      {activeTab === "settings" && (
        <div className="mt-5 max-w-2xl rounded-3xl border border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F5C3F] text-white">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-[var(--font-bricolage)] text-xl font-extrabold text-[#4A2A1A]">
                Status Warung &amp; Pengumuman
              </h2>
              <p className="text-xs text-[#6E4A36] sm:text-sm">
                Aktifkan Mode Libur jika warung tutup sementara, atau tulis
                pengumuman promo untuk tampil di bagian atas website.
              </p>
            </div>
          </div>

          {!settingsReady && (
            <div className="mt-4 rounded-xl border border-[#D4A83A] bg-[#FFF8F0] p-3.5 text-xs text-[#6E4A36]">
              <strong>Info:</strong> Jalankan tambahan tabel{" "}
              <code>store_settings</code> di Supabase SQL Editor agar fitur ini
              tersimpan ke database.
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="mt-6 space-y-5">
            {/* Toggle Mode Libur */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#D4A83A]/70 bg-[#FFF8F0] p-4">
              <div>
                <p className="text-sm font-extrabold text-[#4A2A1A]">
                  Mode Libur / Tutup Sementara
                </p>
                <p className="mt-0.5 text-xs text-[#6E4A36]">
                  Jika aktif, status jam buka di website otomatis berubah jadi{" "}
                  <strong className="text-[#C8321E]">Sedang Libur</strong>.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={storeSettings.isHoliday}
                onClick={() =>
                  setStoreSettings((prev) => ({
                    ...prev,
                    isHoliday: !prev.isHoliday,
                  }))
                }
                className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full transition-colors ${
                  storeSettings.isHoliday ? "bg-[#C8321E]" : "bg-[#D4A83A]/50"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                    storeSettings.isHoliday ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Pesan Pengumuman */}
            <div>
              <label
                htmlFor="store-announcement"
                className="block text-sm font-bold text-[#4A2A1A]"
              >
                Pesan Pengumuman di Atas Website (Opsional)
              </label>
              <textarea
                id="store-announcement"
                rows={3}
                maxLength={180}
                value={storeSettings.announcement}
                onChange={(e) =>
                  setStoreSettings((prev) => ({
                    ...prev,
                    announcement: e.target.value,
                  }))
                }
                placeholder="Contoh: Hari ini warung libur acara keluarga, buka kembali besok jam 10.00 WIB — atau: Open PO Nasi Box Jumat Berkah!"
                className="mt-1.5 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-4 py-3 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/60 focus:border-[#1F5C3F] focus:outline-none"
              />
              <p className="mt-1 text-xs text-[#6E4A36]">
                Kosongkan dan matikan Mode Libur jika tidak ingin menampilkan
                banner pengumuman.
              </p>
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1F5C3F] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#16442E] disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>
                {savingSettings ? "Menyimpan..." : "Simpan Pengaturan Warung"}
              </span>
            </button>
          </form>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT MENU */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#2A160D]/70 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-[#D4A83A] bg-[#FFF8F0] p-6 shadow-2xl animate-page-in">
            <div className="mb-5 flex items-center justify-between border-b border-[#D4A83A]/35 pb-3">
              <h2 className="font-[var(--font-bricolage)] text-xl font-extrabold text-[#1F5C3F]">
                {editingId ? "Edit Menu" : "Tambah Menu Baru"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-1.5 text-[#4A2A1A]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleSaveMenu} className="space-y-4">
              {/* Upload Foto */}
              <div>
                <label className="block text-xs font-bold text-[#4A2A1A] sm:text-sm">
                  Foto Masakan
                </label>
                <div className="mt-2 flex items-center gap-4">
                  <img
                    src={form.image}
                    alt="Preview"
                    className="h-20 w-24 rounded-xl border border-[#D4A83A] object-cover"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#1F5C3F] bg-[#FFF3D8] px-4 py-2.5 text-xs font-bold text-[#1F5C3F] hover:bg-[#1F5C3F] hover:text-white">
                    <ImagePlus className="h-4 w-4" />
                    <span>
                      {uploading ? "Mengunggah..." : "Pilih Foto dari HP/PC"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#4A2A1A]">
                    Nama Menu *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Contoh: Soto Betawi"
                    className="mt-1 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF3D8]/60 px-3.5 py-2.5 text-sm text-[#4A2A1A] focus:border-[#1F5C3F] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A2A1A]">
                    Harga (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1000}
                    step={500}
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    placeholder="Contoh: 25000"
                    className="mt-1 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF3D8]/60 px-3.5 py-2.5 text-sm text-[#4A2A1A] focus:border-[#1F5C3F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A2A1A]">
                  Kategori
                </label>
                <div className="mt-1.5 grid grid-cols-4 gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, category: cat }))
                      }
                      className={`rounded-xl border py-2 text-xs font-bold ${
                        form.category === cat
                          ? "border-[#1F5C3F] bg-[#1F5C3F] text-white"
                          : "border-[#D4A83A]/70 bg-[#FFF3D8] text-[#4A2A1A]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A2A1A]">
                  Deskripsi Singkat
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Jelaskan cita rasa dan bahan utamanya..."
                  className="mt-1 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF3D8]/60 px-3.5 py-2.5 text-sm text-[#4A2A1A] focus:border-[#1F5C3F] focus:outline-none"
                />
              </div>

              {/* Checkboxes */}
              <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-[#D4A83A]/45 bg-[#FFF3D8]/70 p-3.5 text-xs font-bold text-[#4A2A1A]">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isSpicy}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, isSpicy: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#C8321E]"
                  />
                  <span>Rasa Pedas</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isFavorite}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        isFavorite: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#1F5C3F]"
                  />
                  <span>Menu Favorit</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isFeaturedHome}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        isFeaturedHome: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#1F5C3F]"
                  />
                  <span>Tampil di Beranda</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isAvailable}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        isAvailable: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#1F5C3F]"
                  />
                  <span>Tersedia Hari Ini</span>
                </label>
              </div>

              {formError && (
                <p className="rounded-xl border border-[#C8321E]/40 bg-[#C8321E]/10 px-3.5 py-2.5 text-xs font-bold text-[#C8321E]">
                  {formError}
                </p>
              )}

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 rounded-xl border border-[#D4A83A] bg-[#FFF3D8] py-3 text-sm font-bold text-[#4A2A1A]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="flex-1 rounded-xl bg-[#1F5C3F] py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#16442E] disabled:opacity-60"
                >
                  {saving ? "Menyimpan..." : "Simpan Menu"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
