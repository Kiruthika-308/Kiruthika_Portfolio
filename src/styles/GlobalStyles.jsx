import { Global, css } from "@emotion/react";
import styled from "@emotion/styled";

export const colors = {
  cobalt: "#b24a80",
  violet: "#b24a80",
  lilac: "rgba(142, 33, 85, 0.35)",
  cyan: "#E8A0C0",
  pink: "#f6c6da",
  sun: "#ffd43b",
  ink: "#f6ebf0",
  paper: "#170a12",
  muted: "#bba7b2",
  line: "rgba(255, 255, 255, 0.12)",
  card: "rgba(38, 14, 29, 0.72)",
};

export const fonts = {
  display: '"Instrument Serif", Georgia, serif',
  body: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

const styles = css`
  @import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap");
  *, *::before, *::after { box-sizing: border-box; }
  html.lenis, html.lenis body { height: auto; }
  @media (max-width: 800px) { *, *::before, *::after { backdrop-filter: none !important; } } /* blur behind glass cards is what makes phones stutter */
  .lenis.lenis-smooth { scroll-behavior: auto !important; }
  .lenis.lenis-stopped { overflow: hidden; }
  body {
    margin: 0; background: ${colors.paper}; color: ${colors.ink};
    font-family: ${fonts.body}; font-size: 17px; line-height: 1.6; overflow-x: hidden;
  }
  main { position: relative; z-index: 1; }
  h1, h2, h3 { font-family: ${fonts.display}; font-weight: 400; }
  em { font-style: italic; }
  h1, h2, h3, .big, .name, .chip b, .links b, .stat b { word-spacing: 0.1em; }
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
  @keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(232, 160, 192, 0.55); } 50% { box-shadow: 0 0 0 10px rgba(232, 160, 192, 0); } }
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
    background: radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(142, 33, 85, 0.18), transparent 45%);
  }
  article:hover::before { opacity: 1; }
`;

export default function GlobalStyles() {
  return <Global styles={styles} />;
}

/* Shared layout: mono label, big serif heading with an italic rose ending, content below */
export const Block = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 120px 6vw 0;
  > header { margin-bottom: 44px; }
  > header::before { content: "${(p) => p.id || ""}"; display: block; margin-bottom: 14px; font: 500 12px ${fonts.mono}; letter-spacing: 0.22em; text-transform: uppercase; color: ${colors.cyan}; }
  h2 { margin: 0; font-family: ${fonts.display}; font-size: clamp(2.8rem, 6.4vw, 5.2rem); line-height: 1.02; letter-spacing: -0.025em; font-weight: 400; color: #f6ebf0; }
  h2 em { color: ${colors.cyan}; padding-right: 0.05em; }
  h2 small { margin-left: 12px; font: 500 14px ${fonts.mono}; letter-spacing: 0.1em; color: ${colors.cyan}; vertical-align: super; }
  @media (max-width: 800px) { padding-top: 80px; }
`;