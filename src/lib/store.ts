import { MENU_ITEMS, TESTIMONIALS, type MenuItem, type Testimonial } from "@/data/menu";
import { getSupabaseClient } from "./supabase";

export interface ReviewItem extends Testimonial {
  createdAt?: string;
}

export interface SiteImages {
  heroImage?: string;
  storyImage?: string;
  paketImage?: string;
}

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface StoreSettings {
  isHoliday: boolean;
  announcement: string;
  siteImages?: SiteImages;
  galleryItems?: GalleryPhotoItem[];
}

interface DbMenuRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: MenuItem["category"];
  image: string;
  is_spicy: boolean;
  is_favorite: boolean;
  is_featured_home: boolean;
  is_available: boolean;
  sort_order: number;
}

interface DbReviewRow {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  created_at: string;
}

// =========================================================
// In-Memory Cache + Request Deduplication (Instant Page Nav)
// =========================================================
const CACHE_TTL_MS = 45_000;

let menusCache: {
  data: { items: MenuItem[]; source: "supabase" | "fallback"; error?: string };
  ts: number;
} | null = null;
let menusInFlight: Promise<{
  items: MenuItem[];
  source: "supabase" | "fallback";
  error?: string;
}> | null = null;

let reviewsCache: {
  data: { items: ReviewItem[]; source: "supabase" | "fallback"; error?: string };
  ts: number;
} | null = null;
let reviewsInFlight: Promise<{
  items: ReviewItem[];
  source: "supabase" | "fallback";
  error?: string;
}> | null = null;

let settingsCache: {
  data: { settings: StoreSettings; source: "supabase" | "fallback"; error?: string };
  ts: number;
} | null = null;
let settingsInFlight: Promise<{
  settings: StoreSettings;
  source: "supabase" | "fallback";
  error?: string;
}> | null = null;

export function invalidateMenusCache() {
  menusCache = null;
}

export function invalidateReviewsCache() {
  reviewsCache = null;
}

export function invalidateSettingsCache() {
  settingsCache = null;
}

function mapDbMenu(row: DbMenuRow): MenuItem {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    price: row.price,
    category: row.category,
    image: row.image,
    isSpicy: row.is_spicy,
    isFavorite: row.is_favorite,
    isFeaturedHome: row.is_featured_home,
    isAvailable: row.is_available,
    sortOrder: row.sort_order,
  };
}

export async function fetchMenus(forceRefresh = false): Promise<{
  items: MenuItem[];
  source: "supabase" | "fallback";
  error?: string;
}> {
  if (
    !forceRefresh &&
    menusCache &&
    Date.now() - menusCache.ts < CACHE_TTL_MS
  ) {
    return menusCache.data;
  }

  if (!forceRefresh && menusInFlight) {
    return menusInFlight;
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return { items: MENU_ITEMS, source: "fallback" };
  }

  menusInFlight = (async () => {
    const { data, error } = await supabase
      .from("menus")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error || !data) {
      return {
        items: MENU_ITEMS,
        source: "fallback" as const,
        error: error?.message,
      };
    }

    const result = {
      items: (data as DbMenuRow[]).map(mapDbMenu),
      source: "supabase" as const,
    };
    menusCache = { data: result, ts: Date.now() };
    return result;
  })();

  try {
    return await menusInFlight;
  } finally {
    menusInFlight = null;
  }
}

export async function upsertMenu(
  item: MenuItem & { sortOrder?: number }
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const payload = {
    id: item.id,
    slug: item.slug,
    name: item.name,
    description: item.description,
    price: item.price,
    category: item.category,
    image: item.image,
    is_spicy: Boolean(item.isSpicy),
    is_favorite: Boolean(item.isFavorite),
    is_featured_home: Boolean(item.isFeaturedHome),
    is_available: item.isAvailable !== false,
    sort_order: item.sortOrder ?? 99,
  };

  const { error } = await supabase
    .from("menus")
    .upsert(payload, { onConflict: "id" });

  if (error) {
    return { ok: false, error: error.message };
  }
  invalidateMenusCache();
  return { ok: true };
}

export async function toggleMenuAvailability(
  id: string,
  isAvailable: boolean
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase
    .from("menus")
    .update({ is_available: isAvailable })
    .eq("id", id);

  if (error) {
    return { ok: false, error: error.message };
  }
  invalidateMenusCache();
  return { ok: true };
}

export async function markAllMenusAvailable(): Promise<{
  ok: boolean;
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase
    .from("menus")
    .update({ is_available: true })
    .neq("is_available", true);

  if (error) {
    return { ok: false, error: error.message };
  }
  invalidateMenusCache();
  return { ok: true };
}

export async function updateMenuOrderBatch(
  orderedIds: string[]
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const results = await Promise.all(
    orderedIds.map((id, idx) =>
      supabase
        .from("menus")
        .update({ sort_order: idx + 1 })
        .eq("id", id)
    )
  );

  const failed = results.find((r) => r.error);
  if (failed?.error) {
    return { ok: false, error: failed.error.message };
  }
  invalidateMenusCache();
  return { ok: true };
}

