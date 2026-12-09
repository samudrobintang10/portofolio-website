import useInView from "../../../hooks/useInView";

export default function SectionTitle({ title, subtitle }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`reveal reveal-up ${inView ? "is-visible" : ""} grid gap-y-2 mb-8 lg:mb-12 lg:text-center`}
    >
      <h2 className="font-bebasNeue font-normal text-4xl lg:text-5xl text-black tracking-wider">
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`block h-1 w-16 rounded-full bg-primary-red origin-left lg:mx-auto transition-transform duration-700 delay-300 ${
          inView ? "scale-x-100" : "scale-x-0"
        }`}
      />
      {subtitle && (
        <p className="font-nunito text-sm lg:text-base text-primary-main max-w-2xl lg:mx-auto mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}
