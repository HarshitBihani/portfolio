import { useState } from "react";
import AnimatedBackground from "./components/AnimatedBackground";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import Hero from "./components/Hero";
import IdentityMarquee from "./components/IdentityMarquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import CertsAchievements from "./components/CertsAchievements";
import StatsSection from "./components/StatsSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useLenis } from "./lib/useLenis";

export default function App() {
  useLenis();
  const [loaderDone, setLoaderDone] = useState(false);

  return (
    <>
      <Loader onDone={() => setLoaderDone(true)} />
      <AnimatedBackground />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="relative" aria-hidden={!loaderDone}>
        <Hero />
        <IdentityMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <CertsAchievements />
        <StatsSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
