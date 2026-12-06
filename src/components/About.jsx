import styled from "@emotion/styled";
import { Block, colors, fonts } from "../styles/GlobalStyles";

const SKILLS = [
  ["Languages", ["C#", "JavaScript"]],
  ["Front end", ["React", "HTML5", "CSS3"]],
  ["Back end", ["ASP.NET", "ASP.NET MVC", ".NET", "APIs"]],
  ["Databases", ["MySQL", "Microsoft SQL Server", "SQL queries"]],
  ["Foundations", ["OOP", "MVC architecture", "SDLC", "CRUD operations"]],
  ["Tools", ["Visual Studio", "SQL Server Management Studio", "Cloud hosting basics"]],
  ["Learning now", ["React Native"]],
];

const FACTS = [
  ["Master of Computer Applications", "Fatima College, Madurai. May 2025"],
  ["Bachelor of Science, Physics", "Fatima College, Madurai. May 2023"],
  ["Certifications", "Web Development & Cloud Hosting, Data Analytics Essentials, SQL Intermediate"],
];

const Lead = styled.div`
  p { margin: 0 0 18px; max-width: 62ch; color: ${colors.muted}; }
  .big { font: 500 clamp(1.4rem, 2.6vw, 2rem) / 1.3 ${fonts.display}; letter-spacing: -0.015em; color: ${colors.ink}; max-width: 30ch; margin-bottom: 26px; }
  dl { margin: 36px 0 0; }
  .row { display: grid; grid-template-columns: 1fr 1.4fr; gap: 20px; padding: 16px 0; border: 1px solid ${colors.line}; border-radius: 12px; padding: 16px 20px; margin-bottom: 12px; background: ${colors.card}; transition: border-color 0.3s, transform 0.3s; }
  .row:hover { border-color: ${colors.cyan}; transform: translateX(6px); }
  dt { font-weight: 600; color: #fff; }
  dd { margin: 0; color: ${colors.muted}; }
  @media (max-width: 600px) { .row { grid-template-columns: 1fr; gap: 2px; } }
`;

const Rows = styled.div`
  .row { display: grid; grid-template-columns: 1fr 2.4fr; gap: 20px; padding: 20px 0; border-top: 1px solid ${colors.line}; }
  h3 { margin: 0; font: 500 0.95rem ${fonts.mono}; color: ${colors.cyan}; }
  ul { display: flex; flex-wrap: wrap; gap: 8px 22px; margin: 0; padding: 0; list-style: none; }
  li { padding: 4px 16px; border-radius: 99px; border: 1px solid ${colors.line}; background: rgba(255, 255, 255, 0.05); font: 500 1.05rem ${fonts.display}; transition: all 0.25s; cursor: default; }
  li:hover { transform: translateY(-4px) scale(1.05); border-color: ${colors.cyan}; box-shadow: 0 0 18px rgba(34, 211, 238, 0.4); color: #fff; }
  .learn { background: linear-gradient(90deg, rgba(124, 92, 255, 0.22), rgba(34, 211, 238, 0.1)); margin: 0 -14px; padding: 20px 14px; border-radius: 10px; border: 1px solid rgba(124, 92, 255, 0.5); }
  @media (max-width: 600px) { .row { grid-template-columns: 1fr; gap: 8px; } }
`;

export default function About() {
  return (
    <>
      <Block id="about">
        <header><h2>About</h2></header>
        <Lead>
          <p className="big">Physics taught me to break a system down. Code lets me build one.</p>
          <p>I'm a full stack developer at E2o Technologies in Madurai. I joined as an intern in April 2026, spent six months across React, .NET and MySQL, and moved into a full-time role in October.</p>
          <p>I studied Physics first, then an MCA, and I've been building database-backed apps since: role-based access, normalized schemas, automated workflows and CRUD screens that people actually use. Today I work on two live sites, Ahllo and an HRMS, and I'm learning React Native to build the Ahllo mobile app.</p>
          <dl>
            {FACTS.map(([t, d]) => (
              <div className="row" key={t}><dt>{t}</dt><dd>{d}</dd></div>
            ))}
          </dl>
        </Lead>
      </Block>

      <Block id="skills">
        <header><h2>Skills</h2></header>
        <Rows>
          {SKILLS.map(([group, items]) => (
            <div className={`row skillrow${group === "Learning now" ? " learn" : ""}`} key={group}>
              <h3>{group}</h3>
              <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </Rows>
      </Block>
    </>
  );
}