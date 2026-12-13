export const WA_PRIMARY_NUMBER = "628979730665";
export const WA_PRIMARY_DISPLAY = "0897-9730-665 (Arie)";
export const WA_SECONDARY_NUMBER = "6285810651514";
export const WA_SECONDARY_DISPLAY = "0858-1065-1514 (Mpok Tati)";

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("Rp", "Rp ");
}

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = WA_PRIMARY_NUMBER
): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMenuOrderUrl(menuName: string, price: number): string {
  const text = `Halo Bang Arie, saya ingin memesan *${menuName}* (${formatRupiah(price)}) dari Warung Masakan Betawi ARKA. Apakah masih tersedia hari ini?`;
  return buildWhatsAppUrl(text);
}

export function buildGeneralOrderUrl(): string {
  const text =
    "Halo Bang Arie, saya ingin bertanya dan memesan masakan dari Warung Masakan Betawi ARKA.";
  return buildWhatsAppUrl(text);
}

export function buildCateringOrderUrl(serviceTitle: string): string {
  const text = `Halo Bang Arie, saya tertarik dengan layanan *${serviceTitle}* dari Warung Masakan Betawi ARKA. Bisa dibantu info detail dan ketersediaannya?`;
  return buildWhatsAppUrl(text);
}
