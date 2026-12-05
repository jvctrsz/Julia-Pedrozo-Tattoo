"use client";

import { useState } from "react";
import Image from "next/image";
import tattooArt from "@/public/images/tattoo-art.webp";
import { classNames } from "@/src/miscellaneous";
import Reveal from "../Reveal";

const ContactStudioPhoto = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <section aria-label="Foto do estúdio" className="py-24 bg-neutral-50">
      <Reveal
        as="figure"
        className="relative aspect-21/9 max-w-7xl mx-auto bg-neutral-200 overflow-hidden m-0"
      >
        <div
          className={classNames(
            "absolute inset-0 z-10 transition-opacity duration-700 shimmer",
            isLoaded ? "opacity-0 pointer-events-none" : "opacity-100",
          )}
          aria-hidden="true"
        />
        <Image
          src={tattooArt}
          alt="Studio de tatuagem de Julia Pedrozo em Sinop, MT"
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className={classNames(
            "object-cover transition-opacity duration-700",
            isLoaded ? "opacity-100" : "opacity-0",
          )}
          placeholder="blur"
          onLoad={() => setIsLoaded(true)}
        />
      </Reveal>
    </section>
  );
};

export default ContactStudioPhoto;
