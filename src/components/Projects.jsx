import styled from "@emotion/styled";
import { Block, colors, fonts } from "../styles/GlobalStyles";

const LIVE = [
  {
    name: "HRMS",
    tag: "Live",
    text: "Live human resource management site. I work on employee records, attendance and leave, shifts and week offs, payroll groups, and face and biometric device punching.",
    tech: ["React JS", "Ant Design", "ASP.NET Core", "Dapper", "MySQL"],
  },
  {
    name: "Ahllo mobile app",
    tag: "In progress",
    text: "The mobile version of Ahllo, built in React Native. I'm learning the framework by building it.",
    tech: ["React Native"],
  },
];

const MORE = [
  {
    name: "Smart Recruit Mobile Application",
    where: "Embuzz Technologies Private Limited",
    when: "Dec 2024 to Apr 2025",
    text: "Recruitment management app with role-based access for candidate tracking, tasks and evaluations. Optimized the SQL Server database and automated workflows.",
    tech: ["ASP.NET", "C#", "SQL Server"],
  },
  {
    name: "Internal Assessment Management",
    where: "Fatima College",
    when: "Sep 2024 to Nov 2024",
    text: "Web system for student assessments on a normalized database. Automated mark processing cut manual effort by about 30%.",
    tech: ["ASP.NET", "C#", "SQL Server"],
  },
];

const Feature = styled.article`
  padding: clamp(24px, 4vw, 44px); border-radius: 18px; color: #fff; margin-bottom: 18px; border: 1px solid rgba(124, 92, 255, 0.5);
  background: linear-gradient(135deg, rgba(124, 92, 255, 0.35), rgba(14, 17, 38, 0.85) 55%, rgba(34, 211, 238, 0.2));
  box-shadow: 0 0 60px rgba(124, 92, 255, 0.25);
  .tag { display: inline-block; padding: 3px 12px; border-radius: 99px; background: ${colors.cyan}; color: #04050d; font-size: 13px; font-weight: 700; animation: pulse 2s infinite; }
  h3 { margin: 14px 0 0; font-size: clamp(2.4rem, 6vw, 4.4rem); line-height: 1; letter-spacing: -0.04em; background: linear-gradient(90deg, #fff, ${colors.cyan}); -webkit-background-clip: text; background-clip: text; color: transparent; }
  p { margin: 14px 0 0; max-width: 52ch; color: rgba(255, 255, 255, 0.82); }
  ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 22px 0 0; padding: 0; list-style: none; }
  li { padding: 4px 14px; border: 1.5px solid rgba(255, 255, 255, 0.55); border-radius: 99px; font-size: 14px; font-weight: 600; }
`;

const Pair = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 18px;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;

const Live = styled.article`
  padding: clamp(22px, 3vw, 32px); border-radius: 16px; color: #fff; border: 1px solid rgba(34, 211, 238, 0.4);
  background: linear-gradient(160deg, rgba(34, 211, 238, 0.14), rgba(14, 17, 38, 0.88) 60%);
  &:hover { border-color: rgba(34, 211, 238, 0.8); transform: translateY(-4px); }
  .tag { display: inline-flex; align-items: center; gap: 8px; font: 500 13px ${fonts.mono}; color: ${colors.cyan}; }
  .tag i { width: 8px; height: 8px; border-radius: 50%; background: #34d399; animation: pulse 2s infinite; }
  h3 { margin: 12px 0 0; font-size: clamp(1.7rem, 3.4vw, 2.3rem); line-height: 1.05; letter-spacing: -0.03em; }
  .where { margin: 4px 0 0; font-size: 14px; color: ${colors.muted}; }
  p.text { margin: 14px 0 0; color: rgba(255, 255, 255, 0.78); }
  ul { display: flex; flex-wrap: wrap; gap: 6px; margin: 18px 0 0; padding: 0; list-style: none; }
  li { padding: 3px 12px; border-radius: 6px; background: rgba(34, 211, 238, 0.1); border: 1px solid rgba(34, 211, 238, 0.3); color: ${colors.cyan}; font: 500 12px ${fonts.mono}; }
`;

const Row = styled.article`
  display: grid; grid-template-columns: 1.6fr 1fr; gap: 12px 32px; padding: 26px 24px; margin-bottom: 14px; border: 1px solid ${colors.line}; border-radius: 14px; background: ${colors.card};
  &:hover { border-color: rgba(34, 211, 238, 0.55); transform: translateY(-4px); }
  h3 { margin: 0; font-size: 1.4rem; letter-spacing: -0.02em; color: #fff; }
  .meta { margin: 2px 0 10px; font-size: 14px; color: ${colors.muted}; }
  .text { margin: 0; color: ${colors.muted}; max-width: 58ch; }
  ul { display: flex; flex-wrap: wrap; align-content: flex-start; justify-content: flex-end; gap: 6px; margin: 0; padding: 0; list-style: none; }
  li { padding: 3px 12px; border-radius: 6px; background: rgba(34, 211, 238, 0.1); border: 1px solid rgba(34, 211, 238, 0.3); color: ${colors.cyan}; font: 500 12px ${fonts.mono}; }
  @media (max-width: 700px) { grid-template-columns: 1fr; ul { justify-content: flex-start; } }
`;

export default function Projects() {
  return (
    <Block id="work">
      <header><h2>Work</h2></header>
      <div>
        <Feature>
          <span className="tag">Live in production</span>
          <h3>Ahllo</h3>
          <p>A live multi-service platform by E2o Technologies. I build React front-end and .NET API features on it: services and bookings, video meetings, dynamic forms, digital books, courses, dashboards and reports.</p>
          <ul><li>React JS</li><li>Ant Design</li><li>ASP.NET Core</li><li>MySQL</li><li>100ms</li></ul>
        </Feature>
        <Pair>
          {LIVE.map((p) => (
            <Live key={p.name}>
              <span className="tag"><i />{p.tag}</span>
              <h3>{p.name}</h3>
              <p className="where">E2o Technologies</p>
              <p className="text">{p.text}</p>
              <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            </Live>
          ))}
        </Pair>
        {MORE.map((p) => (
          <Row key={p.name}>
            <div>
              <h3>{p.name}</h3>
              <p className="meta">{p.where}, {p.when}</p>
              <p className="text">{p.text}</p>
            </div>
            <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </Row>
        ))}
      </div>
    </Block>
  );
}