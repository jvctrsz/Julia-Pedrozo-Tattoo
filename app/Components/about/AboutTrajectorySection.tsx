"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import Image from "next/image";
import tattooPrincipal from "@/public/images/tattoo-principal.webp";
import { classNames } from "@/src/miscellaneous";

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

export const AboutTrajectorySection = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const yearsOfExperience = calculateExperienceYears();

  return (
    <section aria-labelledby="trajectory-title" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-3/4 overflow-hidden m-0"
          >
            <div
              className={classNames(
                "absolute inset-0 z-10 transition-opacity duration-700 shimmer",
                isLoaded ? "opacity-0 pointer-events-none" : "opacity-100",
              )}
              aria-hidden="true"
            />
            <Image
              src={tattooPrincipal}
              alt="Julia Pedrozo - Tatuadora em Sinop, MT"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={classNames(
                "object-cover transition-opacity duration-700",
                isLoaded ? "opacity-100" : "opacity-0",
              )}
              placeholder="blur"
              priority
              onLoad={() => setIsLoaded(true)}
            />
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle id="trajectory-title" title="Minha" subTitle="Trajetória" />
            <div className="space-y-6 text-lg text-black/70 leading-relaxed">
              <p>
                Minha história com a arte começou muito antes da tatuagem. Desde
                sempre, fui interessada em desenhos, pinturas e na arte em
                geral, e sempre tive o desejo de trazer essa paixão para a minha
                vida profissional. Aos 18 anos, iniciei meu percurso no mundo da
                tatuagem. Fiz cursos para me tornar tatuadora e passei a
                frequentar o ambiente dos estúdios para aprender de perto, antes
                mesmo de começar a atender. Após um ano de estudos intensos, dei
                meus primeiros passos oficiais na área.
              </p>
              <p>
                Hoje, já são {yearsOfExperience} anos trabalhando como
                tatuadora. Ao longo desse tempo, me especializei em vários
                estilos, focando naquilo que mais me traz inspiração: o
                Blackwork. Procuro evoluir minhas técnicas a cada dia para
                entregar sempre a melhor qualidade em cada trabalho.
              </p>
              <p>
                É uma imensa realização trabalhar com arte e ter me encontrado
                na tatuagem. Poder colocar um pouquinho da minha essência em
                cada desenho e deixar isso marcado em outras pessoas é algo
                muito especial para mim. Agradeço a todos que estiveram comigo
                nesse percurso e por me ajudarem a conquistar o meu próprio
                espaço.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutTrajectorySection;
