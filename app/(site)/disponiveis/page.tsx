import type { Metadata } from "next";
import { SHARED_OPEN_GRAPH } from "@/src/config";
import PageHeader from "@/app/Components/PageHeader";
import { WorksGrid } from "@/app/Components/portfolio/PortfolioGrid";
import ContactWhatsAppCTA from "@/app/Components/contact/ContactWhatsAppCTA";
import { AVAILABLE_WORKS_WHATSAPP_URL } from "@/src/config";
import { getGalleryItems } from "@/lib/works";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Artes disponíveis",
  description:
    "Conheça as artes autorais de Julia Pedrozo disponíveis para tatuagem em Sinop, MT.",
  alternates: {
    canonical: "/disponiveis",
  },
  openGraph: {
    ...SHARED_OPEN_GRAPH,
    title: "Artes disponíveis | Julia Pedrozo Tattoo",
    description:
      "Conheça as artes autorais de Julia Pedrozo disponíveis para tatuagem em Sinop, MT.",
    url: "/disponiveis",
  },
};

export default async function AvailableWorksPage() {
  const items = await getGalleryItems("disponivel");

  return (
    <>
      <PageHeader
        page="Artes disponíveis"
        title="Escolha sua"
        subTitle="Arte"
      />
      <WorksGrid
        type="disponivel"
        items={items}
        galleryLabel="Artes disponíveis para tatuagem"
        emptyMessage="Nenhuma arte disponível no momento."
      />

      <section
        aria-labelledby="available-cta-title"
        className="border-t border-black/10 py-20 lg:py-28"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactWhatsAppCTA
            titleId="available-cta-title"
            title="Gostou de"
            subTitle="uma arte?"
            description="Abra a arte que você gostou e selecione “Orçar esta arte”: a mensagem já vai com o código dela. Se preferir, fale comigo direto pelo WhatsApp e conversamos sobre tamanho, aplicação e agendamento."
            href={AVAILABLE_WORKS_WHATSAPP_URL}
            buttonLabel="Tenho interesse em uma arte"
          />
        </div>
      </section>
    </>
  );
}
