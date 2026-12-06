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
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(useGSAP, ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true }); // phone address bar growing/shrinking no longer re-triggers layout jumps

export default function App() {
  const main = useRef(null);

  // Smooth, inertial scrolling that stays in sync with the GSAP scroll animations
  useEffect(() => {
    // Smooth scrolling only for a mouse/trackpad; phones keep their own native scrolling, which is the smoothest there
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, anchors: { offset: -70 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  // Scroll motion, kept light so scrolling stays smooth: headings wipe up from a mask, cards and text fade in with a short rise,
  // the timeline line draws itself, and on desktop the portrait drifts a little slower than the page.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("main > section > header h2").forEach((h) =>
        gsap.fromTo(h, { clipPath: "inset(0 0 120% 0)", yPercent: 40 }, { clipPath: "inset(-5% 0 -25% 0)", yPercent: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 92%", once: true } })
      );

      const items = "dl .row, .skillrow, article, .certrow, #experience .item, .big, #about p:not(.big)";
      gsap.set(items, { opacity: 0, y: 24 });
      ScrollTrigger.batch(items, {
        start: "top 92%", once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power2.out", clearProps: "transform,opacity" }),
      });

      gsap.utils.toArray("#experience .item").forEach((el) =>
        gsap.fromTo(el, { "--draw": 0 }, { "--draw": 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 60%", scrub: true } })
      );

      if (matchMedia("(min-width: 901px)").matches)
        gsap.to(".photo", { yPercent: -8, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } });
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
        <Certifications />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}