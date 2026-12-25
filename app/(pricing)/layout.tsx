import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prices",
  description:
    "We specialize in providing reliable, compassionate, and personalized in-home pet care services tailored to meet the unique needs of your furry friends.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
