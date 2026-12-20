import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Fairy Gyn Mother | Dr. Karla Loken", template: "%s | Fairy Gyn Mother" },
  description:
    "Dr. Karla Loken, the Fairy Gyn Mother: connecting across healthcare spaces through Advocacy, Education and Innovation in women's health.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
