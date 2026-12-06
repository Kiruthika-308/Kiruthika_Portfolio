import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import GlobalStyles from "./styles/GlobalStyles";
import Effects from "./components/Effects";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function App() {
  const main = useRef(null);

  // Smooth, inertial scrolling that stays in sync with the GSAP scroll animations
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: { offset: -70 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  // Scroll reveals for everything below the hero + a timeline line that draws itself
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = ".big, dl .row, .skillrow, article, #experience .item, #about p:not(.big)";
      gsap.set(targets, { opacity: 0, y: 44 });
      ScrollTrigger.batch(targets, {
        start: "top 88%", once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }),
      });
      gsap.utils.toArray("#experience .item").forEach((el) =>
        gsap.fromTo(el, { "--draw": 0 }, { "--draw": 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 60%", scrub: true } })
      );
      gsap.utils.toArray("header h2").forEach((h) =>
        gsap.from(h, { x: -30, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 90%", once: true } })
      );
    });
  }, { scope: main });

  return (
    <>
      <GlobalStyles />
      <Effects />
      <Navbar />
      <main ref={main}>
        <Hero />
        <Showcase />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}