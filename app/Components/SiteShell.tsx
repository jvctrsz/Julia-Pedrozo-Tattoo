import { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import Navigation from "./Navigation";
import Footer from "./Footer";
import FloatingContact from "./FloatingContact";

interface SiteShellProps {
  children: ReactNode;
}

const SiteShell = ({ children }: SiteShellProps) => {
  return (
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
    </div>
  );
};

export default SiteShell;
