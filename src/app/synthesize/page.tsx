"use client";

import { useEffect, useMemo, useState } from "react";
import { useI } from "@/lib/providers";
import { CONCEPTS } from "@/data/concepts";

type CombKey = "analogy" | "apply" | "opposite" | "hybrid" | "constraint" | "bridge";

const COMBINATIONS_EN: Record<CombKey, (a: string, b: string) => string> = {
  analogy: (a, b) => `${a} as ${b}: what if the structure of ${a.toLowerCase()} were applied to a problem usually framed as ${b.toLowerCase()}? Treat ${a.toLowerCase()} as the metaphor and ${b.toLowerCase()} as the territory.`,
  apply: (a, b) => `${a} for ${b}: borrow ${a.toLowerCase()}'s working mechanism, deploy it inside ${b.toLowerCase()}'s domain. Where in ${b.toLowerCase()} is the friction that ${a.toLowerCase()} would dissolve?`,
  opposite: (a, b) => `Anti-${a} × ${b}: what would the inversion of ${a.toLowerCase()} do to ${b.toLowerCase()}? Strip the assumption ${a.toLowerCase()} carries and watch ${b.toLowerCase()} reorganize.`,
  hybrid: (a, b) => `${a}-${b}: a true chimera. Half the substrate of ${a.toLowerCase()}, half the operating logic of ${b.toLowerCase()}. The interesting question is what they share that lets the graft take.`,
  constraint: (a, b) => `${a} under ${b}: what does ${a.toLowerCase()} look like when it must obey the constraints of ${b.toLowerCase()}? The constraint usually reveals the essence.`,
  bridge: (a, b) => `Find the shortest path from ${a.toLowerCase()} to ${b.toLowerCase()} through one shared third concept. Ask: what minimal abstraction sits beneath both?`,
};

const COMBINATIONS_ZH: Record<CombKey, (a: string, b: string) => string> = {
  analogy: (a, b) => `把「${a}」当作「${b}」：若把${a}的结构搬来面对一个通常归在${b}名下的问题，会发生什么？让${a}作隐喻，${b}作领域。`,
  apply: (a, b) => `把「${a}」用进「${b}」：借走${a}内部那套有效的机制，把它放进${b}的场子里。${b}里哪一处的摩擦，正好能被${a}化掉？`,
  opposite: (a, b) => `「反${a}」× 「${b}」：把${a}里那个最显然的假设反过来，再放回${b}里，看${b}会重新排成什么样。`,
  hybrid: (a, b) => `「${a}-${b}」杂交体：底下一半是${a}的衬底，上面一半是${b}的运行逻辑。有意思的问题是——它们之间究竟共享什么，才让这次嫁接活下来。`,
  constraint: (a, b) => `把「${a}」放进「${b}」的约束里：当${a}必须服从${b}的限制，它会变成什么样？约束往往把本质逼出来。`,
  bridge: (a, b) => `从「${a}」到「${b}」找一条最短路径，通过共同的第三个概念过渡。问自己：什么最简的抽象，同时坐在它们俩底下？`,
};

const COMB_KEYS: { k: CombKey; tk: string }[] = [
  { k: "analogy", tk: "combAnalogyTitle" },
  { k: "apply", tk: "combApplyTitle" },
  { k: "opposite", tk: "combOppositeTitle" },
  { k: "hybrid", tk: "combHybridTitle" },
  { k: "constraint", tk: "combConstraintTitle" },
  { k: "bridge", tk: "combBridgeTitle" },
];

export default function SynthesizePage() {
  const { tr, lang } = useI();
  const [a, setA] = useState<string>("evolution");
  const [b, setB] = useState<string>("market");
  const [generated, setGenerated] = useState(false);

  // Restore from URL
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const aP = p.get("a"); const bP = p.get("b");
    if (aP && CONCEPTS.find((c) => c.id === aP)) setA(aP);
    if (bP && CONCEPTS.find((c) => c.id === bP)) setB(bP);
    if (aP && bP) setGenerated(true);
  }, []);
  // Sync to URL
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    p.set("a", a); p.set("b", b);
    window.history.replaceState({}, "", `${window.location.pathname}?${p.toString()}`);
  }, [a, b]);

  const aLabel = useMemo(() => {
    const c = CONCEPTS.find((c) => c.id === a);
    return c ? (lang === "zh" ? c.zh : c.en) : a;
  }, [a, lang]);
  const bLabel = useMemo(() => {
    const c = CONCEPTS.find((c) => c.id === b);
    return c ? (lang === "zh" ? c.zh : c.en) : b;
  }, [b, lang]);

  const fns = lang === "zh" ? COMBINATIONS_ZH : COMBINATIONS_EN;

  const random = () => {
    let na = CONCEPTS[Math.floor(Math.random() * CONCEPTS.length)].id;
    let nb = CONCEPTS[Math.floor(Math.random() * CONCEPTS.length)].id;
    while (nb === na) nb = CONCEPTS[Math.floor(Math.random() * CONCEPTS.length)].id;
    setA(na); setB(nb); setGenerated(true);
  };

  return (
    <main className="container-i py-12 md:py-16">
      <header className="mb-12 max-w-3xl animate-slow-in">
        <div className="eyebrow mb-3">{tr("synthEyebrow")}</div>
        <h1 className="display-1 mb-5">{tr("synthTitle")}</h1>
        <p className="lede max-w-2xl">{tr("synthSubtitle")}</p>
      </header>

      <div className="card mb-10">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto_1fr_auto]">
          <div>
            <label className="eyebrow mb-2 block">{tr("synthA")}</label>
            <select
              value={a}
              onChange={(e) => { setA(e.target.value); setGenerated(true); }}
              className="input-quiet"
            >
              {CONCEPTS.map((c) => (
                <option key={c.id} value={c.id} className="bg-ink text-paper">
                  {lang === "zh" ? c.zh : c.en}
                </option>
              ))}
            </select>
          </div>
          <div className="flex h-12 items-center font-mono text-2xl text-spark md:self-end">×</div>
          <div>
            <label className="eyebrow mb-2 block">{tr("synthB")}</label>
            <select
              value={b}
              onChange={(e) => { setB(e.target.value); setGenerated(true); }}
              className="input-quiet"
            >
              {CONCEPTS.map((c) => (
                <option key={c.id} value={c.id} className="bg-ink text-paper">
                  {lang === "zh" ? c.zh : c.en}
                </option>
              ))}
            </select>
          </div>
          <button onClick={random} className="btn-spark">
            {tr("synthRandom")}
          </button>
        </div>
      </div>

      {/* Six combinations */}
      <div className="grid gap-px bg-smoke/40 md:grid-cols-2 lg:grid-cols-3">
        {COMB_KEYS.map((c) => (
          <article key={c.k} className="bg-ink p-8">
            <div className="eyebrow mb-3 text-spark">{tr(c.tk as any)}</div>
            <p className="prose-body text-[1.0625rem] leading-[1.65] text-paper/85">
              {fns[c.k](aLabel, bLabel)}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
