import { useState } from "react";
import styled from "@emotion/styled";
import { Mail, Copy, Check } from "lucide-react";
import { colors, fonts } from "../styles/GlobalStyles";
import { Github, Linkedin } from "./BrandIcons";

const EMAIL = "kiruthika.rengarajan@gmail.com";

const Section = styled.section`
  margin-top: 120px; padding: 100px 6vw 36px; color: #fff; position: relative; overflow: hidden;
  background: radial-gradient(ellipse at 50% 0%, rgba(142, 33, 85, 0.4), transparent 65%);
  border-top: 1px solid ${colors.line};
  .in { max-width: 1200px; margin: 0 auto; }
  h2 { margin: 0; font: 400 clamp(3rem, 8.4vw, 7rem) / 1 ${fonts.display}; letter-spacing: -0.03em; color: #f6ebf0; }
  h2 em { color: ${colors.cyan}; }
  p { margin: 22px 0 0; max-width: 46ch; font-size: 1.1rem; color: ${colors.muted}; }
  .row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
  .mail { display: inline-flex; align-items: center; gap: 12px; padding: 16px 28px; border-radius: 99px; background: linear-gradient(135deg, #b24a80, #6a1a42); color: #fff; font: 600 clamp(1rem, 2vw, 1.15rem) ${fonts.body}; text-decoration: none; word-break: break-all; box-shadow: 0 10px 50px rgba(142, 33, 85, 0.5); transition: transform 0.25s, box-shadow 0.25s; }
  .mail:hover { transform: translateY(-3px); box-shadow: 0 14px 60px rgba(232, 160, 192, 0.35); }
  .copy { display: inline-flex; align-items: center; gap: 10px; padding: 16px 26px; border-radius: 99px; border: 1px solid ${colors.line}; background: rgba(255, 255, 255, 0.04); color: #fff; font: 600 1rem ${fonts.body}; cursor: pointer; transition: border-color 0.25s; }
  .copy:hover { border-color: ${colors.cyan}; }
  .links { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 56px; }
  .links a { display: flex; align-items: center; gap: 14px; padding: 22px 24px; border-radius: 18px; border: 1px solid ${colors.line}; background: ${colors.card}; text-decoration: none; color: #fff; transition: border-color 0.25s, transform 0.25s; }
  .links a:hover { border-color: ${colors.cyan}; transform: translateY(-3px); }
  .links b { display: block; font: 400 1.5rem ${fonts.display}; }
  .links span { font: 500 12px ${fonts.mono}; color: ${colors.muted}; }
  @media (max-width: 600px) { .links { grid-template-columns: 1fr; } }
`;

export default function Contact() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard blocked */ }
  };
  return (
    <Section id="contact">
      <div className="in">
        <h2>Have something <em>to build?</em></h2>
        <p>I'm open to full stack work and mobile projects. Send me a note and I'll reply.</p>
        <div className="row">
          <a className="mail" href={`mailto:${EMAIL}`}><Mail size={20} />{EMAIL}</a>
          <button className="copy" onClick={copy} aria-live="polite">{done ? <Check size={18} /> : <Copy size={18} />}{done ? "Copied" : "Copy email"}</button>
        </div>
        <div className="links">
          <a href="https://github.com/Kiruthika-308" target="_blank" rel="noreferrer"><Github size={26} /><div><b>GitHub</b><span>Kiruthika-308</span></div></a>
          <a href="https://www.linkedin.com/in/kiruthika-rengarajan-387805317/" target="_blank" rel="noreferrer"><Linkedin size={26} /><div><b>LinkedIn</b><span>kiruthika-rengarajan</span></div></a>
        </div>
      </div>
    </Section>
  );
}
