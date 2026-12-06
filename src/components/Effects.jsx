import { useEffect, useRef } from "react";

/* Animated starfield (twinkle + shooting stars + pointer parallax), cursor glow, card spotlight. */
export default function Effects() {
  const canvas = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    const c = canvas.current, ctx = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf, stars = [], shots = [], px = 0, py = 0, tx = 0, ty = 0;
    const resize = () => {
      const d = Math.min(1.5, window.devicePixelRatio || 1);
      w = c.width = innerWidth * d; h = c.height = innerHeight * d; c.style.width = "100%"; c.style.height = "100%";
      stars = Array.from({ length: Math.round((innerWidth * innerHeight) / (innerWidth < 700 ? 14000 : 7000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: (Math.random() * 1.3 + 0.3) * d,
        z: Math.random() * 0.9 + 0.1, t: Math.random() * 6.28, s: Math.random() * 0.02 + 0.005,
      }));
    };
    const draw = () => {
      px += (tx - px) * 0.05; py += (ty - py) * 0.05;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.t += s.s;
        ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(s.t));
        ctx.fillStyle = s.z > 0.7 ? "#f0c4d8" : "#fff";
        ctx.beginPath(); ctx.arc((s.x + px * s.z * 30 + w) % w, (s.y + py * s.z * 30 + h) % h, s.r * s.z + 0.3, 0, 6.28); ctx.fill();
      }
      if (Math.random() < 0.006 && shots.length < 2) shots.push({ x: Math.random() * w, y: Math.random() * h * 0.5, l: 0, v: 14 + Math.random() * 8 });
      shots = shots.filter((s) => s.l < 60);
      for (const s of shots) {
        s.l++; s.x += s.v; s.y += s.v * 0.5;
        const g = ctx.createLinearGradient(s.x, s.y, s.x - 120, s.y - 60);
        g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - 120, s.y - 60); ctx.stroke();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    const move = (e) => {
      tx = (e.clientX / innerWidth - 0.5) * -2; ty = (e.clientY / innerHeight - 0.5) * -2;
      if (glow.current) glow.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      const a = e.target.closest?.("article");
      if (a) { const r = a.getBoundingClientRect(); a.style.setProperty("--mx", e.clientX - r.left + "px"); a.style.setProperty("--my", e.clientY - r.top + "px"); }
    };
    resize(); draw();
    addEventListener("resize", resize); addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move); };
  }, []);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 20% 0%, #4a1230 0%, #170a12 55%)" }} />
      <div ref={glow} aria-hidden="true" style={{ position: "fixed", top: 0, left: 0, width: 400, height: 400, zIndex: 0, pointerEvents: "none", borderRadius: "50%", background: "radial-gradient(circle, rgba(142, 33, 85,.16), transparent 65%)", transition: "transform .15s ease-out", willChange: "transform" }} />
    </>
  );
}