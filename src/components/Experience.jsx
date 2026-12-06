import styled from "@emotion/styled";
import { Block, colors, fonts } from "../styles/GlobalStyles";

/* Newest first. Copy one block to add a role. */
const JOBS = [
  {
    title: "Full Stack Developer",
    when: "Oct 2026 to now",
    note: "Joined full time after the internship.",
    points: [
      "Develop and maintain features for Ahllo, a live production platform, across the front end and back end.",
      "Build responsive React interfaces integrated with .NET APIs and MySQL databases.",
      "Work on Ahllo and the HRMS, both live, and learn React Native to build the Ahllo mobile app.",
      "Collaborate with the team to deliver, test and improve application functionality.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    when: "Apr 2026 to Sep 2026",
    note: "Six months learning the team's stack on real work.",
    points: [
      "Front end: built responsive interfaces with React, HTML5 and CSS3.",
      "Back end: built and consumed APIs with .NET (C#) and ASP.NET.",
      "Database: designed tables and wrote SQL queries in MySQL.",
      "Contributed to Ahllo as part of the development team.",
    ],
  },
];

const Timeline = styled.ol`
  margin: 0; padding: 0; list-style: none;
  .item { position: relative; padding: 0 0 48px 36px; margin-left: 8px; --draw: 1; }
  .item::after { content: ""; position: absolute; left: -1px; top: 0; bottom: 0; width: 2px; background: linear-gradient(${colors.cyan}, ${colors.violet}); box-shadow: 0 0 10px ${colors.cyan}; transform-origin: top; transform: scaleY(var(--draw)); }
  .item:last-child { padding-bottom: 0; }
  .item:last-child::after { display: none; }
  .item::before { content: ""; position: absolute; left: -9px; top: 6px; width: 16px; height: 16px; border-radius: 50%; background: ${colors.cyan}; border: 2px solid #05060f; animation: pulse 2s infinite; z-index: 1; }
  .when { font: 500 14px ${fonts.mono}; color: ${colors.cyan}; }
  h3 { margin: 2px 0 0; font-size: clamp(1.5rem, 2.6vw, 2rem); letter-spacing: -0.02em; }
  .co { margin: 0; font: 500 1rem ${fonts.body}; color: ${colors.muted}; }
  .note { margin: 14px 0 0; }
  ul { margin: 10px 0 0; padding-left: 20px; color: ${colors.muted}; max-width: 60ch; }
  li { margin-bottom: 6px; }
`;

export default function Experience() {
  return (
    <Block id="experience">
      <header><h2>Experience</h2></header>
      <Timeline>
        {JOBS.map((j) => (
          <li className="item" key={j.title}>
            <span className="when">{j.when}</span>
            <h3>{j.title}</h3>
            <p className="co">E2o Technologies</p>
            <p className="note">{j.note}</p>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </Timeline>
    </Block>
  );
}