export async function fetchStoreSettings(forceRefresh = false): Promise<{
  settings: StoreSettings;
  source: "supabase" | "fallback";
  error?: string;
}> {
  if (
    !forceRefresh &&
    settingsCache &&
    Date.now() - settingsCache.ts < CACHE_TTL_MS
  ) {
    return settingsCache.data;
  }

  if (!forceRefresh && settingsInFlight) {
    return settingsInFlight;
  }

  const fallback: StoreSettings = {
    isHoliday: false,
    announcement: "",
    siteImages: {},
    galleryItems: [],
  };
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { settings: fallback, source: "fallback" };
  }

  settingsInFlight = (async () => {
    const { data, error } = await supabase
      .from("store_settings")
      .select("*")
      .eq("id", "main")
      .maybeSingle();

    if (error || !data) {
      return {
        settings: fallback,
        source: "fallback" as const,
        error: error?.message,
      };
    }

    const result = {
      settings: {
        isHoliday: Boolean(data.is_holiday),
        announcement: String(data.announcement ?? ""),
        siteImages:
          data.site_images && typeof data.site_images === "object"
            ? (data.site_images as SiteImages)
            : {},
        galleryItems: Array.isArray(data.gallery_items)
          ? (data.gallery_items as GalleryPhotoItem[])
          : [],
      },
      source: "supabase" as const,
    };
    settingsCache = { data: result, ts: Date.now() };
    return result;
  })();

  try {
    return await settingsInFlight;
  } finally {
    settingsInFlight = null;
  }
}

export async function updateStoreSettings(
  settings: StoreSettings
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase.from("store_settings").upsert(
    {
      id: "main",
      is_holiday: settings.isHoliday,
      announcement: settings.announcement.trim(),
      site_images: settings.siteImages ?? {},
      gallery_items: settings.galleryItems ?? [],
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  if (error) {
    return { ok: false, error: error.message };
  }
  invalidateSettingsCache();
  return { ok: true };
}

export async function deleteMenu(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase.from("menus").delete().eq("id", id);
  if (error) {
    return { ok: false, error: error.message };
  }
  invalidateMenusCache();
  return { ok: true };
}

export async function uploadMenuImage(
  file: File
): Promise<{ ok: boolean; url?: string; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  if (!file.type.startsWith("image/")) {
    return {
      ok: false,
      error: "File harus berupa gambar (JPG, PNG, atau WEBP).",
    };
  }

  if (file.size > 5 * 1024 * 1024) {
    return {
      ok: false,
      error: "Ukuran foto maksimal 5 MB agar cepat dimuat pembeli.",
    };
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("menu-images")
    .upload(safeName, file, {
      cacheControl: "3600",
      upsert: true,
    });

  if (uploadError) {
    return { ok: false, error: uploadError.message };
  }

  const { data } = supabase.storage.from("menu-images").getPublicUrl(safeName);
  return { ok: true, url: data.publicUrl };
}

export async function fetchReviews(forceRefresh = false): Promise<{
  items: ReviewItem[];
  source: "supabase" | "fallback";
  error?: string;
}> {
  if (
    !forceRefresh &&
    reviewsCache &&
    Date.now() - reviewsCache.ts < CACHE_TTL_MS
  ) {
    return reviewsCache.data;
  }

  if (!forceRefresh && reviewsInFlight) {
    return reviewsInFlight;
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return { items: TESTIMONIALS, source: "fallback" };
  }

  reviewsInFlight = (async () => {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) {
      return {
        items: TESTIMONIALS,
        source: "fallback" as const,
        error: error?.message,
      };
    }

    const result = {
      items: (data as DbReviewRow[]).map((row) => ({
        id: row.id,
        name: row.name,
        location: row.location,
        quote: row.quote,
        rating: row.rating,
        createdAt: row.created_at,
      })),
      source: "supabase" as const,
    };
    reviewsCache = { data: result, ts: Date.now() };
    return result;
  })();

  try {
    return await reviewsInFlight;
  } finally {
    reviewsInFlight = null;
  }
}

export async function submitReview(input: {
  name: string;
  location: string;
  quote: string;
  rating: number;
}): Promise<{ ok: boolean; review?: ReviewItem; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      name: input.name.trim(),
      location: input.location.trim(),
      quote: input.quote.trim(),
      rating: input.rating,
    })
    .select("*")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message || "Gagal menyimpan ulasan." };
  }

  invalidateReviewsCache();
  const row = data as DbReviewRow;
  return {
    ok: true,
    review: {
      id: row.id,
      name: row.name,
      location: row.location,
      quote: row.quote,
      rating: row.rating,
      createdAt: row.created_at,
    },
  };
}

export async function deleteReview(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase.from("reviews").delete().eq("id", id);
  if (error) {
    return { ok: false, error: error.message };
  }
  invalidateReviewsCache();
  return { ok: true };
}
