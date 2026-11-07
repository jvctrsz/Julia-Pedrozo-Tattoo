import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navigation from "./Components/Navigation";
import { ReactNode } from "react";
import Footer from "./Components/Footer";
import FloatingContact from "./Components/FloatingContact";
import SWRProvider from "./Components/SWRProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { INSTAGRAM_URL, WHATSAPP_PHONE } from "@/src/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://juliapedrozotattoo.com.br"),
  title: {
    default: "Julia Pedrozo Tattoo | Tatuadora em Sinop - MT",
    template: "%s | Julia Pedrozo Tattoo",
  },
  description:
    "Portfólio de Julia Pedrozo, tatuadora especialista em Fine Line, Blackwork e outros estilos em Sinop - MT. Agende sua sessão.",
  applicationName: "Julia Pedrozo Tattoo",
  keywords: [
    "tatuadora em Sinop",
    "tattoo Sinop",
    "fine line",
    "blackwork",
    "tatuagem feminina",
    "Julia Pedrozo Tattoo",
  ],
  authors: [{ name: "Julia Pedrozo" }],
  creator: "Julia Pedrozo",
  publisher: "Julia Pedrozo Tattoo",
  openGraph: {
    title: "Julia Pedrozo Tattoo | Tatuadora em Sinop - MT",
    description:
      "Portfólio de Julia Pedrozo, tatuadora especialista em Fine Line, Blackwork e outros estilos em Sinop - MT.",
    url: "https://juliapedrozotattoo.com.br",
    siteName: "Julia Pedrozo Tattoo",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Julia Pedrozo Tattoo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Julia Pedrozo Tattoo",
    description:
      "Tatuadora especialista em Fine Line e Blackwork em Sinop - MT.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://juliapedrozotattoo.com.br",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-br">
      <body
        className={`${geistSans.variable} antialiased font-sans overflow-x-hidden`}
      >
        <SWRProvider>
          <div className="min-h-screen bg-white overflow-x-hidden">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-black focus:text-white focus:px-4 focus:py-2"
            >
              Ir para o conteúdo principal
            </a>
            <Navigation />
            <main id="main-content">{children}</main>
            <Footer />
            <FloatingContact />
            <SpeedInsights />
            <Analytics />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "WebSite",
                  "@id": "https://juliapedrozotattoo.com.br/#website",
                  name: "Julia Pedrozo Tattoo",
                  alternateName: "Julia Pedrozo",
                  url: "https://juliapedrozotattoo.com.br",
                }),
              }}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": ["TattooParlor", "LocalBusiness"],
                  "@id": "https://juliapedrozotattoo.com.br/#business",
                  name: "Julia Pedrozo Tattoo",
                  alternateName: "Julia Pedrozo",
                  image: "https://juliapedrozotattoo.com.br/og-image.jpg",
                  url: "https://juliapedrozotattoo.com.br",
                  telephone: `+${WHATSAPP_PHONE}`,
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Sinop",
                    addressRegion: "MT",
                    addressCountry: "BR",
                  },
                  sameAs: [INSTAGRAM_URL],
                }),
              }}
            />
          </div>
        </SWRProvider>
      </body>
    </html>
  );
}
