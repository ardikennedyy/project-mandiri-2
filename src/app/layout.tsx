import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Nunito } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { CartDrawer } from "@/components/CartDrawer";
import { ScrollEnhancements } from "@/components/ScrollEnhancements";
import { StoreAnnouncementBanner } from "@/components/StoreAnnouncementBanner";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { PwaInstallPrompt } from "@/components/PwaInstallPrompt";
import { WelcomeSplash } from "@/components/WelcomeSplash";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1F5C3F" },
    { media: "(prefers-color-scheme: dark)", color: "#16110D" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Warung Masakan Betawi ARKA",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Warung ARKA",
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
  title: "Warung Masakan Betawi ARKA | Gurih, Sedap, Bumbu Melimpah!",
  description:
    "Masakan rumahan khas Betawi otentik di Cakung Barat, Jakarta Timur. Sedia Oblok Nila, Sayur Bandeng Pucung, Sayur Asem, Nasi Box, dan Catering Acara. Buka setiap hari 10.00 - 17.00 WIB.",
  keywords: [
    "Warung Masakan Betawi ARKA",
    "Masakan Betawi Cakung Barat",
    "Oblok Nila Jakarta Timur",
    "Sayur Bandeng Pucung",
    "Nasi Box Betawi",
    "Catering Betawi Jakarta Timur",
  ],
  openGraph: {
    title: "Warung Masakan Betawi ARKA — Gurih, Sedap, Bumbu Melimpah!",
    description:
      "Masakan rumahan khas Betawi otentik racikan Mpok Tati di Cakung Barat, Jakarta Timur. Sedia makan harian, Nasi Box, dan Catering Acara.",
    type: "website",
    locale: "id_ID",
    siteName: "Warung Masakan Betawi ARKA",
    images: [
      {
        url: "/images/oblok-nila.jpg",
        width: 1200,
        height: 630,
        alt: "Oblok Nila khas Betawi — Warung Masakan Betawi ARKA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Warung Masakan Betawi ARKA | Gurih, Sedap, Bumbu Melimpah!",
    description:
      "Masakan rumahan Betawi otentik di Cakung Barat, Jakarta Timur. Buka setiap hari 10.00 – 17.00 WIB.",
    images: ["/images/oblok-nila.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${nunito.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('warung-arka-theme-v1');if(t==='dark'){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#FFF8F0] text-[#4A2A1A] antialiased">
        <ThemeProvider>
          <CartProvider>
            <WelcomeSplash />
            <ScrollEnhancements />
            <Navbar />
            <StoreAnnouncementBanner />
            <main className="animate-page-in flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <FloatingWhatsApp />
            <PwaInstallPrompt />
            <MobileBottomNav />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
