import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "SŌM | Modern Elixir From Ancient Core",
  description:
    "Functional daily elixir for peak mental focus and physical stamina. Crafted from natural origins to deliver high-level cognitive performance.",
  icons: {
    icon: "https://www.drinksom.eu/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
