import Image from "next/image";
import SectionTitle from "../../elements/SectionTitle";
import Reveal from "../../elements/Reveal";
import CompanyLogo from "../../elements/CompanyLogo";
import ExperienceHighlights from "../../elements/ExperienceHighlights";
import {
  experiences,
  skills,
  education,
  certifications,
  about,
} from "../../../data/content";

export default function About() {
  return (
    <section id="about" className="about container-page mb-16 lg:mb-28 scroll-mt-24">
      <SectionTitle title="ABOUT ME" subtitle={about.tagline} />

      <Reveal className="max-w-3xl lg:mx-auto mb-12 lg:mb-16">
        <div className="relative rounded-2xl border border-black bg-secondary-light p-6 lg:p-8 shadow-[6px_6px_0_0_#000] grid gap-y-4">
          <span
            aria-hidden="true"
            className="absolute -top-5 left-6 rounded-full border-2 border-black bg-primary-brown px-3 py-0.5 font-bebasNeue text-lg tracking-wider text-black"
          >
            HI, I&rsquo;M BINTANG
          </span>
          {about.paragraphs.map((text, index) => (
            <p
              key={text}
              className={`font-nunito text-sm lg:text-base leading-7 ${
                index === about.paragraphs.length - 1
                  ? "font-bold text-primary-main"
                  : "text-black"
              }`}
            >
              {text}
            </p>
          ))}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 min-w-0">
          <Reveal>
            <h3 className="font-bebasNeue text-3xl tracking-wider text-black mb-6">
              EXPERIENCE
            </h3>
          </Reveal>
          <ol className="relative border-l-2 border-primary-main ml-2 grid gap-y-8">
            {experiences.map((exp, index) => (
              <Reveal
                as="li"
                direction="left"
                key={`${exp.role}-${exp.period}`}
                className="pl-6 relative group"
              >
                <span className="absolute -left-[9px] top-1.5 flex h-4 w-4">
                  {index === 0 && (
                    <span className="absolute inline-flex h-full w-full rounded-full bg-primary-red opacity-60 animate-ping" />
                  )}
                  <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-primary-main bg-primary-brown transition-transform duration-300 group-hover:scale-125" />
                </span>
                <div className="flex items-start gap-4">
                  <CompanyLogo src={exp.logo} alt={exp.company.split(",")[0]} />
                  <div className="min-w-0">
                    <p className="font-nunito text-xs font-semibold text-primary-main">
                      {exp.period}
                    </p>
                    <h4 className="font-nunito font-bold text-lg text-black transition-colors duration-200 group-hover:text-primary-red">
                      {exp.role}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-pangolin text-base text-primary-main">
                        {exp.company}
                      </p>
                      {exp.clientLogo && (
                        <CompanyLogo
                          src={exp.clientLogo.src}
                          alt={exp.clientLogo.alt}
                          size="sm"
                        />
                      )}
                    </div>
                    {exp.meta && (
                      <p className="font-nunito text-xs text-black/70 mt-0.5">
                        {exp.meta}
                      </p>
                    )}
                  </div>
                </div>
                {exp.points.length > 0 && (
                  <ul className="mt-2 grid gap-y-1 font-nunito text-sm text-black list-disc pl-5">
                    {exp.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {exp.highlights && (
                  <ExperienceHighlights groups={exp.highlights} id={index} />
                )}
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="grid gap-y-10 content-start">
          <Reveal direction="right">
            <h3 className="font-bebasNeue text-3xl tracking-wider text-black mb-4">
              EDUCATION
            </h3>
            <div className="lift group rounded-2xl border border-black bg-secondary-light p-5 flex items-start gap-4">
              <div className="relative h-20 w-20 shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Image
                  src={education.logo}
                  alt={`${education.school} logo`}
                  layout="fill"
                  objectFit="contain"
                  sizes="80px"
                />
              </div>
              <div className="min-w-0">
                <p className="font-nunito text-xs font-semibold text-primary-main">
                  {education.period}
                </p>
                <p className="font-nunito font-bold text-black">
                  {education.school}
                </p>
                <p className="font-nunito text-sm text-black">
                  {education.degree}
                </p>
                <p className="font-nunito text-sm text-black mt-1">
                  {education.note}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <h3 className="font-bebasNeue text-3xl tracking-wider text-black mb-4">
              CERTIFICATIONS
            </h3>
            <div className="grid gap-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.credentialId}
                  className="lift group rounded-2xl border border-black bg-secondary-light p-5 flex items-start gap-4"
                >
                  <div className="relative h-20 w-20 shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Image
                      src={cert.badge}
                      alt={`${cert.name} badge`}
                      layout="fill"
                      objectFit="contain"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-nunito text-xs font-semibold text-primary-main">
                      Issued {cert.issued} · Expires {cert.expires}
                    </p>
                    <p className="font-nunito font-bold text-black">
                      {cert.name}
                    </p>
                    <p className="font-nunito text-sm text-black">
                      {cert.issuer}
                    </p>
                    <p className="font-nunito text-[11px] text-black/60 mt-1 break-all">
                      Credential ID {cert.credentialId}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delay={150}>
            <h3 className="font-bebasNeue text-3xl tracking-wider text-black mb-4">
              SKILLS
            </h3>
            <div className="grid gap-y-5">
              {skills.map((group) => (
                <div key={group.group}>
                  <p className="font-nunito text-sm font-bold text-primary-main mb-2">
                    {group.group}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-black bg-primary-brown px-3 py-1 font-nunito text-xs text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-main hover:text-primary-light"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
