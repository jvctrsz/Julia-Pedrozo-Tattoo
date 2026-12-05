import type { Metadata } from "next";
import { SHARED_OPEN_GRAPH } from "@/src/config";
import PageHeader from "@/app/Components/PageHeader";
import { WorksGrid } from "@/app/Components/portfolio/PortfolioGrid";
import { getGalleryItems } from "@/lib/works";
import { featuredWorks } from "@/src/Utils/mockData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Portfólio",
  alternates: {
    canonical: "/portfolio",
  },
  description:
    "Conheça os trabalhos de Julia Pedrozo — tatuagens em Fine Line, Blackwork e Floral em Sinop, MT.",
  keywords: ["portfólio tatuagem", "fine line sinop", "blackwork sinop", "floral tattoo", "julia pedrozo"],
  openGraph: {
    ...SHARED_OPEN_GRAPH,
    title: "Portfólio | Julia Pedrozo Tattoo",
    description:
      "Conheça os trabalhos de Julia Pedrozo — tatuagens em Fine Line, Blackwork e Floral em Sinop, MT.",
    url: "/portfolio",
  },
};

export default async function Portfolio() {
  const items = [...featuredWorks, ...(await getGalleryItems("realizado"))];

  return (
    <>
      <PageHeader page="Portfólio" title="Minha" subTitle="Arte" />
      <WorksGrid
        type="realizado"
        items={items}
        galleryLabel="Itens do portfólio"
        emptyMessage="Nenhum trabalho encontrado nesta categoria."
      />
    </>
  );
}
