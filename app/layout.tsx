import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "QualityLens — Catch the defect before it ships.",
  description:
    "QualityLens is an AI visual quality-control inspection platform for small-to-mid manufacturers. Camera-based AI inspection stations flag defective units in real time on textile, packaging, and consumer goods lines.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="font-sans antialiased bg-steel-dark text-white">
        <Header />
        <main className="pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
