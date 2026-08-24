import type { Metadata } from "next";
import "./globals.css";
import { FontLinks } from "@/components/FontLinks";
import { COMPANY } from "@/lib/company";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "WIQUIA SAS - Energía Solar Inteligente para Colombia",
  description: COMPANY.description,
  keywords: [
    "paneles solares",
    "energía solar",
    "WIQUIA SAS",
    "instalación solar Colombia",
    "fotovoltaica",
  ],
  openGraph: {
    title: `${COMPANY.name} · Energía Solar Inteligente`,
    description: COMPANY.description,
    images: [IMAGES.hero],
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-background font-body-md text-on-background antialiased overflow-x-hidden">
        <link rel="stylesheet" href="/_next/static/css/app/layout.css" precedence="high" />
        <FontLinks />
        {children}
      </body>
    </html>
  );
}
