"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useI } from "@/lib/providers";
import { CONCEPTS, VALID_EDGES, CATEGORY_COLOR, type Concept, type CategoryKey } from "@/data/concepts";

interface Node extends Concept {
  x: number;
  y: number;
  vx: number;
  vy: number;
  fixed?: boolean;
}

const CATEGORY_KEYS: { k: CategoryKey; tk: any }[] = [
  { k: "philosophy", tk: "catPhilosophy" },
  { k: "science", tk: "catScience" },
  { k: "mathematics", tk: "catMathematics" },
  { k: "technology", tk: "catTechnology" },
  { k: "art", tk: "catArt" },
  { k: "economics", tk: "catEconomics" },
  { k: "biology", tk: "catBiology" },
  { k: "computation", tk: "catComputation" },
  { k: "social", tk: "catSocial" },
  { k: "language", tk: "catLanguage" },
];

export default function GraphPage() {
  const { tr, lang } = useI();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState<CategoryKey | null>(null);
  const draggingRef = useRef<string | null>(null);
  const nodesRef = useRef<Node[]>([]);

  // Edges adjacency for fast lookup
  const adjacency = useMemo(() => {
    const m = new Map<string, { id: string; w: number }[]>();
    for (const c of CONCEPTS) m.set(c.id, []);
    for (const e of VALID_EDGES) {
      m.get(e.a)?.push({ id: e.b, w: e.w });
      m.get(e.b)?.push({ id: e.a, w: e.w });
    }
    return m;
  }, []);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    // initialize node positions if empty
    if (nodesRef.current.length === 0) {
      const r = c.getBoundingClientRect();
      const cx = r.width / 2;
      const cy = r.height / 2;
      const radius = Math.min(r.width, r.height) * 0.36;
      nodesRef.current = CONCEPTS.map((concept, i) => {
        const angle = (i / CONCEPTS.length) * Math.PI * 2;
        return {
          ...concept,
          x: cx + Math.cos(angle) * radius * (0.85 + Math.random() * 0.15),
          y: cy + Math.sin(angle) * radius * (0.85 + Math.random() * 0.15),
          vx: 0,
          vy: 0,
        };
      });
    }

    // physics
    const tick = () => {
      const r = c.getBoundingClientRect();
      const cx = r.width / 2;
      const cy = r.height / 2;
      const nodes = nodesRef.current;
      // repulsion
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d2 = dx * dx + dy * dy + 0.01;
          const d = Math.sqrt(d2);
          const f = 700 / d2;
          const fx = (dx / d) * f;
          const fy = (dy / d) * f;
          a.vx -= fx; a.vy -= fy;
          b.vx += fx; b.vy += fy;
        }
      }
      // springs
      for (const e of VALID_EDGES) {
        const a = nodes.find((n) => n.id === e.a);
        const b = nodes.find((n) => n.id === e.b);
        if (!a || !b) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.sqrt(dx * dx + dy * dy) + 0.01;
        const target = 110;
        const k = e.w === 1 ? 0.012 : 0.006;
        const f = (d - target) * k;
        const fx = (dx / d) * f;
        const fy = (dy / d) * f;
        a.vx += fx; a.vy += fy;
        b.vx -= fx; b.vy -= fy;
      }
      // center pull
      for (const n of nodes) {
        const dx = cx - n.x, dy = cy - n.y;
        n.vx += dx * 0.0005;
        n.vy += dy * 0.0005;
      }
      // damping + integrate
      for (const n of nodes) {
        if (draggingRef.current === n.id) continue;
        n.vx *= 0.85;
        n.vy *= 0.85;
        n.x += n.vx;
        n.y += n.vy;
        n.x = Math.max(20, Math.min(r.width - 20, n.x));
        n.y = Math.max(20, Math.min(r.height - 20, n.y));
      }

      // draw
      ctx.clearRect(0, 0, r.width, r.height);

      // edges
      for (const e of VALID_EDGES) {
        const a = nodes.find((n) => n.id === e.a);
        const b = nodes.find((n) => n.id === e.b);
        if (!a || !b) continue;
        const isSel = selected && (a.id === selected || b.id === selected);
        const dim = filter && a.cat !== filter && b.cat !== filter;
        const alpha = isSel ? 0.7 : dim ? 0.04 : e.w === 1 ? 0.18 : 0.08;
        ctx.strokeStyle = isSel ? "rgba(244, 114, 182, 0.7)" : `rgba(165, 180, 252, ${alpha})`;
        ctx.lineWidth = isSel ? 1.2 : e.w === 1 ? 0.8 : 0.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // nodes
      ctx.font = "11px ui-sans-serif, system-ui, sans-serif";
      for (const n of nodes) {
        const isSel = selected === n.id;
        const isNeighbor = selected && adjacency.get(selected)?.some((nb) => nb.id === n.id);
        const isDim = filter && n.cat !== filter && !isSel && !isNeighbor;
        const color = CATEGORY_COLOR[n.cat];
        const alpha = isDim ? 0.18 : 1;
        const radius = isSel ? 8 : isNeighbor ? 6 : 4;

        if (isSel) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius + 6, 0, Math.PI * 2);
          ctx.fillStyle = `${color}33`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? "#F472B6" : color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;

        // label only for selected, neighbors, or all when not too crowded
        if (isSel || isNeighbor || (!filter && !selected)) {
          ctx.fillStyle = isSel ? "#E5E7EE" : `rgba(229, 231, 238, ${isDim ? 0.2 : 0.65})`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          const label = lang === "zh" ? n.zh : n.en;
          ctx.fillText(label, n.x, n.y + radius + 4);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // pointer interaction
    const onDown = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      let hit: Node | null = null;
      let bestDist = 14;
      for (const n of nodesRef.current) {
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < bestDist) { bestDist = d; hit = n; }
      }
      if (hit) {
        setSelected(hit.id);
        draggingRef.current = hit.id;
        c.setPointerCapture(e.pointerId);
      } else {
        setSelected(null);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const n = nodesRef.current.find((nn) => nn.id === draggingRef.current);
      if (n) { n.x = x; n.y = y; n.vx = 0; n.vy = 0; }
    };
    const onUp = () => { draggingRef.current = null; };

    c.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      c.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [selected, filter, lang, adjacency]);

  const selectedConcept = selected ? CONCEPTS.find((c) => c.id === selected) : null;
  const selectedNeighbors = selected ? adjacency.get(selected) ?? [] : [];

  return (
    <main className="container-i py-12 md:py-16">
      <header className="mb-8 max-w-3xl animate-slow-in">
        <div className="eyebrow mb-3">{tr("graphEyebrow")}</div>
        <h1 className="display-1 mb-5">{tr("graphTitle")}</h1>
        <p className="lede max-w-2xl">{tr("graphSubtitle")}</p>
      </header>

      <div className="mb-4 flex flex-wrap gap-2">
        <button onClick={() => setFilter(null)} className={`pill ${filter === null ? "active" : ""}`}>
          {lang === "en" ? "All" : "全部"}
        </button>
        {CATEGORY_KEYS.map((c) => (
          <button
            key={c.k}
            onClick={() => setFilter(filter === c.k ? null : c.k)}
            className={`pill ${filter === c.k ? "active" : ""}`}
            style={filter === c.k ? { borderColor: CATEGORY_COLOR[c.k], color: CATEGORY_COLOR[c.k] } : {}}
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: CATEGORY_COLOR[c.k] }} />
            {tr(c.tk)}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="card !p-0 overflow-hidden">
          <canvas
            ref={canvasRef}
            className="block h-[600px] w-full cursor-grab touch-none active:cursor-grabbing"
            style={{ background: "#0B0F1F" }}
          />
        </div>

        <aside className="card flex flex-col gap-4">
          <div className="eyebrow">{tr("graphSelectedTitle")}</div>
          {selectedConcept ? (
            <>
              <div>
                <div
                  className="display-3"
                  style={{ color: CATEGORY_COLOR[selectedConcept.cat] }}
                >
                  {lang === "zh" ? selectedConcept.zh : selectedConcept.en}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone">
                  {tr(("cat" + selectedConcept.cat.charAt(0).toUpperCase() + selectedConcept.cat.slice(1)) as any)}
                </div>
              </div>
              <div className="hairline" />
              <div>
                <div className="eyebrow mb-2">
                  {tr("graphSelectedNeighbors")} · {selectedNeighbors.length}
                </div>
                <ul className="space-y-1.5">
                  {selectedNeighbors
                    .sort((a, b) => b.w - a.w)
                    .map((nb) => {
                      const c = CONCEPTS.find((cc) => cc.id === nb.id);
                      if (!c) return null;
                      return (
                        <li key={nb.id} className="flex items-center justify-between text-sm">
                          <button
                            onClick={() => setSelected(nb.id)}
                            className="flex items-center gap-2 text-paper transition-colors hover:text-cyan"
                          >
                            <span className="inline-block h-2 w-2 rounded-full" style={{ background: CATEGORY_COLOR[c.cat] }} />
                            {lang === "zh" ? c.zh : c.en}
                          </button>
                          <span className="font-mono text-[10px] text-bone">
                            {nb.w === 1 ? "●●" : "●○"}
                          </span>
                        </li>
                      );
                    })}
                </ul>
              </div>
            </>
          ) : (
            <p className="prose-body">{tr("graphSelectedNothing")}</p>
          )}
        </aside>
      </div>

      <p className="mt-4 max-w-2xl text-sm italic text-bone">{tr("graphHint")}</p>
    </main>
  );
}
