import { useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Mail, ArrowDown, FileText } from "lucide-react";
import { colors, fonts } from "../styles/GlobalStyles";
import { Github, Linkedin } from "./BrandIcons";

gsap.registerPlugin(useGSAP);

import me from "../assets/me.webp";

const PHOTO = me;
const RESUME = "/Kiruthika_R_Resume.pdf";

const SOCIAL = [
  { label: "GitHub", href: "https://github.com/Kiruthika-308", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kiruthika-rengarajan-387805317/", Icon: Linkedin },
  { label: "Email", href: "mailto:kiruthika.rengarajan@gmail.com", Icon: Mail },
];
const ROLES = ["Full Stack Developer", "React Engineer", ".NET + MySQL Builder", "React Native Developer"];
const STATS = [[3, "Live products at E2o"], [5, "Projects built"], [6, "Months internship"], [2, "Degrees"]];
const STACK = ["React JS", "React Native", "JavaScript", "ASP.NET", ".NET", "C#", "MySQL", "SQL Server", "HTML5", "CSS3", "Python"];
const ORBIT = [["React", 0], [".NET", 90], ["MySQL", 180], ["React Native", 270]];

const Section = styled.section`
  position: relative; min-height: 100vh; display: flex; flex-direction: column; justify-content: flex-end;
  padding: 120px 6vw 40px; overflow: hidden;
  .blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.45; pointer-events: none; animation: floatT 9s ease-in-out infinite alternate; }
  .b1 { width: 38vw; height: 38vw; top: -8%; left: -8%; background: ${colors.violet}; }
  .b2 { width: 30vw; height: 30vw; bottom: 10%; right: -6%; background: ${colors.cyan}; opacity: 0.25; animation-delay: -4s; }
  .grid { position: relative; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 40px; align-items: center; max-width: 1240px; width: 100%; margin: 0 auto; }
  .hi { display: inline-flex; align-items: center; gap: 10px; padding: 6px 14px; border: 1px solid ${colors.line}; border-radius: 99px; font: 500 13px ${fonts.mono}; color: ${colors.cyan}; background: rgba(34, 211, 238, 0.07); }
  .hi i { width: 8px; height: 8px; border-radius: 50%; background: #34d399; animation: pulse 2s infinite; }
  h1 { margin: 18px 0 0; font-size: clamp(3.4rem, 10vw, 8.4rem); line-height: 0.9; font-weight: 800; letter-spacing: -0.045em;
    background: linear-gradient(100deg, #fff 10%, ${colors.cyan} 40%, ${colors.violet} 65%, ${colors.pink} 85%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 7s linear infinite; }
  .role { margin: 22px 0 0; font: 600 clamp(1.1rem, 2vw, 1.5rem) ${fonts.display}; color: #fff; }
  .type { margin: 6px 0 0; min-height: 1.6em; font: 500 clamp(1rem, 1.8vw, 1.25rem) ${fonts.mono}; color: ${colors.cyan}; }
  .type::after { content: "▍"; margin-left: 2px; animation: blink 1s steps(1) infinite; }
  .intro { margin: 14px 0 0; max-width: 56ch; font-size: 1.08rem; color: ${colors.muted}; }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 28px; }
  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 13px 26px; border-radius: 10px; color: #fff; font-weight: 700; text-decoration: none; background: linear-gradient(135deg, ${colors.violet}, #4f46e5); box-shadow: 0 0 28px rgba(124, 92, 255, 0.5); transition: transform 0.25s, box-shadow 0.25s; }
  .btn:hover { transform: translateY(-3px); box-shadow: 0 8px 40px rgba(34, 211, 238, 0.45); }
  .btn.ghost { background: rgba(255, 255, 255, 0.04); border: 1px solid ${colors.line}; box-shadow: none; }
  .btn.ghost:hover { border-color: ${colors.cyan}; color: ${colors.cyan}; box-shadow: 0 0 24px rgba(34, 211, 238, 0.3); }
  .ico { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 10px; border: 1px solid ${colors.line}; background: rgba(255, 255, 255, 0.04); transition: all 0.25s; }
  .ico:hover { transform: translateY(-3px); border-color: ${colors.cyan}; color: ${colors.cyan}; box-shadow: 0 0 20px rgba(34, 211, 238, 0.35); }

  .photo { position: relative; width: min(420px, 78vw); aspect-ratio: 1; margin: 0 auto; }
  .ring { position: absolute; inset: 0; border-radius: 50%; border: 1.5px dashed rgba(139, 92, 246, 0.55); animation: spin 30s linear infinite; }
  .ring.r2 { inset: -7%; border: 1px solid rgba(34, 211, 238, 0.28); animation-duration: 45s; animation-direction: reverse; }
  .face { position: absolute; inset: 8%; border-radius: 50%; overflow: hidden; display: flex; align-items: flex-end; justify-content: center; animation: bob 5s ease-in-out infinite alternate;
    background: radial-gradient(circle at 30% 25%, #2a2f6b, #0b0e24 70%); box-shadow: 0 0 80px rgba(124, 92, 255, 0.45), inset 0 0 40px rgba(34, 211, 238, 0.18); border: 2px solid rgba(255, 255, 255, 0.14); }
  .face img { width: 118%; max-width: none; height: auto; display: block; margin-bottom: -2%; }
  .face b { font: 800 clamp(4rem, 9vw, 7rem) ${fonts.display}; letter-spacing: -0.05em; background: linear-gradient(135deg, ${colors.cyan}, ${colors.violet}); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .face small { position: absolute; bottom: 14%; font: 500 12px ${fonts.mono}; color: ${colors.muted}; }
  .orbit { position: absolute; inset: -4%; animation: spin 18s linear infinite; }
  .orbit i { position: absolute; inset: 0; transform: rotate(var(--a)); }
  .orbit i span { position: absolute; top: 0; left: 50%; padding: 6px 13px; border-radius: 99px; font: 600 13px ${fonts.mono}; white-space: nowrap; color: #fff; background: ${colors.card}; border: 1px solid rgba(34, 211, 238, 0.5); box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); animation: keep 18s linear infinite; }
  @keyframes keep { from { transform: translate(-50%, -50%) rotate(calc(-1 * var(--a))); } to { transform: translate(-50%, -50%) rotate(calc(-1 * var(--a) - 360deg)); } }

  .stats { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; max-width: 1240px; width: 100%; margin: 56px auto 0; }
  .stat { padding: 18px 20px; border-radius: 14px; border: 1px solid ${colors.line}; background: ${colors.card}; backdrop-filter: blur(10px); }
  .stat b { display: block; font: 800 2.2rem/1 ${fonts.display}; color: #fff; }
  .stat b::after { content: "+"; color: ${colors.cyan}; }
  .stat span { font-size: 14px; color: ${colors.muted}; }
  .marquee { position: relative; overflow: hidden; margin: 36px -6vw 0; padding: 14px 0; border-block: 1px solid ${colors.line}; mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
  .marquee div { display: flex; width: max-content; gap: 48px; animation: marquee 28s linear infinite; }
  .marquee span { font: 600 1.15rem ${fonts.display}; color: ${colors.muted}; white-space: nowrap; }
  .marquee span::before { content: "✦"; margin-right: 48px; color: ${colors.violet}; }
  .wave { position: relative; margin-top: 30px; max-width: 1240px; width: 100%; align-self: center; }
  .wave svg { display: block; width: 100%; height: 110px; }
  .wave path { fill: none; stroke: ${colors.cyan}; stroke-width: 2.5; stroke-linejoin: round; vector-effect: non-scaling-stroke; filter: drop-shadow(0 0 6px ${colors.cyan}); }
  .wave .base { stroke: rgba(255, 255, 255, 0.2); stroke-width: 1; stroke-dasharray: 4 6; }
  .caps { display: flex; justify-content: space-between; gap: 16px; font-size: 14px; color: ${colors.muted}; }
  .caps span:nth-of-type(2) { text-align: center; color: ${colors.cyan}; }
  .caps span:last-of-type { text-align: right; }
  .scroll { align-self: center; margin-top: 18px; color: ${colors.muted}; animation: bob 1.6s ease-in-out infinite alternate; }
  @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } .photo { order: -1; width: min(300px, 70vw); } .stats { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 700px) { .caps span:nth-of-type(2) { display: none; } }
`;

export default function Hero() {
  const root = useRef(null);
  const path = useRef(null);
  const touched = useRef(false);
  const target = useRef(0.5);
  const [role, setRole] = useState("");

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".in", { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, delay: 0.1 })
      .from(".photo", { scale: 0.6, opacity: 0, rotate: -20, duration: 1.3, ease: "elastic.out(1,0.7)" }, 0.2)
      .from(".stat", { y: 30, opacity: 0, duration: 0.7, stagger: 0.1 }, 0.8);
    gsap.utils.toArray(".stat b").forEach((el) => {
      const o = { v: 0 }, to = +el.dataset.to;
      gsap.to(o, { v: to, duration: 2, delay: 1, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)) });
    });
    // photo tilts toward the pointer
    const xTo = gsap.quickTo(".photo", "x", { duration: 0.6 }), yTo = gsap.quickTo(".photo", "y", { duration: 0.6 });
    const mv = (e) => { xTo((e.clientX / innerWidth - 0.5) * 24); yTo((e.clientY / innerHeight - 0.5) * 24); };
    addEventListener("pointermove", mv);
    return () => removeEventListener("pointermove", mv);
  }, { scope: root });

  // typewriter
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setRole(ROLES[0]); return; }
    let i = 0, j = 0, del = false, t;
    const tick = () => {
      const w = ROLES[i];
      j += del ? -1 : 1;
      setRole(w.slice(0, j));
      let d = del ? 35 : 75;
      if (!del && j === w.length) { del = true; d = 1400; }
      else if (del && j === 0) { del = false; i = (i + 1) % ROLES.length; d = 350; }
      t = setTimeout(tick, d);
    };
    tick();
    return () => clearTimeout(t);
  }, []);

  // wave: left = smooth sine (physics), right = hard square (digital code)
  useEffect(() => {
    const el = path.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let m = 0.5, raf;
    const t0 = performance.now();
    const draw = (now) => {
      const t = (now - t0) / 1000;
      if (!touched.current) target.current = 0.5 + 0.5 * Math.sin(t * 0.5);
      m += (target.current - m) * 0.08;
      const k = 0.2 + m * m * 9;
      const phase = reduce ? 0 : t * 1.2;
      let d = "";
      for (let x = 0; x <= 1200; x += 6) {
        const s = Math.sin((x / 1200) * Math.PI * 6 - phase);
        const y = 55 - (40 * Math.tanh(k * s)) / Math.tanh(k);
        d += (x ? "L" : "M") + x + " " + y.toFixed(1);
      }
      el.setAttribute("d", d);
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMove = (e) => { touched.current = true; target.current = Math.min(1, Math.max(0, e.clientX / innerWidth)); };

  return (
    <Section id="home" ref={root} onPointerMove={onMove}>
      <div className="blob b1" /><div className="blob b2" />
      <div className="grid">
        <div>
          <span className="hi in"><i />Open to new projects</span>
          <h1 className="in">Kiruthika R.</h1>
          <p className="role in">Software Developer (Full Stack) at E2o Technologies</p>
          <p className="type in" aria-hidden="true">{role}</p>
          <p className="intro in">
            I started in physics, where you learn to model things that move. Now I build React and React Native front ends on .NET APIs and MySQL, and ship features on live products at E2o Technologies: Ahllo, an HRMS and a mobile app.
          </p>
          <div className="actions in">
            <a className="btn" href="#work">See my work <ArrowDown size={18} /></a>
            <a className="btn ghost" href={RESUME} download><FileText size={18} />Resume</a>
            {SOCIAL.map(({ label, href, Icon }) => (
              <a key={label} className="ico" href={href} aria-label={label} target="_blank" rel="noreferrer"><Icon size={19} /></a>
            ))}
          </div>
        </div>
        <div className="photo">
          <div className="ring" /><div className="ring r2" />
          <div className="face"><img src={PHOTO} alt="Kiruthika R" /></div>
          <div className="orbit" aria-hidden="true">{ORBIT.map(([n, a]) => <i key={n} style={{ "--a": `${a}deg` }}><span>{n}</span></i>)}</div>
        </div>
      </div>
      <div className="stats">
        {STATS.map(([n, l]) => <div className="stat" key={l}><b data-to={n}>{n}</b><span>{l}</span></div>)}
      </div>
      <div className="marquee" aria-hidden="true"><div>{[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}</div></div>
      <div className="wave in" aria-hidden="true">
        <svg viewBox="0 0 1200 110" preserveAspectRatio="none">
          <line className="base" x1="0" y1="55" x2="1200" y2="55" />
          <path ref={path} />
        </svg>
        <div className="caps"><span>BSc Physics, 2023</span><span>Move your pointer across the wave</span><span>MCA and full stack, now</span></div>
      </div>
    </Section>
  );
}