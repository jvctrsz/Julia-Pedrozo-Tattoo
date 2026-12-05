import type { Metadata } from "next";
import { SHARED_OPEN_GRAPH } from "@/src/config";
import { HeroSection } from "@/app/Components/home/HeroSection";
import { FeaturedWorksSection } from "@/app/Components/home/FeaturedWorksSection";

export const metadata: Metadata = {
  title: { absolute: "Julia Pedrozo Tattoo | Tatuadora em Sinop - MT" },
  alternates: {
    canonical: "/",
  },
  description:
    "Portfólio de Julia Pedrozo, tatuadora especialista em Blackwork e Fine Line em Sinop - MT. Também atende Anime, Old School e Floral. Agende sua tatuagem.",
  openGraph: {
    ...SHARED_OPEN_GRAPH,
    title: "Julia Pedrozo Tattoo | Tatuadora em Sinop - MT",
    description:
      "Portfólio de Julia Pedrozo, tatuadora especialista em Blackwork e Fine Line em Sinop - MT. Também atende Anime, Old School e Floral.",
    url: "/",
  },
};

export default function Home() {
  return (
    <div className="bg-white">
      <HeroSection />
      <FeaturedWorksSection />
    </div>
  );
}
