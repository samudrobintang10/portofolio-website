import Image from "next/image";

// White tile with a company logo. Falls back to the company's initial when
// there is no logo file yet.
export default function CompanyLogo({ src, alt, size = "md" }) {
  const box = size === "sm" ? "h-8 w-12 p-1" : "h-14 w-20 p-2";

  return (
    <div
      className={`${box} shrink-0 rounded-xl border-2 border-black bg-white shadow-[3px_3px_0_0_#000] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105`}
    >
      {src ? (
        <div className="relative h-full w-full">
          <Image src={src} alt={`${alt} logo`} layout="fill" objectFit="contain" sizes="80px" />
        </div>
      ) : (
        <span
          aria-hidden="true"
          className="grid h-full w-full place-items-center font-bebasNeue text-3xl text-primary-main"
        >
          {alt.charAt(0)}
        </span>
      )}
    </div>
  );
}
