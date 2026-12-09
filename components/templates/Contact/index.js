import Button from "../../elements/Button";
import Reveal from "../../elements/Reveal";
import { profile } from "../../../data/content";

export default function Contact() {
  return (
    <section id="contact" className="contact container-page mb-16 lg:mb-28 scroll-mt-24">
      <Reveal direction="zoom">
        <div className="relative overflow-hidden rounded-3xl border border-black bg-primary-main px-6 py-10 lg:py-16 shadow-[8px_8px_0_0_#000]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-16 -left-10 h-56 w-56 rounded-full bg-primary-brown/25 blur-2xl animate-blob" />
            <div
              className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-primary-red/30 blur-2xl animate-blob"
              style={{ animationDelay: "-6s" }}
            />
          </div>
          <div className="relative text-center grid gap-y-5 justify-items-center">
            <h2 className="font-bebasNeue font-normal text-4xl lg:text-6xl tracking-wider text-primary-light">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="font-nunito text-sm lg:text-base text-broken-white max-w-xl">
              Tell me what you need to build, your timeline, and your budget
              range. I usually reply within one to two days.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                placeholder="Email Me"
                href={`mailto:${profile.email}?subject=Freelance%20project%20inquiry`}
              />
              <Button
                placeholder="Connect on LinkedIn"
                href={profile.linkedin}
                variant="light"
                external
              />
            </div>
            <p className="font-nunito text-xs lg:text-sm text-primary-light">
              {profile.email}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
