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
  title: {
    default: "CyberLiterature",
    template: "%s | CyberLiterature",
  },

  description: "Apps thats help you more aware about your Digital Behaviour, Cybercrime issue on Indonesian.",

  keywords: [ // Pengaruh kecil, tapi masih kepake buat: search engine kecil,internal search,fallback SEO
    "cyber literature",
    "apps learning",
    "learning",
    "gamify education Cybercrime",
    "literatur digital",
    "Cybercrime"
  ],

  authors: [{ name: "Abdii_" }],
  creator: "Abdii_",
  publisher: "CyberLiterature",

  // Ngasih tau Google: boleh di-index boleh follow link boleh preview gambar besar
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  // Penting buat: WhatsApp Facebook Discord LinkedIn
  openGraph: {
    title: "CyberLiterature",
    description:
      "Platform literatur digital dan karya naratif interaktif.",
    url: "https://cyberliterature.com",
    siteName: "CyberLiterature",
    images: [
      {
        url: "https://cyberliterature.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "CyberLiterature Preview",
      },
    ],
    locale: "id_ID",
    type: "website",
  },


};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
