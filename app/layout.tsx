import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ministère des Infrastructures",
  description:
    "Le Ministère des Infrastructures modernise et développe les infrastructures nationales pour un développement durable et inclusif.",
  icons: {
    icon: "/images/logo-HK.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
