import styled from "@emotion/styled";
import { colors } from "../styles/GlobalStyles";

/*
  The floating "app" cards from the monday.com hero, filled with portfolio content.
  They are decoration, so the whole group is hidden from screen readers.
  Sizes use em, so they scale with the screen (see Scene font-size in Showcase.jsx).
  dx / dy = how far (px at 1920 wide) a card drifts toward the centre while it fades.
*/
const Panel = styled.div`
  position: absolute;
  left: var(--l); top: var(--t);
  @media (max-width: 700px) { left: var(--ml); top: var(--mt); padding: 0.8em 0.9em 0.9em; }
  z-index: ${(p) => p.z || 1};
  width: ${(p) => p.w}em;
  padding: 1em 1.1em 1.1em;
  border-radius: 1em;
  background: ${colors.card};
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(142, 33, 85, 0.18);
  backdrop-filter: blur(14px);
  animation: floatT ${(p) => 4 + ((p.w * 7) % 4)}s ease-in-out infinite alternate;
  color: ${colors.ink};
  font-size: 1em;
  line-height: 1.35;
  h4 { margin: 0 0 0.7em; font-size: 1em; font-weight: 600; }
  .white { background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 0.7em; padding: 0.6em 0.8em; }
  .small { font-size: 0.78em; }
  .muted { color: ${colors.muted}; }
`;

const Hex = styled.span`
  display: grid; place-items: center; width: 4.2em; height: 4.8em; margin-left: -0.5em;
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
  background: ${(p) => p.bg}; color: ${(p) => p.fg || "#fff"}; font-size: 0.75em; font-weight: 700;
  &:first-of-type { margin-left: 0; }
`;

const Row = styled.div`display: flex; align-items: center; gap: 0.6em;`;

const Box = styled.span`
  display: inline-grid; place-items: center; flex: none; width: 1.1em; height: 1.1em; border-radius: 0.25em;
  border: 1.5px solid #b8bccb; background: ${(p) => (p.on ? colors.cyan : "transparent")}; border-color: ${(p) => (p.on ? colors.cyan : "#7b6070")};
  color: #1a0912; font-size: 0.8em; line-height: 1;
`;

const FileIcon = styled.span`
  display: grid; place-items: center; flex: none; width: 1.6em; height: 1.6em; border-radius: 0.35em;
  background: ${(p) => p.bg}; color: #fff; font-size: 0.7em; font-weight: 700;
`;

const Avatar = styled.span`
  display: grid; place-items: center; flex: none; width: 1.8em; height: 1.8em; border-radius: 50%;
  background: linear-gradient(135deg, #c0598a, ${colors.violet}); color: #fff; font-size: 0.8em; font-weight: 700;
`;

const Bars = styled.div`
  display: flex; align-items: flex-end; gap: 0.5em; height: 5em;
  span { flex: 1; background: linear-gradient(180deg, #E8A0C0, #b24a80); border-radius: 0.2em 0.2em 0 0; }
`;

const Pie = styled.span`
  display: block; width: 4.6em; height: 4.6em; border-radius: 50%;
  background: conic-gradient(#b24a80 0 34%, #E8A0C0 34% 100%);
`;

const Skeleton = styled.span`display: block; height: 0.5em; border-radius: 1em; background: rgba(255, 255, 255, 0.1); margin-top: 0.6em; width: ${(p) => p.w || "70%"};`;

// left/top = desktop position, ml/mt = phone position (phones show only the cards without "hide").
// Desktop: cards stay in the left and right columns so none cover the character or each other.
export const CARD_SPECS = [
  { key: "integrations", left: "4%", top: "12%", ml: "3%", mt: "12%", dx: 80, dy: 90 },
  { key: "docs", left: "23%", top: "12%", ml: "51%", mt: "12%", dx: 40, dy: 70 },
  { key: "dash", left: "70%", top: "12%", ml: "3%", mt: "37%", dx: -90, dy: 90, z: 2 },
  { key: "files", left: "17%", top: "40%", dx: 60, dy: -20, hide: true },
  { key: "conv", left: "3%", top: "62%", dx: 90, dy: -70, z: 2, hide: true },
  { key: "data", left: "69%", top: "41%", dx: -70, dy: -10, hide: true },
  { key: "updates", left: "82%", top: "72%", ml: "53%", mt: "37%", dx: -90, dy: -60, z: 2 },
];

