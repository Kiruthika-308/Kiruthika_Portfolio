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
const ROLES = ["Full Stack Developer", "React Engineer", ".NET + MySQL Builder", "React Native Learner"];
const STATS = [[2, "Live sites at E2o"], [4, "Projects built"], [6, "Months internship"], [2, "Degrees"]];
const STACK = ["React JS", "React Native", "JavaScript", "ASP.NET", ".NET", "C#", "MySQL", "SQL Server", "HTML5", "CSS3"];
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
  .pop { position: absolute; left: 8%; right: 8%; top: -9%; bottom: 8%; overflow: hidden; border-radius: 0 0 9999px 9999px; display: flex; align-items: flex-end; justify-content: center; animation: bob 5s ease-in-out infinite alternate; }
  .pop img { flex: none; width: 114%; max-width: none; height: auto; display: block; margin-bottom: -4%; }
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
  .scroll { align-self: center; margin-top: 18px; color: ${colors.muted}; animation: bob 1.6s ease-in-out infinite alternate; }
  @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } .photo { order: -1; width: min(300px, 70vw); } .stats { grid-template-columns: repeat(2, 1fr); } }
`;

export default function Hero() {
  const root = useRef(null);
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

  return (
    <Section id="home" ref={root}>
      <div className="blob b1" /><div className="blob b2" />
      <div className="grid">
        <div>
          <span className="hi in"><i />Open to new projects</span>
          <h1 className="in">Kiruthika R.</h1>
          <p className="role in">Full Stack Developer at E2o Technologies</p>
          <p className="type in" aria-hidden="true">{role}</p>
          <p className="intro in">
            I started in physics, where you learn to model things that move. Now I build React front ends on .NET APIs and MySQL, work on two live sites at E2o Technologies, Ahllo and an HRMS, and am learning React Native to build the Ahllo mobile app.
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
          <div className="face" />
          <div className="pop"><img src={PHOTO} alt="Kiruthika R" /></div>
          <div className="orbit" aria-hidden="true">{ORBIT.map(([n, a]) => <i key={n} style={{ "--a": `${a}deg` }}><span>{n}</span></i>)}</div>
        </div>
      </div>
      <div className="stats">
        {STATS.map(([n, l]) => <div className="stat" key={l}><b data-to={n}>{n}</b><span>{l}</span></div>)}
      </div>
      <div className="marquee" aria-hidden="true"><div>{[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}</div></div>
    </Section>
  );
}