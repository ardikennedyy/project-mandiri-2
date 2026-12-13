import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Warung Masakan Betawi ARKA",
    short_name: "Warung ARKA",
    description:
      "Masakan rumahan khas Betawi otentik di Cakung Barat, Jakarta Timur — Gurih, Sedap, Bumbu Melimpah!",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8F0",
    theme_color: "#1F5C3F",
    orientation: "portrait",
    lang: "id",
    categories: ["food", "shopping"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Daftar Menu",
        short_name: "Menu",
        url: "/menu",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Paket & Catering",
        short_name: "Paket",
        url: "/detail-paket",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Dapur Admin (Pengelola)",
        short_name: "Admin",
        url: "/admin",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
