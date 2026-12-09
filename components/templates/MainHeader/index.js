import { useEffect, useState } from "react";
import logoSmallDark from "/public/images/bintang-small-dark.svg";
import logoBigDark from "/public/images/bintang-big-dark.svg";
import Image from "next/image";
import Sidebar from "../../elements/Sidebar";
import { navItems } from "../../../data/content";

export default function MainHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 10);
      setProgress(max > 0 ? y / max : 0);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-primary-light/90 backdrop-blur shadow-[0_4px_0_0_rgba(0,0,0,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div
        className={`mainHeader container-page flex justify-between items-center transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <a
          href="#home"
          className="logo relative transition-transform duration-300 hover:scale-105"
          aria-label="Back to top"
        >
          <div className="lg:hidden grid items-center">
            <Image
              src={logoSmallDark}
              width={35}
              height={35}
              alt="bintang-logo"
            />
          </div>
          <div className="hidden lg:grid items-center">
            <Image src={logoBigDark} alt="bintang-logo" />
          </div>
        </a>
        <nav className="menu">
          <Sidebar />
          <div className="hidden lg:flex lg:gap-x-6 items-center">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-lg text-primary-main font-nunito font-medium after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary-red after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-primary-red"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
