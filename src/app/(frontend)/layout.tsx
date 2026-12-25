import type { Metadata, Viewport } from "next";
import { Josefin_Sans } from "next/font/google";
import CartDrawer from "@/components/CartDrawer";
// import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { tagline } from "@/data/brand";
import { ALLOW_INDEXING } from "@/data/config";
import "./globals.css";

// Self-hosted at build time by next/font: no request to Google from the visitor's browser
// (no personal data - the IP - sent abroad; legal basis to be confirmed by the lawyer, loi 18-07).
const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["100", "300", "400", "600"],
  variable: "--font-josefin",
  display: "swap",
});

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cactuvia.com.dz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Cactuvia - Soins Naturels", template: "%s · Cactuvia" },
  description: `${tagline[0]}, ${tagline[1]}. Cosmétiques naturels à base de figuier de barbarie et de plantes emblématiques de Kabylie.`,
  openGraph: {
    type: "website",
    locale: "fr_DZ",
    siteName: "Cactuvia",
    images: ["/images/site/hero.webp"],
  },
  icons: { icon: "/brand/mono.svg" },
  robots: ALLOW_INDEXING ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#5c1749",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr-DZ" className={josefin.variable} suppressHydrationWarning>
      <head>
        {/* Animations start hidden only when JS is there to reveal them. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="paper min-h-dvh">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-violet focus:px-4 focus:py-2 focus:text-creme"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        {/* <Footer /> */}
        <CartDrawer />
        <Motion />
      </body>
    </html>
  );
}
