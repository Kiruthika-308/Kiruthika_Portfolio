import styled from "@emotion/styled";
import { Mail } from "lucide-react";
import { colors, fonts } from "../styles/GlobalStyles";
import { Github, Linkedin } from "./BrandIcons";

const Section = styled.section`
  margin-top: 120px; padding: 100px 6vw 36px; color: #fff; position: relative; overflow: hidden;
  background: radial-gradient(ellipse at 50% 0%, rgba(124, 92, 255, 0.35), transparent 65%);
  border-top: 1px solid ${colors.line};
  .in { max-width: 1120px; margin: 0 auto; }
  h2 { margin: 0; font-size: clamp(2.6rem, 8vw, 6.5rem); line-height: 0.95; letter-spacing: -0.04em; font-weight: 800; background: linear-gradient(100deg, #fff, ${colors.cyan}, ${colors.violet}, ${colors.pink}, #fff); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 6s linear infinite; }
  p { margin: 18px 0 0; max-width: 46ch; color: ${colors.muted}; }
  .mail { display: inline-flex; align-items: center; gap: 12px; margin-top: 30px; padding: 14px 26px; border-radius: 8px; background: linear-gradient(135deg, ${colors.cyan}, ${colors.violet}); color: #04050d; font: 700 clamp(1rem, 2.4vw, 1.4rem) ${fonts.display}; text-decoration: none; word-break: break-all; box-shadow: 0 0 40px rgba(34, 211, 238, 0.35); transition: transform 0.25s, box-shadow 0.25s; }
  .mail:hover { transform: translateY(-4px) scale(1.03); box-shadow: 0 10px 60px rgba(124, 92, 255, 0.6); }
  .links { display: flex; gap: 12px; margin-top: 22px; }
  .links a { display: inline-flex; align-items: center; gap: 8px; text-decoration: underline; text-underline-offset: 4px; color: ${colors.muted}; transition: color 0.2s; }
  .links a:hover { color: ${colors.cyan}; }
  footer { max-width: 1120px; margin: 80px auto 0; padding-top: 20px; border-top: 1px solid ${colors.line}; font-size: 14px; color: ${colors.muted}; }
`;

export default function Contact() {
  return (
    <Section id="contact">
      <div className="in">
        <h2>Have something to build?</h2>
        <p>I'm open to full stack work and mobile projects. Send me a note and I'll reply.</p>
        <a className="mail" href="mailto:kiruthika.rengarajan@gmail.com"><Mail size={22} />kiruthika.rengarajan@gmail.com</a>
        <div className="links">
          <a href="https://github.com/Kiruthika-308" target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>
          <a href="https://www.linkedin.com/in/kiruthika-rengarajan-387805317/" target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>
        </div>
      </div>
      <footer>Kiruthika R, Madurai. Built with React.</footer>
    </Section>
  );
}