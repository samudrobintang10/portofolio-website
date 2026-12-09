import SectionTitle from "../../elements/SectionTitle";
import Button from "../../elements/Button";
import Reveal from "../../elements/Reveal";
import { services, profile } from "../../../data/content";

export default function Services() {
  return (
    <section id="services" className="services container-page mb-16 lg:mb-28 scroll-mt-24">
      <SectionTitle
        title="WHAT I CAN BUILD FOR YOU"
        subtitle="Three ways I can help on a freelance basis. Each one can stand alone or be combined in a single project."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 150}>
            <article className="lift group h-full rounded-2xl border border-black bg-secondary-light p-6 lg:p-8 grid gap-y-4 content-start">
              <span className="font-bebasNeue text-5xl text-primary-brown transition-colors duration-300 group-hover:text-primary-red">
                0{index + 1}
              </span>
              <h3 className="font-nunito font-bold text-xl lg:text-2xl text-primary-main">
                {service.title}
              </h3>
              <p className="font-pangolin text-base text-black">{service.desc}</p>
              <ul className="grid gap-y-2 font-nunito text-sm text-black list-disc pl-5">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="flex justify-center mt-8">
        <Button
          placeholder="Discuss your project"
          href={`mailto:${profile.email}?subject=Freelance%20project%20inquiry`}
        />
      </Reveal>
    </section>
  );
}
