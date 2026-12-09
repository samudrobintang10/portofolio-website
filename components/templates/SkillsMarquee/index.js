import { skills } from "../../../data/content";

const items = skills.flatMap((group) => group.items);

export default function SkillsMarquee() {
  return (
    <div className="overflow-hidden py-6 mb-16 lg:mb-24" aria-hidden="true">
      <div className="marquee -rotate-1 border-y-2 border-black bg-primary-main py-4">
        <div className="marquee-track flex w-max animate-marquee">
          {[...items, ...items].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center font-bebasNeue text-2xl lg:text-3xl tracking-wider text-primary-light whitespace-nowrap"
            >
              <span className="px-6">{item}</span>
              <span className="text-primary-brown">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
