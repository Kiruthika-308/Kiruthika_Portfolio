import styled from "@emotion/styled";
import { Block, colors, fonts } from "../styles/GlobalStyles";

const GROUPS = [
  ["Microsoft", [["Introduction to AI in Azure", "Dec 2025"]]],
  ["Cisco Networking Academy", [["Python", "Apr 2025"], ["Data Analytics Essentials", "Jan 2025"]]],
  ["Sololearn", [["SQL Intermediate", "Feb 2025"]]],
  ["NPTEL", [["Python for Data Science", "Oct 2024"]]],
  ["Kbs Infotech", [["Web Development and Cloud Hosting", "Jun 2024"]]],
];
const COUNT = GROUPS.reduce((n, [, l]) => n + l.length, 0);

const List = styled.div`
  border-top: 1px solid ${colors.line};
  .certrow { display: grid; grid-template-columns: 1fr 2.4fr; gap: 20px; padding: 26px 0; border-bottom: 1px solid ${colors.line}; }
  .org { font: 500 13px ${fonts.mono}; letter-spacing: 0.16em; text-transform: uppercase; color: ${colors.cyan}; padding-top: 6px; }
  ul { margin: 0; padding: 0; list-style: none; }
  li { display: flex; align-items: baseline; justify-content: space-between; gap: 20px; padding: 6px 0; }
  li + li { border-top: 1px solid rgba(255, 255, 255, 0.06); margin-top: 6px; padding-top: 12px; }
  .name { font: 400 clamp(1.3rem, 2.4vw, 1.8rem) ${fonts.display}; color: #f6ebf0; }
  .date { font: 500 13px ${fonts.mono}; color: ${colors.muted}; white-space: nowrap; }
  @media (max-width: 700px) { .certrow { grid-template-columns: 1fr; gap: 6px; } }
`;

export default function Certifications() {
  return (
    <Block id="certifications">
      <header><h2>Certifi<em>cations</em><small>{COUNT}</small></h2></header>
      <List>
        {GROUPS.map(([org, items]) => (
          <div className="certrow" key={org}>
            <span className="org">{org}</span>
            <ul>{items.map(([n, d]) => <li key={n}><span className="name">{n}</span><span className="date">{d}</span></li>)}</ul>
          </div>
        ))}
      </List>
    </Block>
  );
}