export default function SceneCards() {
  const spec = (k) => CARD_SPECS.find((c) => c.key === k);
  const common = (k, w) => {
    const s = spec(k);
    return { className: s.hide ? "card nomobile" : "card", "data-dx": s.dx, "data-dy": s.dy, style: { "--l": s.left, "--t": s.top, "--ml": s.ml, "--mt": s.mt }, z: s.z, w };
  };

  return (
    <div aria-hidden="true">
      <Panel {...common("integrations", 17)}>
        <h4>Tech stack</h4>
        <Row style={{ margin: "1.2em 0 2.2em" }}>
          <Hex bg="#222a35">React</Hex>
          <Hex bg="#512bd4">.NET</Hex>
          <Hex bg="#00758f">MySQL</Hex>
          <Hex bg="#33182a" fg="#bba7b2">+7</Hex>
        </Row>
      </Panel>

      <Panel {...common("docs", 16)}>
        <h4>What I work on</h4>
        <div className="white">
          <strong className="small">At E2o Technologies</strong>
          <Row className="small" style={{ marginTop: "0.5em" }}><Box on>✓</Box>Ahllo, live</Row>
          <Row className="small" style={{ marginTop: "0.4em" }}><Box>{""}</Box>Ahllo mobile app, learning React Native</Row>
          <strong className="small" style={{ display: "block", marginTop: "0.7em" }}>At Byposs</strong>
          <Row className="small" style={{ marginTop: "0.4em" }}><Box on>✓</Box>HRMS software</Row>
        </div>
      </Panel>

      <Panel {...common("dash", 17)}>
        <h4>Dashboard</h4>
        <Row style={{ alignItems: "stretch", gap: "0.8em" }}>
          <div className="white" style={{ flex: 1 }}>
            <strong style={{ fontSize: "1.5em" }}>2</strong>
            <div className="small muted">live products</div>
            <Bars style={{ marginTop: "0.6em" }}>
              {[40, 20, 80, 30, 15].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
            </Bars>
          </div>
          <div className="white" style={{ display: "grid", placeItems: "center" }}><Pie /></div>
        </Row>
      </Panel>

      <Panel {...common("files", 16)}>
        <h4>Recent files</h4>
        {[["JS", "#e0a800", "EmployeePage.jsx"], ["JS", "#e0a800", "ShiftAssignment.jsx"], ["C#", "#68217a", "BulkAttendanceRepository.cs"]].map(([t, bg, n]) => (
          <div className="white" key={n} style={{ marginBottom: "0.5em" }}>
            <Row><FileIcon bg={bg}>{t}</FileIcon><span className="small" style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n}</span></Row>
          </div>
        ))}
      </Panel>

      <Panel {...common("conv", 13)}>
        <h4>About me</h4>
        <div className="white small">
          <div style={{ background: "rgba(142, 33, 85, 0.3)", borderRadius: "0.5em", padding: "0.5em 0.6em" }}>Why did you move from Physics to code?</div>
          <p className="muted" style={{ margin: "0.7em 0 0" }}>Physics taught me to break a system down. Code lets me build one.</p>
        </div>
      </Panel>

      <Panel {...common("data", 18)}>
        <h4>Experience</h4>
        <div className="white">
          <strong style={{ color: colors.cyan }}>E2o Technologies</strong>
          <Row className="small" style={{ justifyContent: "space-between", marginTop: "0.6em" }}><span>Full Stack Developer</span><Avatar>K</Avatar></Row>
          <Row className="small" style={{ justifyContent: "space-between", marginTop: "0.3em" }}><span>Ahllo, live</span><Avatar>K</Avatar></Row>
          <Skeleton w="80%" /><Skeleton w="55%" />
        </div>
      </Panel>

      <Panel {...common("updates", 14)}>
        <h4>Updates</h4>
        <div className="white small">
          <Row><Avatar>K</Avatar><strong>Kiruthika</strong></Row>
          <p style={{ margin: "0.6em 0 0" }}>Hi <span style={{ color: colors.violet }}>@everyone</span>, I'm learning React Native to build the Ahllo mobile app.</p>
        </div>
      </Panel>
    </div>
  );
}