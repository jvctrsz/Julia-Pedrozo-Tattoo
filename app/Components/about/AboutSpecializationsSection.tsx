import Reveal from "../Reveal";
import SectionTitle from "../SectionTitle";
import { specializations } from "@/src/Utils/mockData";

export const AboutSpecializationsSection = () => {
  return (
    <section
      aria-labelledby="specializations-title"
      className="py-24 lg:py-32 bg-neutral-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <SectionTitle
            id="specializations-title"
            title="Minhas" subTitle="Especializações" />
        </Reveal>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specializations.map((spec, index) => (
            <Reveal
              as="li"
              key={spec.title}
              offset={30}
              delay={index * 0.1}
              className="text-center"
            >
              <h3 className="text-2xl mb-4 text-black/50">{spec.title}</h3>
              <p className="text-black/70 leading-relaxed">
                {spec.description}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AboutSpecializationsSection;
