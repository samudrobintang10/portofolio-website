import Reveal from "../../elements/Reveal";

export default function Quote() {
  return (
    <section className="quote container-page mb-16 lg:mb-28">
      <Reveal direction="zoom" className="relative py-6">
        <span
          aria-hidden="true"
          className="absolute left-1/2 -top-6 -translate-x-1/2 font-pangolin text-8xl lg:text-9xl leading-none text-primary-brown animate-float select-none"
        >
          &ldquo;
        </span>
        <h3 className="relative font-nunito italic text-base text-primary-main text-center lg:text-2xl font-semibold">
          &ldquo;LOVE TO LEARN, ALONG ITS WAY&rdquo;
        </h3>
        <p className="relative text-sm font-nunito text-primary-main text-center lg:text-lg font-normal">
          well that&rsquo;s a sentence that reflects me
        </p>
      </Reveal>
    </section>
  );
}
