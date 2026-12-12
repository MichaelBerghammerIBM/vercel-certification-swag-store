import type { Metadata } from "next";
import { Suspense } from "react";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./tailwind.css"
import "./globals.scss"

export const metadata: Metadata = {
  title: "Swag Store",
  description: "Vercel Swag Store built with Next.js and IBM Carbon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="app-body">
        {/* usePathname() in the header needs a Suspense boundary under Cache Components */}
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        <main id="main-content" className="app-main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
