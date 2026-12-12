import type { Metadata } from "next"

import { HomeContent } from "@/components/home/home-content"

const description = "Browse featured Vercel swag: mugs, apparel, stationery and more."

export const metadata: Metadata = {
  title: { absolute: "Swag Store | Featured Vercel merch" },
  description,
  openGraph: {
    siteName: "Swag Store",
    type: "website",
    title: "Swag Store | Featured Vercel merch",
    description,
    url: "/",
  },
}

export default function Home() {
  return <HomeContent />
}
