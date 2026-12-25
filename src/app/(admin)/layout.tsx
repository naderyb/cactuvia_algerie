import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import "../(frontend)/globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["100", "300", "400", "600"],
  variable: "--font-josefin",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Administration · Cactuvia", template: "%s · Cactuvia" },
  robots: { index: false, follow: false },
  icons: { icon: "/brand/mono.svg" },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr-DZ" className={josefin.variable}>
      <body className="paper min-h-dvh">{children}</body>
    </html>
  );
}
