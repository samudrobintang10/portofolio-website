import Dreamer from "../components/templates/Dreamer";
import Hero from "../components/templates/Hero";
import Quote from "../components/templates/Quote";
import MainHeader from "../components/templates/MainHeader";
import SkillsMarquee from "../components/templates/SkillsMarquee";
import Services from "../components/templates/Services";
import About from "../components/templates/About";
import Projects from "../components/templates/Projects";
import Contact from "../components/templates/Contact";
import Footer from "../components/templates/Footer";
import BackToTop from "../components/elements/BackToTop";

export default function LandingPage() {
  return (
    <div className="landing-page bg-primary-light">
      <MainHeader />
      <main>
        <Hero />
        <SkillsMarquee />
        <Services />
        <About />
        <Projects />
        <Dreamer />
        <Quote />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
