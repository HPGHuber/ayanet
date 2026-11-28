import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AYA UNION · Partner Engine",
  description: "Global partnership intelligence and human-reviewed outreach for AYA UNION."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}