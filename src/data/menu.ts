export type MenuCategory = "Semua" | "Lauk" | "Sayur" | "Gorengan" | "Paket";

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, "Semua">;
  image: string;
  isSpicy?: boolean;
  isFavorite?: boolean;
  isFeaturedHome?: boolean;
  isAvailable?: boolean;
  sortOrder?: number;
}

export interface CateringService {
  id: string;
  title: string;
  description: string;
  startPrice: string;
  minOrder: string;
  badge?: string;
  iconName: "utensils" | "package" | "chefHat";
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PortionOption {
  id: string;
  label: string;
  price: number;
  subtitle: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "Semua",
  "Lauk",
  "Sayur",
  "Gorengan",
  "Paket",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "oblok-nila",
    slug: "oblok-nila",
    name: "Oblok Nila",
    description:
      "Ikan nila segar dimasak dengan bumbu kuning khas Betawi, daun kemangi harum, dan potongan tomat hijau segar.",
    price: 28000,
    category: "Lauk",
    image: "/images/oblok-nila.jpg",
    isFavorite: true,
    isFeaturedHome: true,
  },
  {
    id: "sayur-bandeng-pucung",
    slug: "sayur-bandeng-pucung",
    name: "Sayur Bandeng Pucung",
    description:
      "Ikan bandeng berkuah hitam gurih dari kluwek pilihan dengan sentuhan asam segar dan cabai rawit utuh.",
    price: 30000,
    category: "Sayur",
    image: "/images/sayur-bandeng-pucung.jpg",
    isSpicy: false,
    isFavorite: true,
    isFeaturedHome: true,
  },
  {
    id: "sayur-asem",
    slug: "sayur-asem",
    name: "Sayur Asem",
    description:
      "Kuah asam manis menyegarkan dengan jagung manis, melinjo, labu siam, kacang panjang, dan kacang tanah.",
    price: 15000,
    category: "Sayur",
    image: "/images/sayur-asem.jpg",
    isFeaturedHome: true,
  },
  {
    id: "ayam-goreng",
    slug: "ayam-goreng",
    name: "Ayam Goreng",
    description:
      "Ayam ungkep bumbu rempah tradisional, digoreng garing keemasan di luar dan tetap lembut juicy di dalam.",
    price: 24000,
    category: "Lauk",
    image: "/images/ayam-goreng.jpg",
    isFeaturedHome: true,
  },
  {
    id: "ayam-goreng-kecap",
    slug: "ayam-goreng-kecap",
    name: "Ayam Goreng Kecap",
    description:
      "Ayam goreng empuk berbalut bumbu kecap manis kental, tumisan bawang merah, dan keharuman rempah nusantara.",
    price: 26000,
    category: "Lauk",
    image: "/images/ayam-goreng-kecap.jpg",
    isFeaturedHome: true,
  },
  {
    id: "telor-balado",
    slug: "telor-balado",
    name: "Telor Balado",
    description:
      "Telur rebus goreng yang dibalut sambal balado merah merona, pedas manis gurih menggugah selera.",
    price: 12000,
    category: "Lauk",
    image: "/images/telor-balado.jpg",
    isSpicy: true,
    isFeaturedHome: true,
  },
  {
    id: "tempe-tahu",
    slug: "tempe-tahu",
    name: "Tempe-Tahu",
    description:
      "Paket tempe dan tahu goreng kuning renyah dengan bumbu ketumbar bawang putih yang gurih meresap.",
    price: 10000,
    category: "Gorengan",
    image: "/images/tempe-tahu.jpg",
    isFeaturedHome: true,
  },
  {
    id: "jengkol-balado",
    slug: "jengkol-balado",
    name: "Jengkol Balado",
    description:
      "Jengkol pulen empuk diolah khusus tanpa bau, dimasak dengan sambal balado merah pedas khas dapur Betawi.",
    price: 22000,
    category: "Lauk",
    image: "/images/jengkol-balado.jpg",
    isSpicy: true,
    isFeaturedHome: true,
  },
  {
    id: "paket-nasi-box",
    slug: "paket-nasi-box-betawi-komplit",
    name: "Paket Nasi Box Betawi Komplit",
    description:
      "Nasi putih pulen hangat lengkap dengan Oblok Nila atau Ayam Goreng, Telor Balado, Tempe-Tahu, Sayur Asem, lalapan, dan sambal terasi.",
    price: 38000,
    category: "Paket",
    image: "/images/paket-nasi-box.jpg",
    isSpicy: true,
    isFavorite: true,
    isFeaturedHome: false,
  },
  {
    id: "semur-daging",
    slug: "semur-daging-betawi",
    name: "Semur Daging Betawi",
    description:
      "Daging sapi empuk dengan bumbu kecap manis, pala, cengkeh, dan taburan bawang goreng renyah.",
    price: 32000,
    category: "Lauk",
    image: "/images/semur-daging.jpg",
    isFavorite: true,
    isFeaturedHome: false,
  },
];

