import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Goleador - Quiz Football",
  description: "Le quiz football ultime. Affronte tes amis en temps réel !",
  keywords: ["quiz", "football", "jeu", "multijoueur", "duel"],
  authors: [{ name: "Goleador" }],
  openGraph: {
    title: "Goleador - Quiz Football",
    description: "Le quiz football ultime. Affronte tes amis en temps réel !",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0F172A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="min-h-screen bg-dark-950 overflow-hidden">
          {/* Background effects */}
          <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/20 via-dark-950 to-dark-950 pointer-events-none" />
          <div className="fixed inset-0 bg-[url('/grid.svg')] bg-center opacity-5 pointer-events-none" />

          {/* Ambient glow */}
          <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-gold-500/10 blur-[100px] rounded-full pointer-events-none" />

          {/* Content */}
          <main className="relative z-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
