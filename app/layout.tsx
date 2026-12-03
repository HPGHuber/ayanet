import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AYA WORLD · A Global Venture Ecosystem", description: "Discover ventures, connect people and capital, and build meaningful progress together." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
