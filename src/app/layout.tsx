import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Suspense } from "react";

import { CartBadge } from "@/components/cart-badge";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./tailwind.css";
import "./globals.scss";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-plex-mono",
});

const siteName = "Swag Store";
const description = "Vercel Swag Store built with Next.js and IBM Carbon.";

// VERCEL_PROJECT_PRODUCTION_URL is set by Vercel at build time (no protocol).
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  description,
  openGraph: {
    siteName,
    title: siteName,
    description,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body className="app-body">
        {/* usePathname() in the header needs a Suspense boundary under Cache Components */}
        <Suspense fallback={null}>
          <Header
            cartBadge={
              <Suspense fallback={null}>
                <CartBadge />
              </Suspense>
            }
          />
        </Suspense>
        <main id="main-content" className="app-main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
