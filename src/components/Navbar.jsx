import { useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import { Menu, X } from "lucide-react";
import { colors, fonts } from "../styles/GlobalStyles";

const NAV = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Work", "work"],
];

const Header = styled.header`
  position: fixed; inset: 0 0 auto 0; z-index: 10;
  background: rgba(5, 6, 15, 0.72); backdrop-filter: blur(14px);
  border-bottom: 1px solid ${colors.line};
  .progress { position: absolute; left: 0; bottom: -1px; height: 2px; width: 100%; transform-origin: left; transform: scaleX(0); background: linear-gradient(90deg, ${colors.violet}, ${colors.cyan}); box-shadow: 0 0 12px ${colors.cyan}; }
  .bar { display: flex; align-items: center; justify-content: space-between; padding: 14px 5vw; }
  .logo { display: flex; align-items: center; gap: 8px; font: 700 20px ${fonts.display}; text-decoration: none; letter-spacing: -0.02em; }
  .logo i { width: 10px; height: 10px; border-radius: 50%; background: ${colors.cyan}; animation: pulse 2s infinite; }
  nav { display: flex; align-items: center; gap: 26px; }
  nav a { position: relative; text-decoration: none; font-size: 15px; font-weight: 500; color: ${colors.muted}; transition: color 0.2s; }
  nav a::after { content: ""; position: absolute; left: 0; bottom: -6px; height: 2px; width: 100%; background: ${colors.cyan}; transform: scaleX(0); transform-origin: left; transition: transform 0.3s; }
  nav a:hover, nav a.on { color: #fff; }
  nav a:hover::after, nav a.on::after { transform: scaleX(1); }
  nav a.cta { padding: 9px 20px; border-radius: 8px; color: #fff; background: linear-gradient(135deg, ${colors.violet}, #4f46e5); box-shadow: 0 0 20px rgba(124, 92, 255, 0.45); }
  nav a.cta::after { display: none; }
  nav a.cta:hover { box-shadow: 0 0 30px rgba(34, 211, 238, 0.6); }
  button { display: none; background: none; border: 0; color: inherit; padding: 6px; cursor: pointer; }
  @media (max-width: 800px) {
    button { display: block; }
    nav { display: ${(p) => (p.open ? "flex" : "none")}; flex-direction: column; align-items: flex-start; gap: 0; padding: 4px 5vw 18px; }
    nav a { padding: 12px 0; width: 100%; font-size: 18px; }
    nav a.cta { margin-top: 8px; text-align: center; }
  }
`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const bar = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      });
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <Header open={open}>
      <div className="bar">
        <a className="logo" href="#home" onClick={close}><i />Kiruthika R</a>
        <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <nav aria-label="Main" style={{ paddingInline: "5vw" }}>
        {NAV.map(([n, id]) => <a key={n} href={`#${id}`} className={active === id ? "on" : ""} onClick={close}>{n}</a>)}
        <a className="cta" href="#contact" onClick={close}>Contact</a>
      </nav>
      <div className="progress" ref={bar} />
    </Header>
  );
}
