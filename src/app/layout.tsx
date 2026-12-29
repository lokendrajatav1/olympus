import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/inter-tight/800.css";
import "@fontsource/inter-tight/900.css";
import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { GYM_INFO } from "@/lib/olympus-data";
import "./globals.css";

const SITE_TITLE =
  "Olympus Arena Gym Indore | Best Gym in Scheme No 94, Strength & Fitness Club";
const SITE_DESCRIPTION =
  "Join Olympus Arena Gym at 291 EB, behind Bombay Chemist, Scheme No 94, Indore. Strength training, heavy dumbbells, cardio, spin classes, certified trainers & plans from ₹1,500/mo. Call or WhatsApp 9981198106 for a free trial.";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(GYM_INFO.siteUrl),
  title: {
    default: SITE_TITLE,
    template: "%s | Olympus Arena Gym Indore",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Olympus Arena Gym",
  keywords: [
    "Olympus Arena Gym",
    "Olympus Arena Indore",
    "Olympus Arena Gym Scheme No 94",
    "Best gym in Scheme No 94 Indore",
    "Gym near Bombay Chemist Indore",
    "Gym in EB Sector Indore",
    "Gym near Ring Road Indore",
    "Best gym near Vijay Nagar Indore",
    "Strength training gym Indore",
    "Weight loss gym in Indore",
    "Muscle gain gym Indore",
    "Personal trainer in Scheme No 94 Indore",
    "Unisex gym in Indore 452010",
    "Cardio and spin classes Indore",
    "Affordable gym membership Indore",
    "Gym near me Scheme 94 Indore",
    "Fitness center EB Sector Indore",
    "Bodybuilding gym Indore",
    "Free trial gym Indore",
    "Olympus Arena Rise Like a God",
  ],
  authors: [{ name: "ShreezaTech", url: "https://www.shreezatech.com/" }],
  creator: "ShreezaTech",
  publisher: "Olympus Arena Gym",
  category: "Health & Fitness",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Olympus Arena Gym, Indore",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/olympus-logo.jpg",
        width: 1200,
        height: 1200,
        alt: "Olympus Arena Gym Logo, Rise Like a God, Scheme No 94 Indore",
      },
      {
        url: "/images/gym-4.jpg",
        width: 1280,
        height: 720,
        alt: "Olympus Arena Gym Cardio and Strength Floor in Scheme No 94, Indore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/olympus-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "IN-MP",
    "geo.placename": "Indore, Madhya Pradesh",
    "geo.position": `${GYM_INFO.geo.latitude};${GYM_INFO.geo.longitude}`,
    ICBM: `${GYM_INFO.geo.latitude}, ${GYM_INFO.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="h-full">
      <body className="min-h-full flex flex-col bg-black text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
