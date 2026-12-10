import Head from "next/head";
import Image from "next/image";
import { DashboardMockup } from "../components/elements/MonitoringVisuals";
import { CirsAppMockup } from "../components/elements/CirsVisuals";
import { HrisDashboardMockup } from "../components/elements/HrisVisuals";
import {
  CodeIllustration,
  LearningIllustration,
  BugIllustration,
} from "../components/elements/WorkIllustrations";
import {
  profile,
  services,
  experiences,
  projects,
  skills,
  education,
  certifications,
} from "../data/content";

// Print-first carousel for LinkedIn document posts: 1080x1350 (4:5) slides.
// Open /linkedin-deck and print to PDF (one slide per page).

const TOTAL = 9;
const shadow = { boxShadow: "8px 8px 0 0 #000" };

function Slide({ n, dark = false, children }) {
  return (
    <section
      className={`slide relative overflow-hidden ${dark ? "bg-primary-main text-primary-light" : "bg-primary-light text-black"}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className={`absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-3xl ${dark ? "bg-primary-brown/20" : "bg-primary-brown/70"}`} />
        <div className={`absolute -bottom-48 -right-32 h-[560px] w-[560px] rounded-full blur-3xl ${dark ? "bg-primary-red/30" : "bg-secondary-light"}`} />
      </div>
      <div className="relative h-full px-[72px] pt-[72px] pb-[120px]">{children}</div>
      <footer
        className={`absolute z-20 bottom-[44px] left-[72px] right-[72px] flex items-center justify-between font-nunito text-[22px] font-bold ${dark ? "text-primary-light" : "text-primary-main"}`}
      >
        <span>Bintang Samudro</span>
        <span className="flex items-center gap-3">
          <span className="h-[6px] w-[60px] rounded-full bg-primary-red" />
          {String(n).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
        </span>
      </footer>
    </section>
  );
}

function Kicker({ children, dark = false }) {
  return (
    <span
      className={`inline-block rounded-full border-[3px] border-black px-6 py-2 font-nunito text-[24px] font-extrabold ${dark ? "bg-primary-brown text-black" : "bg-secondary-light text-primary-main"}`}
      style={{ boxShadow: "5px 5px 0 0 #000" }}
    >
      {children}
    </span>
  );
}

function Title({ children, className = "" }) {
  return (
    <h2 className={`font-bebasNeue font-normal text-[112px] leading-[0.92] tracking-wide ${className}`}>
      {children}
    </h2>
  );
}

function Bar() {
  return <span className="mt-6 block h-[10px] w-[140px] rounded-full bg-primary-red" />;
}

function Logo({ src, alt, size = 96 }) {
  return (
    <div
      className="relative shrink-0 rounded-2xl border-[3px] border-black bg-white"
      style={{ width: size * 1.4, height: size, ...{ boxShadow: "5px 5px 0 0 #000" } }}
    >
      {src ? (
        <div className="absolute inset-3">
          <Image src={src} alt={`${alt} logo`} layout="fill" objectFit="contain" priority />
        </div>
      ) : (
        <span className="grid h-full place-items-center font-bebasNeue text-5xl text-primary-main">{alt.charAt(0)}</span>
      )}
    </div>
  );
}

function ProjectSlide({ n, index, project, Visual }) {
  return (
    <Slide n={n}>
      <div className="flex items-center gap-5">
        <Kicker>Featured project {String(index).padStart(2, "0")}</Kicker>
        <span className="font-nunito text-[24px] font-bold text-primary-main">{project.period}</span>
      </div>
      <h2 className="mt-7 font-bebasNeue font-normal text-[88px] leading-[0.92] tracking-wide text-primary-main">
        {project.title.toUpperCase()}
      </h2>
      <p className="mt-4 font-pangolin text-[27px] leading-[1.3]">{project.desc}</p>

      <div className="mx-auto mt-7 w-[820px] overflow-hidden rounded-3xl border-[3px] border-black bg-white" style={shadow}>
        <Visual />
      </div>

      <p className="mt-8 font-bebasNeue text-[40px] tracking-wider">WHAT I BUILT</p>
      <ul className="mt-1 grid gap-y-3">
        {project.solution.slice(0, 2).map((item) => (
          <li key={item} className="flex gap-4 font-nunito text-[24px] leading-[1.35]">
            <span className="mt-[10px] h-[14px] w-[14px] shrink-0 rounded-full border-[3px] border-black bg-primary-brown" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Slide>
  );
}

export default function LinkedInDeck() {
  const featured = projects.filter((p) => p.featured);
  const findProject = (title) => featured.find((p) => p.title === title);
  const way4 = findProject("Way4 Transaction Monitoring");
  const cirs = findProject("CIRS");
  const hris = findProject("HRIS Mini Clinics");
  const icons = [<CodeIllustration key="c" />, <LearningIllustration key="l" />, <BugIllustration key="b" />];
  const cert = certifications[0];

  return (
    <>
      <Head>
        <title>Bintang Samudro | Portfolio Deck</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <style jsx global>{`
        @page {
          size: 1080px 1350px;
          margin: 0;
        }
        html,
        body {
          background: #c9b28c;
        }
        .slide {
          width: 1080px;
          height: 1350px;
          margin: 0 auto 40px;
          break-after: page;
          page-break-after: always;
        }
        .slide:last-of-type {
          break-after: auto;
          page-break-after: auto;
        }
        @media print {
          html,
          body {
            background: none;
          }
          .slide {
            margin: 0;
          }
        }
      `}</style>

      {/* 01 Cover */}
      <Slide n={1}>
        <Kicker>Portfolio 2026</Kicker>
        <h1 className="mt-10 font-bebasNeue font-normal text-[190px] leading-[0.86] tracking-wide">
          BINTANG
          <br />
          <span className="text-primary-main">SAMUDRO</span>
        </h1>
        <p className="mt-6 font-bebasNeue text-[60px] leading-none tracking-wider text-primary-red">
          WEB DEVELOPER &amp; SYSTEM ANALYST
        </p>
        <p className="mt-6 max-w-[520px] font-pangolin text-[36px] leading-[1.3]">
          Building reliable software, from banking systems to your next web app.
        </p>

        <div className="absolute bottom-0 right-[40px] h-[760px] w-[600px]">
          <div
            className="absolute bottom-0 left-[-30px] right-[-30px] h-[600px] rounded-t-full border-[4px] border-black"
            style={{
              backgroundColor: "#032A3B",
              backgroundImage:
                "radial-gradient(circle at 50% 30%, rgba(228,197,128,0.7) 0%, rgba(228,197,128,0) 55%), radial-gradient(rgba(229,205,167,0.25) 2px, transparent 2px)",
              backgroundSize: "100% 100%, 26px 26px",
              boxShadow: "14px 0 0 0 #000",
            }}
          />
          {/* Plain <img> on purpose: the deck is printed to PDF, so skip lazy loading and the optimizer. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bintang-cutout.png"
            alt="Bintang Samudro"
            className="absolute bottom-0 left-0 w-full"
          />
          <span className="absolute left-[-120px] top-[300px] rounded-full border-[3px] border-black bg-secondary-light px-6 py-3 font-nunito text-[26px] font-extrabold text-primary-main" style={{ boxShadow: "5px 5px 0 0 #000" }}>
            ⚛️ React &amp; Next.js
          </span>
          <span className="absolute right-[-10px] top-[230px] rounded-full border-[3px] border-black bg-primary-brown px-6 py-3 font-nunito text-[26px] font-extrabold" style={{ boxShadow: "5px 5px 0 0 #000" }}>
            🔐 Payment Systems
          </span>
        </div>

        <span
          className="absolute bottom-[150px] left-[72px] rounded-2xl border-[3px] border-black bg-primary-red px-8 py-4 font-bebasNeue text-[44px] tracking-wider text-primary-light"
          style={{ boxShadow: "6px 6px 0 0 #000" }}
        >
          SWIPE →
        </span>
      </Slide>

      {/* 02 About */}
      <Slide n={2}>
        <Kicker>About me</Kicker>
        <Title className="mt-10">
          HI, I&rsquo;M <span className="text-primary-main">BINTANG</span>
        </Title>
        <Bar />
        <p className="mt-10 font-nunito text-[31px] leading-[1.45]">
          I&rsquo;m an <b>IT Switching Engineer</b> working on payment systems for banking. I build and enhance the systems
          behind ATM, EDC, and mobile banking transactions, where reliability and security are non-negotiable.
        </p>
        <p className="mt-6 font-nunito text-[31px] leading-[1.45]">
          On the side, I take on <b>freelance web projects</b>: websites, dashboards, and full-stack web apps, from
          requirements to launch.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-7">
          {[
            ["4+", "years building software"],
            ["3.65", "GPA, Cum Laude at University of Indonesia"],
            ["#3", "of 24 in bank bjb Management Trainee Program"],
            ["AWS", "Certified Cloud Practitioner"],
          ].map(([value, label]) => (
            <div key={value} className="rounded-3xl border-[3px] border-black bg-secondary-light px-8 py-6" style={shadow}>
              <p className="font-bebasNeue text-[84px] leading-none text-primary-main">{value}</p>
              <p className="mt-2 font-nunito text-[24px] font-semibold leading-snug">{label}</p>
            </div>
          ))}
        </div>
      </Slide>

      {/* 03 Services */}
      <Slide n={3}>
        <Kicker>Services</Kicker>
        <Title className="mt-10">
          WHAT I CAN <span className="text-primary-main">BUILD</span> FOR YOU
        </Title>
        <Bar />
        <div className="mt-12 grid gap-y-8">
          {services.map((service, i) => (
            <div key={service.title} className="flex items-center gap-8 rounded-3xl border-[3px] border-black bg-secondary-light px-8 py-7" style={shadow}>
              <div className="h-[150px] w-[150px] shrink-0">{icons[i]}</div>
              <div>
                <p className="font-bebasNeue text-[30px] tracking-wider text-primary-red">0{i + 1}</p>
                <p className="font-nunito text-[38px] font-extrabold leading-tight text-primary-main">{service.title}</p>
                <p className="mt-2 font-pangolin text-[26px] leading-snug">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Slide>

      {/* 04 Experience */}
      <Slide n={4}>
        <Kicker>Experience</Kicker>
        <Title className="mt-10">
          WHERE I&rsquo;VE <span className="text-primary-main">WORKED</span>
        </Title>
        <Bar />
        <ol className="relative mt-12 ml-[66px] grid gap-y-7 border-l-[5px] border-primary-main pl-0">
          {experiences.map((exp) => (
            <li key={`${exp.role}-${exp.period}`} className="relative flex items-center gap-7 pl-12">
              <span className="absolute left-[-17px] top-1/2 h-[30px] w-[30px] -translate-y-1/2 rounded-full border-[5px] border-primary-main bg-primary-brown" />
              <Logo src={exp.logo} alt={exp.company.split(",")[0]} size={78} />
              <div className="min-w-0">
                <p className="font-nunito text-[20px] font-bold text-primary-main">{exp.period}</p>
                <p className="font-nunito text-[28px] font-extrabold leading-tight">{exp.role}</p>
                <p className="font-pangolin text-[24px] text-primary-main">{exp.company}</p>
              </div>
            </li>
          ))}
        </ol>
      </Slide>

      {/* 05-07 Projects */}
      <ProjectSlide n={5} index={1} project={way4} Visual={DashboardMockup} />
      <ProjectSlide n={6} index={2} project={cirs} Visual={CirsAppMockup} />
      <ProjectSlide n={7} index={3} project={hris} Visual={HrisDashboardMockup} />

      {/* 08 Skills, education, certification */}
      <Slide n={8}>
        <Kicker>Toolbox</Kicker>
        <Title className="mt-10">
          SKILLS &amp; <span className="text-primary-main">CREDENTIALS</span>
        </Title>
        <Bar />
        <div className="mt-9 grid gap-y-6">
          {skills.map((group) => (
            <div key={group.group}>
              <p className="font-nunito text-[28px] font-extrabold text-primary-main">{group.group}</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border-[3px] border-black bg-primary-brown px-5 py-1 font-nunito text-[21px] font-bold">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-8">
          <div className="flex items-center gap-6 rounded-3xl border-[3px] border-black bg-secondary-light p-6" style={shadow}>
            <div className="relative h-[120px] w-[120px] shrink-0">
              <Image src={education.logo} alt="University of Indonesia logo" layout="fill" objectFit="contain" priority />
            </div>
            <div>
              <p className="font-nunito text-[20px] font-bold text-primary-main">{education.period}</p>
              <p className="font-nunito text-[26px] font-extrabold leading-tight">{education.school}</p>
              <p className="font-nunito text-[20px] leading-snug">GPA 3.65, Cum Laude</p>
            </div>
          </div>
          <div className="flex items-center gap-6 rounded-3xl border-[3px] border-black bg-secondary-light p-6" style={shadow}>
            <div className="relative h-[120px] w-[120px] shrink-0">
              <Image src={cert.badge} alt="AWS Certified Cloud Practitioner badge" layout="fill" objectFit="contain" priority />
            </div>
            <div>
              <p className="font-nunito text-[20px] font-bold text-primary-main">Issued {cert.issued}</p>
              <p className="font-nunito text-[26px] font-extrabold leading-tight">{cert.name}</p>
              <p className="font-nunito text-[20px] leading-snug">Amazon Web Services</p>
            </div>
          </div>
        </div>
      </Slide>

      {/* 09 Contact */}
      <Slide n={9} dark>
        <Kicker dark>Available for freelance</Kicker>
        <h2 className="mt-12 font-bebasNeue font-normal text-[150px] leading-[0.9] tracking-wide text-primary-light">
          HAVE A
          <br />
          PROJECT
          <br />
          <span className="text-primary-brown">IN MIND?</span>
        </h2>
        <p className="mt-8 max-w-[820px] font-pangolin text-[36px] leading-[1.3] text-broken-white">
          Websites, dashboards, or full-stack web apps. Tell me what you need, and let&rsquo;s build it right.
        </p>
        <div className="mt-14 grid gap-y-6">
          {[
            ["@", "Email", profile.email, `mailto:${profile.email}`],
            ["WA", "WhatsApp", "+62 822-2173-7014", profile.whatsapp],
            ["in", "LinkedIn", "linkedin.com/in/bintang-samudro", profile.linkedin],
          ].map(([icon, label, value, href]) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-7 rounded-3xl border-[3px] border-black bg-primary-light px-8 py-6 text-black"
              style={shadow}
            >
              <span className="grid h-[76px] w-[76px] shrink-0 place-items-center rounded-2xl border-[3px] border-black bg-primary-brown font-nunito text-[34px] font-black">
                {icon}
              </span>
              <span>
                <span className="block font-nunito text-[22px] font-bold text-primary-main">{label}</span>
                <span className="block font-nunito text-[32px] font-extrabold">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </Slide>
    </>
  );
}
