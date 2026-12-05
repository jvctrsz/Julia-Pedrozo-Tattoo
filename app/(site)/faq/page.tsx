import type { Metadata } from "next";
import { SHARED_OPEN_GRAPH } from "@/src/config";
import PageHeader from "@/app/Components/PageHeader";
import { FAQList } from "@/app/Components/faq/FAQList";
import { FAQCta } from "@/app/Components/faq/FAQCta";

export const metadata: Metadata = {
  title: "Dúvidas Frequentes",
  alternates: {
    canonical: "/faq",
  },
  description:
    "Tire suas dúvidas sobre tatuagem com Julia Pedrozo em Sinop - MT. Veja informações sobre orçamento, agendamento, cuidados pós-tattoo, pagamento e estilos disponíveis.",
  keywords: [
    "dúvidas tatuagem",
    "perguntas frequentes tatuagem",
    "cuidados pós tatuagem",
    "agendamento tattoo sinop",
    "orçamento tatuagem sinop",
    "julia pedrozo",
  ],
  openGraph: {
    ...SHARED_OPEN_GRAPH,
    title: "Dúvidas Frequentes | Julia Pedrozo Tattoo",
    description:
      "Tire suas dúvidas sobre orçamento, agendamento, cuidados pós-tattoo e estilos disponíveis com Julia Pedrozo em Sinop - MT.",
    url: "/faq",
  },
};

export default function FaqPage() {
  return (
    <div className="bg-white">
      <PageHeader page="FAQ" title="Dúvidas" subTitle="Frequentes" />
      <FAQList />
      <FAQCta />
    </div>
  );
}
