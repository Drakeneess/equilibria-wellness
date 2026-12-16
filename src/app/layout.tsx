import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./seo-accessibility.css";
import "./institution.css";
import "./christmas.css";
import "./new-year.css";
import { WellnessNewYear } from "@/components/WellnessNewYear";
import { WellnessChristmas } from "@/components/WellnessChristmas";

export const metadata: Metadata = {
  "metadataBase": new URL("https://wellness.equilibria.cloud"),
  "title": "Bienestar holístico y cuencos en La Paz | Equilibria Wellness",
  "description": "Descubre experiencias sensoriales, cuencos y rituales de bienestar corporal en Equilibria Wellness, La Paz, Bolivia. Consulta disponibilidad y reserva tu sesión.",
  "alternates": {
    "canonical": "/"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Bienestar holístico y cuencos en La Paz | Equilibria Wellness",
    "description": "Descubre experiencias sensoriales, cuencos y rituales de bienestar corporal en Equilibria Wellness, La Paz, Bolivia. Consulta disponibilidad y reserva tu sesión.",
    "url": "/",
    "siteName": "Equilibria Wellness",
    "locale": "es_BO",
    "type": "website",
    "images": [
      {
        "url": "/images/hero-wellness.webp",
        "alt": "Bienestar holístico y cuencos en La Paz | Equilibria Wellness"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Bienestar holístico y cuencos en La Paz | Equilibria Wellness",
    "description": "Descubre experiencias sensoriales, cuencos y rituales de bienestar corporal en Equilibria Wellness, La Paz, Bolivia. Consulta disponibilidad y reserva tu sesión.",
    "images": [
      "/images/hero-wellness.webp"
    ]
  },
  "icons": {
    "icon": [
      {
        "url": "/brand/favicon.svg",
        "type": "image/svg+xml",
        "sizes": "any"
      }
    ]
  }
};

export const viewport: Viewport = { themeColor: "#19110d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-BO">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Marcellus&display=swap" rel="stylesheet" />
      </head>
      <body>{children}<WellnessChristmas /><WellnessNewYear /></body>
    </html>
  );
}
