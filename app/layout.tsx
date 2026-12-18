import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: { default: "Al Amwaj Carpentry | Custom Carpentry & Event Décor", template: "%s | Al Amwaj Carpentry" },
  description: "Custom carpentry, interior fit-outs, event backdrops, floral styling and bouquets crafted for spaces and celebrations in the UAE.",
};

export const viewport: Viewport = { themeColor: "#702183" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <ScrollToTop />
      </body>
    </html>
  );
}
