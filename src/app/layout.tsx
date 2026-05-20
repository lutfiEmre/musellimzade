import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Müsellimzade Yumurta - Kayseri'nin En Kaliteli Yumurta Üreticisi | Taze Yumurta Fiyatları",
  description: "Kayseri Melikgazi'de 20 yıllık deneyimle kaliteli ve taze yumurta üretimi. Güncel yumurta fiyatları, Sarı Duble, Beyaz Duble, Yeni Ana yumurta çeşitleri. En uygun fiyat garantisi ile taze yumurta siparişi.",
  keywords: [
    "yumurta",
    "taze yumurta", 
    "kaliteli yumurta",
    "yumurta fiyatları",
    "müsellimzade yumurta",
    "kayseri yumurta",
    "melikgazi yumurta",
    "sarı duble yumurta",
    "beyaz duble yumurta",
    "yeni ana yumurta",
    "yarka yumurta",
    "piliç yumurta",
    "klavuz yumurta",
    "yumurta üreticisi",
    "yumurta tedarikçisi",
    "organik yumurta",
    "doğal yumurta",
    "taze yumurta siparişi",
    "yumurta fiyat listesi",
    "en ucuz yumurta",
    "güncel yumurta fiyatları"
  ],
  authors: [{ name: "Müsellimzade Yumurta" }],
  creator: "Müsellimzade Yumurta",
  publisher: "Müsellimzade Yumurta",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://musellimzadeyumurta.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Müsellimzade Yumurta - Kayseri'nin En Kaliteli Yumurta Üreticisi",
    description: "Kayseri Melikgazi'de 20 yıllık deneyimle kaliteli ve taze yumurta üretimi. Güncel fiyatlar ve profesyonel hizmet.",
    url: 'https://musellimzadeyumurta.com',
    siteName: 'Müsellimzade Yumurta',
    locale: 'tr_TR',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Müsellimzade Yumurta - Kaliteli ve Taze Yumurta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Müsellimzade Yumurta - Kayseri'nin En Kaliteli Yumurta Üreticisi",
    description: "Kayseri Melikgazi'de 20 yıllık deneyimle kaliteli ve taze yumurta üretimi. Güncel fiyatlar ve profesyonel hizmet.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
