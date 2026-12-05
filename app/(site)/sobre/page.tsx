import type { Metadata } from "next";
import { SHARED_OPEN_GRAPH } from "@/src/config";
import PageHeader from "@/app/Components/PageHeader";
import { AboutTrajectorySection } from "@/app/Components/about/AboutTrajectorySection";
import { AboutSpecializationsSection } from "@/app/Components/about/AboutSpecializationsSection";
import { AboutStudioSection } from "@/app/Components/about/AboutStudioSection";

export const metadata: Metadata = {
  title: "Sobre",
  alternates: {
    canonical: "/sobre",
  },
  description:
    "Conheça a trajetória de Julia Pedrozo, tatuadora especialista em Blackwork e Fine Line em Sinop, MT. Também atende Anime, Old School e Floral.",
  openGraph: {
    ...SHARED_OPEN_GRAPH,
    title: "Sobre | Julia Pedrozo Tattoo",
    description:
      "Conheça a trajetória de Julia Pedrozo, tatuadora especialista em Blackwork e Fine Line em Sinop, MT. Também atende Anime, Old School e Floral.",
    url: "/sobre",
  },
};

const calculateExperienceYears = () => {
  const startDate = new Date(2022, 7, 1);
  const today = new Date();
  let years = today.getFullYear() - startDate.getFullYear();
  const m = today.getMonth() - startDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < startDate.getDate())) {
    years--;
  }
  return years;
};

export default function About() {
  return (
    <>
      <PageHeader page="Sobre" title="Minha" subTitle="História" />
      <AboutTrajectorySection yearsOfExperience={calculateExperienceYears()} />
      <AboutSpecializationsSection />
      <AboutStudioSection />
    </>
  );
}
