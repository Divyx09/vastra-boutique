import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ClientShell } from "@/components/ClientShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VASTRA — Heirloom Indian Ethnic Wear & Custom Blouse Atelier",
  description:
    "Handwoven Kanjeevaram, Banarasi, and Chanderi sarees, bridal lehengas, and festive kurtas with interactive size chart modal and made-to-measure blouse tailoring notes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
