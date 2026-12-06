import { Global, css } from "@emotion/react";
import styled from "@emotion/styled";

export const colors = {
  cobalt: "#7c5cff",
  violet: "#8b5cf6",
  lilac: "rgba(139, 92, 246, 0.35)",
  cyan: "#22d3ee",
  pink: "#f472b6",
  sun: "#ffd43b",
  ink: "#eaf0ff",
  paper: "#05060f",
  muted: "#9aa3c7",
  line: "rgba(255, 255, 255, 0.12)",
  card: "rgba(14, 17, 38, 0.72)",
};

export const fonts = {
  display: '"Bricolage Grotesque", system-ui, sans-serif',
  body: '"Instrument Sans", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

const styles = css`
  @import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap");
  *, *::before, *::after { box-sizing: border-box; }
  html.lenis, html.lenis body { height: auto; }
  .lenis.lenis-smooth { scroll-behavior: auto !important; }
  .lenis.lenis-stopped { overflow: hidden; }
  body {
    margin: 0; background: ${colors.paper}; color: ${colors.ink};
    font-family: ${fonts.body}; font-size: 17px; line-height: 1.6; overflow-x: hidden;
  }
  main { position: relative; z-index: 1; }
  h1, h2, h3 { font-family: ${fonts.display}; }
  a { color: inherit; }
  ::selection { background: ${colors.violet}; color: #fff; }
  section[id] { scroll-margin-top: 70px; }
  :focus-visible { outline: 2px solid ${colors.cyan}; outline-offset: 3px; }
  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: ${colors.paper}; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(${colors.violet}, ${colors.cyan}); border-radius: 8px; }

  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes floatT { from { translate: 0 -8px; } to { translate: 0 10px; } }
  @keyframes bob { from { transform: translateY(0); } to { transform: translateY(-14px); } }
  @keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.55); } 50% { box-shadow: 0 0 0 10px rgba(34, 211, 238, 0); } }
  @keyframes shine { to { background-position: 200% center; } }
  @keyframes marquee { to { transform: translateX(-50%); } }
  @keyframes blink { 50% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }

  /* cursor spotlight on cards (set by Effects.jsx) */
  article { position: relative; overflow: hidden; transition: transform 0.3s, border-color 0.3s; }
  article::before {
    content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity 0.3s;
    background: radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(124, 92, 255, 0.18), transparent 45%);
  }
  article:hover::before { opacity: 1; }
`;

export default function GlobalStyles() {
  return <Global styles={styles} />;
}

/* Shared layout: sticky heading on the left, content on the right */
export const Block = styled.section`
  max-width: 1120px;
  margin: 0 auto;
  padding: 110px 6vw 0;
  display: grid;
  grid-template-columns: minmax(160px, 1fr) 3.2fr;
  gap: 40px;
  > header { position: sticky; top: 100px; align-self: start; }
  > header::before { content: "// ${(p) => p.id || ""}"; display: block; margin-bottom: 8px; font: 500 13px ${fonts.mono}; color: ${colors.cyan}; text-transform: lowercase; }
  h2 { margin: 0; font-size: clamp(1.8rem, 3vw, 2.4rem); line-height: 1.1; letter-spacing: -0.02em; font-weight: 800;
    background: linear-gradient(90deg, #fff, ${colors.cyan}, ${colors.violet}, #fff); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 6s linear infinite; }
  @media (max-width: 800px) {
    grid-template-columns: 1fr; gap: 24px; padding-top: 80px;
    > header { position: static; }
  }
`;