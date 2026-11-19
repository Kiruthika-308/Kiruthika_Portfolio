import { useRef } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { colors } from "../styles/GlobalStyles";
import Astronaut from "./Astronaut";
import SceneCards from "./SceneCards";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Your own character pictures live in /public/images (character-line.png + character-3d.png).
// Set USE_OWN_IMAGES = false to go back to the built-in SVG character.
const USE_OWN_IMAGES = true;
const IMAGES = USE_OWN_IMAGES ? { line: "/images/character-line.png", color: "/images/character-3d.png" } : null;

const Section = styled.section`
  position: relative;
  height: 100vh;
  overflow: hidden;
  background: radial-gradient(ellipse at 50% 100%, rgba(124, 92, 255, 0.28), transparent 60%);
  font-size: clamp(8px, 1vw, 20px); /* 1em in the cards scales with screen width */
  @media (max-width: 700px) { .card { display: none; } }
`;

const Headline = styled.h2`
  position: absolute;
  top: 13vh;
  left: 50%;
  transform: translateX(-50%);
  width: min(760px, 88vw);
  margin: 0;
  text-align: center;
  font-size: clamp(1.7rem, 3.4vw, 2.8rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: #fff;
  text-shadow: 0 0 40px rgba(124, 92, 255, 0.7);
  opacity: 0;
`;

const Figure = styled.div`
  position: absolute;
  bottom: -2px; /* the picture's bottom edge sits on the bottom of the screen */
  left: 50%;
  transform: translateX(-50%);
  width: min(46vw, 78vh, 780px); /* pictures are wider than the old SVG (1312x1199) */
  min-width: 300px;
  z-index: 1;
  &::before { content: ""; position: absolute; inset: -18% -30% 0; z-index: -1; border-radius: 50%; background: radial-gradient(circle, rgba(34, 211, 238, 0.28), rgba(124, 92, 255, 0.2) 40%, transparent 68%); animation: bob 5s ease-in-out infinite alternate; }
  .line, .color { display: block; width: 100%; height: auto; animation: bob 5s ease-in-out infinite alternate; }
  .line { filter: drop-shadow(0 0 10px rgba(120, 150, 255, 0.35)); }
  .color { filter: drop-shadow(0 0 26px rgba(124, 92, 255, 0.55)); }
  .color { position: absolute; inset: 0; opacity: 0; }
`;

export default function Showcase() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const k = Math.min(1, window.innerWidth / 1920);
        gsap.set(".card", { filter: "blur(0px)" });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=2800", scrub: 1, pin: true },
        });

        tl.to({}, { duration: 0.5 }); // hold on the line-art picture

        // Phase 1: cards shrink back and soften, character starts to turn colour
        tl.to(".color", { opacity: 0.5, duration: 1.4, ease: "none" }, 0.5);
        tl.to(".line", { opacity: 0.35, duration: 1.4, ease: "none" }, 0.5);
        gsap.utils.toArray(".card").forEach((el) => {
          tl.to(el, { scale: 0.86, opacity: 0.6, filter: "blur(1.2px)", x: +el.dataset.dx * k, y: +el.dataset.dy * k, duration: 1.4, ease: "power1.inOut" }, 0.5);
        });

        // Phase 2: cards disappear, full colour character, headline appears
        tl.to(".card", { opacity: 0, scale: 0.7, filter: "blur(6px)", duration: 1.2, ease: "power1.in" }, 2);
        tl.to(".color", { opacity: 1, duration: 1.2, ease: "none" }, 2);
        tl.to(".line", { opacity: 0, duration: 1.2, ease: "none" }, 2);
        tl.fromTo(".headline", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, 2.6);

        tl.to({}, { duration: 0.6 }); // short hold on the finished picture
      });

      // Less motion: show the finished picture straight away
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".color", { opacity: 1 });
        gsap.set(".line", { opacity: 0 });
        gsap.set(".card", { opacity: 0 });
        gsap.set(".headline", { opacity: 1 });
      });
    },
    { scope: root }
  );

  return (
    <Section id="showcase" ref={root}>
      <Headline className="headline">From the database to the screen, and now to mobile.</Headline>

      <SceneCards />

      <Figure>
        {IMAGES ? (
          <>
            <img className="line" src={IMAGES.line} alt="Illustration of a developer in a space suit with headphones and goggles" />
            <img className="color" src={IMAGES.color} alt="" />
          </>
        ) : (
          <>
            <Astronaut layer="line" />
            <Astronaut layer="color" />
          </>
        )}
      </Figure>
    </Section>
  );
}