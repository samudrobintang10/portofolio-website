import { useState } from "react";
import SectionTitle from "../../elements/SectionTitle";
import Reveal from "../../elements/Reveal";
import {
  ArchitectureDiagram,
  DashboardMockup,
} from "../../elements/MonitoringVisuals";
import {
  CirsAppMockup,
  CirsRecommendationMockup,
  CirsArchitecture,
} from "../../elements/CirsVisuals";
import {
  HrisDashboardMockup,
  HrisEmployeeMockup,
  HrisLeaveMockup,
  HrisArchitecture,
} from "../../elements/HrisVisuals";
import {
  LelangkuScreens,
  LelangkuArchitecture,
} from "../../elements/LelangkuVisuals";
import { projects } from "../../../data/content";

// Visual components that projects in data/content.js can reference by key.
const visualRegistry = {
  monitoringDashboard: DashboardMockup,
  monitoringArchitecture: ArchitectureDiagram,
  cirsApp: CirsAppMockup,
  cirsRecommendation: CirsRecommendationMockup,
  cirsArchitecture: CirsArchitecture,
  hrisDashboard: HrisDashboardMockup,
  hrisEmployee: HrisEmployeeMockup,
  hrisLeave: HrisLeaveMockup,
  hrisArchitecture: HrisArchitecture,
  lelangkuScreens: LelangkuScreens,
  lelangkuArchitecture: LelangkuArchitecture,
};

function Tags({ tags }) {
  return (
    <ul className="relative flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-black bg-primary-brown px-3 py-1 font-nunito text-xs text-black transition-colors duration-200 hover:bg-primary-main hover:text-primary-light"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }) {
  const [tab, setTab] = useState(project.visuals[0].key);
  const Visual = visualRegistry[tab];

  return (
    <Reveal className="md:col-span-2 min-w-0">
      <article className="rounded-2xl border border-black bg-secondary-light p-5 sm:p-6 lg:p-8 shadow-[6px_6px_0_0_#000] grid grid-cols-1 gap-y-6 min-w-0">
        <div className="grid gap-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border-2 border-black bg-primary-red px-3 py-0.5 font-bebasNeue text-lg tracking-wider text-primary-light">
              FEATURED
            </span>
            <p className="font-nunito text-xs font-semibold text-primary-main">
              {project.period} | {project.role}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <h3 className="font-nunito font-bold text-2xl lg:text-3xl text-primary-main">
              {project.title}
            </h3>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-black bg-primary-brown px-4 py-1.5 font-nunito text-sm font-bold text-black transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#000]"
              >
                Live demo <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          <p className="font-pangolin text-base lg:text-lg text-black max-w-3xl">
            {project.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bebasNeue text-2xl tracking-wider text-black mb-2">
              THE PROBLEM
            </h4>
            <ul className="grid gap-y-2 font-nunito text-sm text-black list-disc pl-5">
              {project.problem.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bebasNeue text-2xl tracking-wider text-black mb-2">
              WHAT I BUILT
            </h4>
            <ul className="grid gap-y-2 font-nunito text-sm text-black list-disc pl-5">
              {project.solution.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="min-w-0 w-full max-w-[720px] mx-auto">
          <div role="tablist" aria-label="Project visuals" className="flex flex-wrap gap-2 mb-3">
            {project.visuals.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`rounded-lg border border-black px-4 py-1.5 font-nunito text-sm font-semibold transition-all duration-200 ${
                  tab === key
                    ? "bg-primary-main text-primary-light shadow-[3px_3px_0_0_#000]"
                    : "bg-primary-light text-black hover:-translate-y-0.5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="rounded-xl border-2 border-black bg-white overflow-x-auto">
            <div className="min-w-[640px]">
              <Visual />
            </div>
          </div>
          <p className="mt-2 font-nunito text-xs text-black/60 md:hidden">
            Swipe sideways to see the full picture.
          </p>
        </div>

        <Tags tags={project.tags} />
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="projects container-page mb-16 lg:mb-28 scroll-mt-24">
      <SectionTitle
        title="FEATURED PROJECTS"
        subtitle="Systems I've built, from banking infrastructure tools to full-stack web apps."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featured.map((project) => (
          <FeaturedProject key={project.title} project={project} />
        ))}
        {others.map((project, index) => (
          <Reveal
            key={project.title}
            direction={index % 2 === 0 ? "left" : "right"}
            delay={(index % 2) * 120}
          >
            <article className="lift group relative overflow-hidden h-full rounded-2xl border border-black bg-secondary-light p-6 lg:p-8 grid gap-y-3 content-start">
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary-brown/50 transition-transform duration-500 group-hover:scale-150"
              />
              <p className="relative font-nunito text-xs font-semibold text-primary-main">
                {project.period} | {project.role}
              </p>
              <h3 className="relative font-nunito font-bold text-xl lg:text-2xl text-primary-main">
                {project.title}
              </h3>
              <p className="relative font-pangolin text-base text-black">
                {project.desc}
              </p>
              <div className="mt-1">
                <Tags tags={project.tags} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
