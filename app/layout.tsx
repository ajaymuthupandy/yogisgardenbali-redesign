import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Yogi's Garden | Retreat in Payangan, Bali",
  description:
    "A private retreat, wellness and educational centre on a working farm in Payangan, Bali. Yoga, nature, farm-to-table dining and peaceful stays.",
  icons: { icon: "/images/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
