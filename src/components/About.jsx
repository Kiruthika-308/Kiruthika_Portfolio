import styled from "@emotion/styled";
import { Block, colors, fonts } from "../styles/GlobalStyles";

const SKILLS = [
  ["Languages", ["C#", "JavaScript"]],
  ["Front end", ["React", "HTML", "CSS", "JavaScript"]],
  ["Back end", [".NET", "ASP.NET", "ASP.NET MVC", "REST APIs"]],
  ["Databases", ["MySQL", "MS SQL Server", "SQL queries"]],
  ["Foundations", ["OOP", "MVC architecture", "SDLC", "CRUD operations"]],
  ["Tools", ["Visual Studio", "SQL Server Management Studio", "Cloud hosting basics"]],
  ["Learning now", ["React Native"]],
];

const FACTS = [
  ["Master of Computer Applications", "Fatima College, Madurai. May 2025"],
  ["Bachelor of Science, Physics", "Fatima College, Madurai. May 2023"],
];

const GLANCE = [
  // ["Based in", "Madurai, Tamil Nadu"],
  ["Working at", "E2o Technologies, on Ahllo"],
  ["Also built", "HRMS software at Byposs"],
  ["Front end", "React, HTML, CSS, JavaScript"],
  ["Back end", ".NET, ASP.NET, REST APIs"],
  ["Databases", "MySQL, MS SQL Server"],
  // ["Learning", "React Native"],
];

const Lead = styled.div`
  .split { display: grid; grid-template-columns: 1.35fr 1fr; gap: 48px; align-items: start; }
  .glance { padding: 28px; border-radius: 20px; border: 1px solid rgba(232, 160, 192, 0.35); background: linear-gradient(160deg, rgba(142, 33, 85, 0.3), rgba(38, 14, 29, 0.85) 60%); box-shadow: 0 0 60px rgba(142, 33, 85, 0.25); }
  .glance h3 { margin: 0 0 8px; font: 400 1.7rem ${fonts.display}; color: #f6ebf0; }
  .glance div { display: grid; grid-template-columns: 0.8fr 1.4fr; gap: 14px; padding: 14px 0; border-top: 1px solid ${colors.line}; }
  .glance dt { font: 500 12px ${fonts.mono}; letter-spacing: 0.14em; text-transform: uppercase; color: ${colors.cyan}; padding-top: 3px; }
  .glance dd { margin: 0; color: #f6ebf0; }
  .edu { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 40px; }
  .edu .row { margin: 0; grid-template-columns: 1fr; gap: 4px; }
  @media (max-width: 900px) { .split { grid-template-columns: 1fr; } .edu { grid-template-columns: 1fr; } }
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
  li:hover { transform: translateY(-4px) scale(1.05); border-color: ${colors.cyan}; box-shadow: 0 0 18px rgba(232, 160, 192, 0.4); color: #fff; }
  .learn { background: linear-gradient(90deg, rgba(142, 33, 85, 0.22), rgba(232, 160, 192, 0.1)); margin: 0 -14px; padding: 20px 14px; border-radius: 10px; border: 1px solid rgba(142, 33, 85, 0.5); }
  @media (max-width: 600px) { .row { grid-template-columns: 1fr; gap: 8px; } }
`;

export default function About() {
  return (
    <>
      <Block id="about">
        <header><h2>A bit <em>about me.</em></h2></header>
        <Lead>
          <div className="split">
            <div>
              <p className="big">Physics taught me to break a system down. Code lets me build one.</p>
              <p>I'm a full stack developer at E2o Technologies in Madurai. I joined as an intern in April 2026, spent six months across React, .NET and MySQL, and moved into a full-time role in October.</p>
              <p>I studied Physics first, then an MCA, and I've been building database-backed apps since: role-based access, normalized schemas, automated workflows and CRUD screens that people actually use. I've built HRMS software at Byposs, I work on Ahllo at E2o Technologies, and I'm learning React Native to build the Ahllo mobile app.</p>
            </div>
            <article className="glance">
              <h3>At a glance</h3>
              <dl style={{ margin: 0 }}>
                {GLANCE.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
              </dl>
            </article>
          </div>
          <dl className="edu">
            {FACTS.map(([t, d]) => (
              <div className="row" key={t}><dt>{t}</dt><dd>{d}</dd></div>
            ))}
          </dl>
        </Lead>
      </Block>

      <Block id="skills">
        <header><h2>What I <em>work with.</em></h2></header>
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