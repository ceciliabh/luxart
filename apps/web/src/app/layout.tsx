import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StoreFooter, StoreHeader } from "@/components/storefront";
import { storeConfig } from "@/lib/store-config";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${storeConfig.brandName} — Moda esencial`,
    template: `%s — ${storeConfig.brandName}`,
  },
  description: "Ropa, calzado y accesorios de estilo natural, contemporáneo y atemporal.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full">
        <StoreHeader />
        {children}
        <StoreFooter />
      </body>
    </html>
  );
}
