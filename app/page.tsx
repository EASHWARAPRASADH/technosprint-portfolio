"use client";

import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Timeline from "@/components/sections/Timeline";
import Team from "@/components/sections/Team";
import Clients from "@/components/sections/Clients";
import Partners from "@/components/sections/Partners";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/sections/Preloader";
import { useStore } from "@/store/useStore";

export default function Home() {
  const isLoaded = useStore((state) => state.isLoaded);

  return (
    <>
      {!isLoaded && <Preloader />}
      <div className="page-content">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Timeline />
        <Team />
        <Projects />
        <Clients />
        <Partners />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
