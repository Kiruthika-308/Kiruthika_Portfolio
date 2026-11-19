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
  z-index: ${(p) => p.z || 1};
  width: ${(p) => p.w}em;
  padding: 1em 1.1em 1.1em;
  border-radius: 1em;
  background: ${colors.card};
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(124, 92, 255, 0.18);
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
  border: 1.5px solid #b8bccb; background: ${(p) => (p.on ? colors.cyan : "transparent")}; border-color: ${(p) => (p.on ? colors.cyan : "#5c648c")};
  color: #04050d; font-size: 0.8em; line-height: 1;
`;

const FileIcon = styled.span`
  display: grid; place-items: center; flex: none; width: 1.6em; height: 1.6em; border-radius: 0.35em;
  background: ${(p) => p.bg}; color: #fff; font-size: 0.7em; font-weight: 700;
`;

const Avatar = styled.span`
  display: grid; place-items: center; flex: none; width: 1.8em; height: 1.8em; border-radius: 50%;
  background: linear-gradient(135deg, #ff9bd8, ${colors.violet}); color: #fff; font-size: 0.8em; font-weight: 700;
`;

const Bars = styled.div`
  display: flex; align-items: flex-end; gap: 0.5em; height: 5em;
  span { flex: 1; background: linear-gradient(180deg, #22d3ee, #7c5cff); border-radius: 0.2em 0.2em 0 0; }
`;

const Pie = styled.span`
  display: block; width: 4.6em; height: 4.6em; border-radius: 50%;
  background: conic-gradient(#f26bc0 0 34%, #fdab3d 34% 100%);
`;

const Skeleton = styled.span`display: block; height: 0.5em; border-radius: 1em; background: rgba(255, 255, 255, 0.1); margin-top: 0.6em; width: ${(p) => p.w || "70%"};`;

export const CARD_SPECS = [
  { key: "integrations", left: "9%", top: "5%", dx: 80, dy: 90 },
  { key: "docs", left: "58%", top: "10%", dx: -30, dy: 70 },
  { key: "dash", left: "66%", top: "3%", dx: -90, dy: 90, z: 2 },
  { key: "files", left: "19%", top: "41%", dx: 60, dy: -20 },
  { key: "conv", left: "4%", top: "60%", dx: 90, dy: -70, z: 2 },
  { key: "data", left: "63%", top: "43%", dx: -70, dy: -10 },
  { key: "updates", left: "77%", top: "55%", dx: -90, dy: -60, z: 2 },
];

export default function SceneCards() {
  const spec = (k) => CARD_SPECS.find((c) => c.key === k);
  const common = (k, w) => ({ className: "card", "data-dx": spec(k).dx, "data-dy": spec(k).dy, style: { left: spec(k).left, top: spec(k).top }, z: spec(k).z, w });

  return (
    <div aria-hidden="true">
      <Panel {...common("integrations", 17)}>
        <h4>Tech stack</h4>
        <Row style={{ margin: "1.2em 0 2.2em" }}>
          <Hex bg="#222a35">React</Hex>
          <Hex bg="#512bd4">.NET</Hex>
          <Hex bg="#00758f">MySQL</Hex>
          <Hex bg="#1d2347" fg="#9aa3c7">+6</Hex>
        </Row>
      </Panel>

      <Panel {...common("docs", 16)}>
        <h4>Live at E2o</h4>
        <div className="white">
          <strong className="small">Shipped</strong>
          <Row className="small" style={{ marginTop: "0.5em" }}><Box on>✓</Box>Ship the React Native app</Row>
          <Row className="small" style={{ marginTop: "0.4em" }}><Box on>✓</Box>Build the HRMS</Row>
          <Row className="small" style={{ marginTop: "0.4em" }}><Box on>✓</Box>Deliver features on Ahllo</Row>
        </div>
      </Panel>

      <Panel {...common("dash", 17)}>
        <h4>Dashboard</h4>
        <Row style={{ alignItems: "stretch", gap: "0.8em" }}>
          <div className="white" style={{ flex: 1 }}>
            <strong style={{ fontSize: "1.5em" }}>3</strong>
            <div className="small muted">live products</div>
            <Bars style={{ marginTop: "0.6em" }}>
              {[40, 20, 80, 30, 15].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
            </Bars>
          </div>
          <div className="white" style={{ display: "grid", placeItems: "center" }}><Pie /></div>
        </Row>
      </Panel>

      <Panel {...common("files", 14)}>
        <h4>Files</h4>
        {[["C#", "#68217a", "SmartRecruit.sln"], ["SQL", "#00758f", "assessment_schema.sql"], ["JS", "#e0a800", "ahllo.jsx"], ["RN", "#087ea4", "App.native.jsx"]].map(([t, bg, n]) => (
          <div className="white" key={n} style={{ marginBottom: "0.5em" }}>
            <Row><FileIcon bg={bg}>{t}</FileIcon><span className="small">{n}</span></Row>
          </div>
        ))}
      </Panel>

      <Panel {...common("conv", 13)}>
        <h4>Conversations</h4>
        <div className="white small">
          <div style={{ background: "rgba(124, 92, 255, 0.3)", borderRadius: "0.5em", padding: "0.5em 0.6em" }}>Create a recruitment app with role-based access</div>
          <p className="muted" style={{ margin: "0.7em 0 0" }}>Here's how I'd structure it: ASP.NET API, MySQL tables, React front end.</p>
        </div>
      </Panel>

      <Panel {...common("data", 18)}>
        <h4>Experience</h4>
        <div className="white">
          <strong style={{ color: colors.cyan }}>E2o Technologies</strong>
          <Row className="small" style={{ justifyContent: "space-between", marginTop: "0.6em" }}><span>Software Developer</span><Avatar>K</Avatar></Row>
          <Row className="small" style={{ justifyContent: "space-between", marginTop: "0.3em" }}><span>Ahllo, HRMS, mobile app</span><Avatar>K</Avatar></Row>
          <Skeleton w="80%" /><Skeleton w="55%" />
        </div>
      </Panel>

      <Panel {...common("updates", 14)}>
        <h4>Updates</h4>
        <div className="white small">
          <Row><Avatar>K</Avatar><strong>Kiruthika</strong></Row>
          <p style={{ margin: "0.6em 0 0" }}>Hi <span style={{ color: colors.violet }}>@everyone</span>, the React Native app is live. Here's the build.</p>
        </div>
      </Panel>
    </div>
  );
}