export const CATERING_SERVICES: CateringService[] = [
  {
    id: "pesan-harian",
    title: "Pesan Harian",
    description:
      "Cocok untuk makan siang keluarga, ibu rumah tangga, atau pekerja di sekitar Cakung dan Jakarta Timur.",
    startPrice: "Mulai Rp 15.000 / porsi",
    minOrder: "Minimal order 1 porsi",
    iconName: "utensils",
  },
  {
    id: "nasi-box",
    title: "Nasi Box",
    description:
      "Solusi praktis dan rapi untuk rapat kantor, syukuran, pengajian, atau Jumat Berkah dengan lauk komplit.",
    startPrice: "Mulai Rp 35.000 / box",
    minOrder: "Minimal order 15 box",
    badge: "Terlaris",
    iconName: "package",
  },
  {
    id: "catering-acara",
    title: "Catering Acara",
    description:
      "Hidangan prasmanan otentik Betawi untuk arisan keluarga, lamaran, selamatan, hingga acara kantor.",
    startPrice: "Mulai Rp 45.000 / porsi",
    minOrder: "Minimal order 30 porsi",
    iconName: "chefHat",
  },
];

export const ORDER_STEPS = [
  {
    step: 1,
    title: "Pilih Menu",
    description:
      "Lihat daftar masakan Betawi favorit atau paket acara yang sesuai selera Anda.",
  },
  {
    step: 2,
    title: "Hubungi WhatsApp",
    description:
      "Klik tombol pesan untuk langsung terhubung ke WhatsApp Mpok Tati.",
  },
  {
    step: 3,
    title: "Konfirmasi",
    description:
      "Konfirmasi jumlah porsi, jam pengantaran, dan permintaan bumbu khusus.",
  },
  {
    step: 4,
    title: "Pesanan Siap/Diantar",
    description:
      "Masakan dimasak segar dadakan, lalu siap diambil di warung atau diantar ke lokasi.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ibu Rina",
    location: "Cakung Barat",
    quote:
      "Oblok Nilanya juara banget! Bumbunya melimpah, kuah kuningnya segar nggak amis sama sekali. Anak-anak di rumah langsung lahap.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Pak Hendra",
    location: "Karyawan Swasta, Pulogadung",
    quote:
      "Pesan 40 nasi box untuk rapat kantor di Pulogadung, datang tepat waktu, nasi masih hangat, dan semua teman kantor puji rasanya!",
    rating: 5,
  },
  {
    id: "t3",
    name: "Mba Sari",
    location: "Penggilingan",
    quote:
      "Jengkol baladonya empuk banget dan nggak bau. Sayur Bandeng Pucungnya juga bikin kangen masakan nenek dulu. Wajib coba!",
    rating: 5,
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    src: "/images/paket-nasi-box.jpg",
    alt: "Sajian komplit masakan Betawi di atas daun pisang",
    caption: "Paket Komplit Daun Pisang",
  },
  {
    id: "g2",
    src: "/images/ayam-goreng-kecap.jpg",
    alt: "Ayam Goreng Kecap Betawi berkilau rempah",
    caption: "Ayam Goreng Kecap",
  },
  {
    id: "g3",
    src: "/images/telor-balado.jpg",
    alt: "Telor Balado pedas manis gurih",
    caption: "Telor Balado Pedas",
  },
  {
    id: "g4",
    src: "/images/sayur-bandeng-pucung.jpg",
    alt: "Sayur Bandeng Pucung khas Betawi",
    caption: "Sayur Bandeng Pucung",
  },
  {
    id: "g5",
    src: "/images/catering-nasi-box.jpg",
    alt: "Pesanan Nasi Box siap antar untuk acara",
    caption: "Pesanan Nasi Box Acara",
  },
  {
    id: "g6",
    src: "/images/semur-daging.jpg",
    alt: "Semur Daging Betawi empuk berempah",
    caption: "Semur Daging Betawi",
  },
  {
    id: "g7",
    src: "/images/tempe-tahu.jpg",
    alt: "Tempe dan Tahu goreng kuning renyah",
    caption: "Tempe-Tahu Goreng",
  },
  {
    id: "g8",
    src: "/images/oblok-nila.jpg",
    alt: "Oblok Nila kuah kuning segar dengan kemangi",
    caption: "Oblok Nila Spesial",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Jam berapa Warung Masakan Betawi ARKA buka?",
    answer:
      "Kami buka setiap hari (Senin – Minggu) pukul 10.00 – 17.00 WIB. Untuk pesanan catering atau nasi box pagi hari, dapat kami siapkan lebih awal sesuai kesepakatan lewat WhatsApp.",
  },
  {
    id: "faq-2",
    question: "Berapa minimal pesanan untuk Nasi Box dan Catering?",
    answer:
      "Untuk pesanan harian tidak ada minimal order (bisa pesan 1 porsi). Untuk Nasi Box minimal 15 box, sedangkan Catering prasmanan acara minimal 30 porsi. Mohon konfirmasi minimal H-2 untuk pesanan jumlah besar.",
  },
  {
    id: "faq-3",
    question: "Area mana saja yang dilayani untuk pesan antar?",
    answer:
      "Kami melayani pengantaran langsung untuk area Cakung Barat, Cakung Timur, Penggilingan, Pulogadung, Kelapa Gading, Harapan Indah, dan seluruh wilayah Jakarta Timur serta sekitarnya melalui kurir lokal atau ojek online.",
  },
  {
    id: "faq-4",
    question: "Apa saja metode pembayaran yang tersedia?",
    answer:
      "Pembayaran bisa dilakukan secara tunai (COD/di warung), transfer bank (BCA/Mandiri/BRI), maupun QRIS. Untuk pesanan Nasi Box & Catering diperlukan DP 50% saat konfirmasi jadwal.",
  },
  {
    id: "faq-5",
    question: "Apakah bisa custom menu atau tingkat kepedasan untuk pesanan acara?",
    answer:
      "Tentu saja bisa! Anda dapat memilih kombinasi lauk, memisahkan sambal, mengurangi level pedas untuk anak-anak, atau menyesuaikan isi paket dengan anggaran acara Anda. Langsung diskusi dengan Mpok Tati lewat WhatsApp ya.",
  },
];

export const PORTION_OPTIONS: PortionOption[] = [
  {
    id: "reguler",
    label: "Porsi Reguler",
    price: 38000,
    subtitle: "Cocok untuk makan siang personal",
  },
  {
    id: "jumbo",
    label: "Porsi Jumbo",
    price: 48000,
    subtitle: "Lauk lebih besar & ekstra sambal",
  },
  {
    id: "nasi-box",
    label: "Paket Nasi Box",
    price: 42000,
    subtitle: "Kemasan box rapi + kerupuk & air mineral",
  },
];
