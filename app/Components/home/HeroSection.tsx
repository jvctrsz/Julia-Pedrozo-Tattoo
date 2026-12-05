"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ButtonNav } from "@/app/Components";
import { LOCAL_BLUR_DATA_URL } from "@/src/Utils/imageUtils";

export const HeroSection = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex flex-col gap-12 overflow-hidden bg-neutral-50 px-4 py-24 sm:px-6 lg:min-h-[92vh] lg:justify-end lg:px-16 lg:pt-0 lg:pb-20 xl:px-28"
    >
      <figure className="relative m-0 aspect-3/4 overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[58%]">
        <Image
          src="/images/tattoo-principal.webp"
          alt="Julia Pedrozo - Tatuadora em Sinop, MT"
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover lg:grayscale-20"
          preload
          placeholder="blur"
          blurDataURL={LOCAL_BLUR_DATA_URL}
        />
        <div className="absolute inset-0 hidden bg-linear-to-r from-neutral-50 via-neutral-50/30 to-transparent lg:block" />
      </figure>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 lg:max-w-3xl lg:font-display"
      >
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-black/60 lg:mb-5 lg:text-xs lg:tracking-[0.35em]">
          Tatuadora · Sinop, MT
        </p>

        <h1 id="hero-title" className="mb-4 font-display text-4xl font-bold text-black/90 lg:mb-6 lg:text-[clamp(5rem,9vw,9rem)] lg:leading-none lg:tracking-[-0.03em]">
          <span className="lg:block">Julia</span>{" "}
          <span className="lg:block">Pedrozo</span>
        </h1>

        <p className="mb-8 text-base leading-relaxed text-black/65 lg:max-w-sm">
          Especialista em Blackwork e Fine Line. Cada traço nascido com
          intenção, cada tatuagem uma história única na sua pele.
        </p>

        <ButtonNav path="/sobre">Saiba Mais</ButtonNav>
      </motion.div>
    </section>
  );
};

export default HeroSection;
