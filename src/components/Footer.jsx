import styled from "@emotion/styled";
import { ArrowUp } from "lucide-react";
import { colors, fonts } from "../styles/GlobalStyles";

const Bar = styled.footer`
  position: relative; z-index: 1; border-top: 1px solid ${colors.line}; background: rgba(23, 10, 18, 0.85);
  .in { max-width: 1200px; margin: 0 auto; padding: 36px 6vw; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 20px; }
  .sig { font: italic 400 2rem ${fonts.display}; color: ${colors.cyan}; text-decoration: none; }
  .copy { font: 500 12px ${fonts.mono}; letter-spacing: 0.08em; color: ${colors.muted}; text-align: center; }
  .top { justify-self: end; display: inline-flex; align-items: center; gap: 10px; padding: 12px 20px; border-radius: 99px; border: 1px solid ${colors.line}; background: transparent; color: #fff; font: 500 12px ${fonts.mono}; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; transition: border-color 0.25s, transform 0.25s; }
  .top:hover { border-color: ${colors.cyan}; transform: translateY(-2px); }
  @media (max-width: 800px) { .in { grid-template-columns: 1fr; justify-items: center; } .top { justify-self: center; } }
`;

export default function Footer() {
  return (
    <Bar>
      <div className="in">
        <a className="sig" href="#home">Kiruthika</a>
        <span className="copy">© 2026 Kiruthika R · Madurai, Tamil Nadu · Built with React</span>
        <button className="top" onClick={() => (window.scrollTo({ top: 0, behavior: "smooth" }))}>Back to top <ArrowUp size={16} /></button>
      </div>
    </Bar>
  );
}
