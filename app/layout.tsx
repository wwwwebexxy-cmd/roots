import type { Metadata } from "next";
import { Header } from "@/components/roots/Header";
import { Footer } from "@/components/roots/Footer";
import { FloatingActions } from "@/components/roots/FloatingActions";
import "./globals.css";
import "./page.css";

export const metadata: Metadata = {
  title: { default: "Roots Engineering & Electrical Contracting | Abu Dhabi", template: "%s | Roots Engineering" },
  description: "Roots Engineering and Electrical Contracting Sole Proprietorship LLC provides electrical, instrumentation, mechanical, plant shutdown and HVAC services from Abu Dhabi, UAE.",
  icons: { icon: "/assets/roots-logo.png", apple: "/assets/roots-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body id="top"><Header />{children}<Footer /><FloatingActions /></body></html>;
}
