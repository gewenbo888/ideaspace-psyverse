"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useI } from "@/lib/providers";

export default function Home() {
  const { tr } = useI();
  const heroCanvas = useRef<HTMLCanvasElement>(null);

  // Decorative animated network behind hero
  useEffect(() => {
    const c = heroCanvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    const N = 32;
    type P = { x: number; y: number; vx: number; vy: number };
    let pts: P[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      pts = Array.from({ length: N }, () => ({
        x: Math.random() * r.width,
        y: Math.random() * r.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const r = c.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      // edges
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 160) {
            const a = (1 - d / 160) * 0.18;
            ctx.strokeStyle = `rgba(34, 211, 238, ${a})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      // nodes
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > r.width) p.vx *= -1;
        if (p.y < 0 || p.y > r.height) p.vy *= -1;
        ctx.fillStyle = "rgba(34, 211, 238, 0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <canvas ref={heroCanvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(11,15,31,0) 0%, rgba(11,15,31,0.7) 70%, rgba(11,15,31,1) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="container-i relative py-24 md:py-40">
          <div className="max-w-4xl animate-slow-in">
            <div className="eyebrow mb-5">{tr("heroEyebrow")}</div>
            <h1 className="display-1 mb-8">{tr("heroTitle")}</h1>
            <p className="lede max-w-3xl">{tr("heroSubtitle")}</p>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/graph" className="btn-primary">
                {tr("heroCta")} →
              </Link>
              <a href="#thesis" className="btn-ghost">
                {tr("heroSecondary")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* THESIS */}
      <section id="thesis" className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-i">
          <div className="eyebrow mb-3">{tr("thesisEyebrow")}</div>
          <h2 className="display-2 mb-16 max-w-3xl">{tr("thesisTitle")}</h2>
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-3">
            <Thesis n="01" titleK="thesis1Title" bodyK="thesis1Body" />
            <Thesis n="02" titleK="thesis2Title" bodyK="thesis2Body" />
            <Thesis n="03" titleK="thesis3Title" bodyK="thesis3Body" />
          </div>
        </div>
      </section>

      {/* MODULE INDEX */}
      <section className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-i">
          <div className="eyebrow mb-3">{tr("modIndexEyebrow")}</div>
          <h2 className="display-2 mb-12 max-w-3xl">{tr("modIndexTitle")}</h2>

          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <Mod href="/graph" n="I" titleK="graphCardTitle" descK="graphCardDesc" />
            <Mod href="/synthesize" n="II" titleK="synthCardTitle" descK="synthCardDesc" accent="spark" />
            <Mod href="/innovation" n="III" titleK="innovCardTitle" descK="innovCardDesc" />
            <Mod href="/expand" n="IV" titleK="expandCardTitle" descK="expandCardDesc" accent="electric" />
          </div>
        </div>
      </section>
    </main>
  );
}

function Thesis({
  n,
  titleK,
  bodyK,
}: {
  n: string;
  titleK: "thesis1Title" | "thesis2Title" | "thesis3Title";
  bodyK: "thesis1Body" | "thesis2Body" | "thesis3Body";
}) {
  const { tr } = useI();
  return (
    <div>
      <div className="font-mono text-sm tracking-[0.2em] text-cyan">{n}</div>
      <h3 className="display-3 mt-4 mb-5">{tr(titleK)}</h3>
      <p className="prose-body">{tr(bodyK)}</p>
    </div>
  );
}

function Mod({
  href,
  n,
  titleK,
  descK,
  accent,
}: {
  href: string;
  n: string;
  titleK: any;
  descK: any;
  accent?: "cyan" | "spark" | "electric";
}) {
  const { tr } = useI();
  const color = accent === "spark" ? "text-spark" : accent === "electric" ? "text-electric" : "text-cyan";
  return (
    <Link href={href} className="group bg-ink p-10 transition-colors hover:bg-ink2 md:p-12">
      <div className="flex items-baseline justify-between">
        <span className={`font-mono text-xs tracking-[0.2em] ${color}`}>{n}</span>
        <span className="font-mono text-xs tracking-[0.18em] text-bone transition-colors group-hover:text-paper">→</span>
      </div>
      <h3 className={`display-2 mt-4 transition-colors group-hover:${color}`}>{tr(titleK)}</h3>
      <p className="prose-body mt-4 max-w-md">{tr(descK)}</p>
    </Link>
  );
}
