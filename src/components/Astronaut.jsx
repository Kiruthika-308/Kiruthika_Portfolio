const LINE = "rgba(150, 170, 255, 0.6)";
const DARK = "#090c1e";

/*
  The character is drawn twice and the two copies are stacked:
    layer="line"  -> thin grey line art with white fill (hides lines behind it)
    layer="color" -> soft 3D-style colour version
  Showcase.jsx cross-fades them on scroll, like the monday.com hero.
*/
export default function Astronaut({ layer }) {
  const line = layer === "line";
  const stroke = line ? { stroke: LINE, strokeWidth: 1.8, strokeLinejoin: "round" } : {};
  // F = a filled shape. In line mode it is white, in colour mode it uses the gradient.
  const F = ({ as: T = "path", c, ...p }) => <T fill={line ? DARK : c} {...stroke} {...p} />;
  // Shine / shade shapes only exist in the colour layer
  const Shine = ({ as: T = "ellipse", ...p }) => (line ? null : <T fill="#fff" {...p} />);

  const ln = (c, w) => ({ fill: "none", stroke: line ? LINE : c, strokeWidth: line ? 1.8 : w, strokeLinecap: "round" });

  return (
    <svg className={layer} viewBox="0 0 400 560" role={line ? "img" : undefined} aria-label={line ? "Illustration of a developer in a space suit" : undefined} aria-hidden={line ? undefined : true}>
      <defs>
        <linearGradient id="ast-blue" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4aa6f6" /><stop offset="0.55" stopColor="#2f86e0" /><stop offset="1" stopColor="#1d64bd" /></linearGradient>
        <linearGradient id="ast-pink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9bd8" /><stop offset="1" stopColor="#e24fa8" /></linearGradient>
        <linearGradient id="ast-collar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b3c8f7" /><stop offset="1" stopColor="#7f9bdf" /></linearGradient>
        <linearGradient id="ast-inner" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e45aa8" /><stop offset="1" stopColor="#a02a70" /></linearGradient>
        <linearGradient id="ast-hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6862d6" /><stop offset="1" stopColor="#332e86" /></linearGradient>
        <linearGradient id="ast-badge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dfe6f4" /></linearGradient>
        <radialGradient id="ast-skin" cx="0.38" cy="0.32" r="0.85"><stop offset="0" stopColor="#f3b88b" /><stop offset="1" stopColor="#c8794a" /></radialGradient>
        <radialGradient id="ast-lens" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#ffd96e" /><stop offset="0.55" stopColor="#f39a2c" /><stop offset="1" stopColor="#c8601a" /></radialGradient>
      </defs>

      {/* body */}
      <F c="url(#ast-blue)" d="M118 560 L124 330 Q128 268 170 256 L230 256 Q272 268 276 330 L282 560 Z" />
      <F c="url(#ast-pink)" d="M118 546 L282 546 L282 560 L118 560 Z" />
      <F c="url(#ast-blue)" d="M104 290 Q62 312 56 376 L48 552 L128 552 L136 340 Z" />
      <F c="url(#ast-blue)" d="M296 290 Q338 312 344 376 L352 552 L272 552 L264 340 Z" />
      <F c="#ffffff" d="M54 468 L130 468 L129 488 L53 488 Z" />
      <F c="#ffffff" d="M52 500 L129 500 L128 520 L51 520 Z" />
      <F c="#ffffff" d="M270 468 L346 468 L347 488 L271 488 Z" />
      <F c="#ffffff" d="M271 500 L348 500 L349 520 L272 520 Z" />
      <F c="url(#ast-pink)" d="M100 300 Q122 268 170 258 L178 278 Q142 286 122 318 Z" />
      <F c="url(#ast-pink)" d="M300 300 Q278 268 230 258 L222 278 Q258 286 278 318 Z" />
      <F c="#ffffff" d="M120 280 Q142 266 168 261 L172 270 Q148 276 128 290 Z" />
      <F c="#ffffff" d="M280 280 Q258 266 232 261 L228 270 Q252 276 272 290 Z" />

      {/* chest */}
      <F as="circle" c="#ffffff" cx="168" cy="352" r="29" />
      <F as="circle" c="url(#ast-pink)" cx="168" cy="352" r="22" />
      <F as="rect" c="url(#ast-badge)" x="208" y="334" width="60" height="38" rx="6" />
      <F as="rect" c="url(#ast-pink)" x="214" y="316" width="34" height="7" rx="3.5" />
      <path d="M196 292 Q192 420 200 548" {...ln("#ffffff", 5)} />
      <path d="M226 292 Q232 340 228 392" {...ln("#ffffff", 5)} />

      {/* collar, neck, head */}
      <F as="ellipse" c="url(#ast-collar)" cx="200" cy="252" rx="72" ry="27" />
      <F as="ellipse" c="url(#ast-inner)" cx="200" cy="248" rx="54" ry="17" />
      <F c="url(#ast-skin)" d="M178 200 L178 246 Q200 262 222 246 L222 200 Z" />
      <F as="ellipse" c="url(#ast-skin)" cx="200" cy="160" rx="56" ry="66" />
      <F c="url(#ast-hair)" d="M140 176 Q124 76 200 72 Q276 76 260 176 Q262 130 238 112 Q200 128 164 112 Q140 130 140 176 Z" />

      {/* headphones + goggles */}
      <path d="M142 152 Q136 58 200 58 Q264 58 258 152" {...ln("#3b8de0", 9)} />
      <F as="rect" c="url(#ast-blue)" x="252" y="132" width="32" height="68" rx="16" />
      <F as="rect" c="url(#ast-blue)" x="116" y="132" width="32" height="68" rx="16" />
      <path d="M150 164 Q200 152 250 164" {...ln("#3b8de0", 9)} />
      <F as="circle" c="url(#ast-lens)" cx="172" cy="166" r="23" />
      <F as="circle" c="url(#ast-lens)" cx="228" cy="166" r="23" />
      <circle cx="172" cy="166" r="26" {...ln("#3b8de0", 8)} />
      <circle cx="228" cy="166" r="26" {...ln("#3b8de0", 8)} />
      <path d="M184 210 Q204 224 226 208" {...ln("#8a4524", 4)} />

      {/* 3D shine (colour layer only) */}
      <Shine opacity="0.35" cx="160" cy="98" rx="22" ry="8" transform="rotate(-18 160 98)" />
      <Shine opacity="0.3" cx="158" cy="160" rx="7" ry="11" transform="rotate(20 158 160)" />
      <Shine opacity="0.3" cx="214" cy="160" rx="7" ry="11" transform="rotate(20 214 160)" />
      <Shine opacity="0.28" cx="92" cy="350" rx="9" ry="34" transform="rotate(12 92 350)" />
      <Shine opacity="0.2" cx="330" cy="350" rx="8" ry="30" transform="rotate(-12 330 350)" />
      {!line && <path d="M264 340 L272 552 L352 552 L344 376 Q338 330 296 290 Z" fill="#0b2c66" opacity="0.14" />}
    </svg>
  );
}