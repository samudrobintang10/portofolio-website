import Button from "../../elements/Button";
import Reveal from "../../elements/Reveal";
import CountUp from "../../elements/CountUp";
import Typewriter from "../../elements/Typewriter";
import Image from "next/image";
import BintangCutout from "/public/images/bintang-cutout.png";
import { profile, stats, roles } from "../../../data/content";

export default function Hero() {
  return (
    // -mt/pt pulls the hero (and its background blobs) up under the sticky header
    <section id="home" className="hero relative overflow-hidden -mt-20 pt-20">
      {/* Soft moving color blobs behind the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-primary-brown/60 blur-3xl animate-blob" />
        <div
          className="absolute top-40 right-0 h-80 w-80 rounded-full bg-secondary-light blur-3xl animate-blob"
          style={{ animationDelay: "-4s" }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-primary-red/10 blur-3xl animate-blob"
          style={{ animationDelay: "-8s" }}
        />
      </div>

      <div className="container-page relative pt-10 lg:pt-16 mb-16 lg:mb-24">
        <div className="grid gap-y-10 lg:flex lg:justify-between lg:items-center">
          <div className="cta lg:w-1/2">
            <Reveal>
              <span className="inline-flex items-center gap-x-2 rounded-full border border-black bg-secondary-light px-4 py-1 mb-5 font-nunito text-xs lg:text-sm font-semibold text-primary-main">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
                </span>
                Available for freelance projects
              </span>
            </Reveal>
            <div className="grid gap-y-1 lg:gap-y-3 mb-4 lg:mb-7">
              <Reveal delay={100}>
                <h1 className="font-pangolin text-[32px] lg:text-5xl font-normal text-black">
                  Hello I Am{" "}
                  <span className="inline-block origin-[70%_70%] animate-wave">
                    👋
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="font-pangolin text-4xl lg:text-6xl font-normal text-black">
                  {profile.name}
                </p>
              </Reveal>
              <Reveal delay={300}>
                <p className="font-bebasNeue text-2xl lg:text-4xl tracking-wider text-primary-main min-h-[1.2em]">
                  <Typewriter words={roles} />
                </p>
              </Reveal>
            </div>
            <Reveal delay={400}>
              <p className="font-nunito font-normal text-sm leading-6 mb-6 lg:text-base lg:leading-7">
                I build web apps that are fast, secure, and built to last. At
                bank bjb I engineer the payment switching system behind 1,700+
                ATM and CRM terminals, where every transaction has to be
                reliable. I bring that same standard to your project, with clean
                React and Next.js frontends, solid backends in Java, Python, and
                Golang, and clear requirements from day one.
              </p>
            </Reveal>
            <Reveal delay={500}>
              <div className="flex flex-wrap gap-3">
                <Button
                  placeholder="Let's Talk"
                  href={`mailto:${profile.email}?subject=Freelance%20project%20inquiry`}
                />
                <Button
                  placeholder="See My Work"
                  href="#projects"
                  variant="outline"
                />
              </div>
            </Reveal>
          </div>

          <Reveal direction="zoom" delay={300} className="justify-self-center lg:mr-10">
            <div className="image-bintang group relative w-[250px] sm:w-[300px] lg:w-[350px] aspect-[762/875] mt-6 lg:mt-0">
              {/* Slowly rotating dashed ring behind the arch */}
              <div
                aria-hidden="true"
                className="absolute -left-[12%] top-[6%] w-[124%] aspect-square rounded-full border-2 border-dashed border-primary-main/40 animate-spin-slow"
              />

              {/* Arch backdrop: navy with a warm glow behind the head and a dot texture */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 -left-[6%] -right-[6%] h-[80%] rounded-t-full border-2 border-black shadow-[8px_8px_0_0_#000] overflow-hidden"
                style={{
                  backgroundColor: "#032A3B",
                  backgroundImage:
                    "radial-gradient(circle at 50% 30%, rgba(228,197,128,0.65) 0%, rgba(228,197,128,0) 55%), radial-gradient(rgba(229,205,167,0.25) 1.5px, transparent 1.5px)",
                  backgroundSize: "100% 100%, 16px 16px",
                }}
              />

              {/* Cut-out portrait; the head pops out above the arch */}
              <div className="absolute inset-0 origin-bottom transition-transform duration-500 group-hover:scale-[1.03]">
                <Image
                  src={BintangCutout}
                  alt="Portrait of Bintang Samudro"
                  layout="fill"
                  objectFit="contain"
                  objectPosition="bottom"
                  sizes="(min-width: 1024px) 350px, 300px"
                  priority
                />
              </div>

              {/* Floating badges */}
              <span
                className="absolute z-10 top-[56%] -left-4 sm:-left-10 lg:-left-16 animate-float rounded-full border-2 border-black bg-secondary-light px-3 py-1.5 font-nunito text-xs lg:text-sm font-bold text-primary-main shadow-[3px_3px_0_0_#000] whitespace-nowrap"
              >
                ⚛️ React &amp; Next.js
              </span>
              <span
                className="absolute z-10 top-[34%] -right-3 sm:-right-8 lg:-right-14 animate-float rounded-full border-2 border-black bg-primary-brown px-3 py-1.5 font-nunito text-xs lg:text-sm font-bold text-black shadow-[3px_3px_0_0_#000] whitespace-nowrap"
                style={{ animationDelay: "-2s" }}
              >
                🏦 bank bjb
              </span>
              <span
                className="absolute z-10 bottom-[6%] -left-2 sm:-left-6 lg:-left-10 animate-float rounded-full border-2 border-black bg-secondary-light px-3 py-1.5 font-nunito text-xs lg:text-sm font-bold text-primary-main shadow-[3px_3px_0_0_#000] whitespace-nowrap"
                style={{ animationDelay: "-4s" }}
              >
                🎓 Cum Laude, UI
              </span>

              {/* Sparkles */}
              <span
                aria-hidden="true"
                className="absolute z-10 top-[2%] right-[4%] text-3xl text-primary-red animate-spin-slow"
              >
                ✦
              </span>
              <span
                aria-hidden="true"
                className="absolute z-10 top-[14%] right-[-6%] text-xl text-primary-main animate-float"
                style={{ animationDelay: "-3s" }}
              >
                ✦
              </span>
            </div>
          </Reveal>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 lg:mt-20">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100}>
              <div className="lift h-full rounded-2xl border border-black bg-secondary-light px-4 py-5 text-center">
                <dt className="font-bebasNeue text-4xl lg:text-5xl text-primary-main">
                  <CountUp value={stat.value} />
                </dt>
                <dd className="font-nunito text-xs lg:text-sm text-black">
                  {stat.label}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
