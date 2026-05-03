"use client";

import { useEffect, useState } from "react";
import { useI } from "@/lib/providers";

type FwKey = "fwSubstitute" | "fwInvert" | "fwDecompose" | "fwAnalogize" | "fwRemove";
const FRAMEWORKS: { k: FwKey; descK: string }[] = [
  { k: "fwSubstitute", descK: "fwSubstituteDesc" },
  { k: "fwInvert", descK: "fwInvertDesc" },
  { k: "fwDecompose", descK: "fwDecomposeDesc" },
  { k: "fwAnalogize", descK: "fwAnalogizeDesc" },
  { k: "fwRemove", descK: "fwRemoveDesc" },
];

const PROMPTS_EN: Record<FwKey, (concept: string) => string[]> = {
  fwSubstitute: (c) => [
    `What if the people in ${c} were replaced with non-experts?`,
    `What if the location of ${c} moved to somewhere it has never been?`,
    `What if the medium of ${c} were sound — when usually it's text?`,
    `Take one component of ${c}. Trade it for the equivalent in a completely different industry.`,
  ],
  fwInvert: (c) => [
    `What is the opposite of ${c}? Build that and see what it does.`,
    `Identify the most "obviously true" assumption ${c} carries. Negate it. Continue.`,
    `If ${c} were free, what would change? If ${c} were illegal, what would change?`,
    `Imagine ${c} ran in reverse — outputs become inputs. What is the resulting object?`,
  ],
  fwDecompose: (c) => [
    `Name the five smallest pieces of ${c} you can identify.`,
    `Of those five, which would still be valuable on its own, sold separately?`,
    `Which two pieces, if recombined without the others, become a different ${c}?`,
    `Which piece is doing the most work? Which piece does almost nothing?`,
  ],
  fwAnalogize: (c) => [
    `What in nature has the same structure as ${c}?`,
    `What in mathematics has the same structure as ${c}?`,
    `What in a 19th-century craft has the same structure as ${c}?`,
    `What in cellular biology has the same structure as ${c}?`,
  ],
  fwRemove: (c) => [
    `What constraint on ${c} is no longer load-bearing? Drop it.`,
    `Which "feature" of ${c} is actually a debt left over from how ${c} began?`,
    `If ${c} were 10× cheaper, which use case stops being absurd?`,
    `If ${c} were 10× faster, which use case becomes possible that wasn't?`,
  ],
};

const PROMPTS_ZH: Record<FwKey, (concept: string) => string[]> = {
  fwSubstitute: (c) => [
    `如果把${c}里"做这件事的人"换成非专业人士，会变成什么？`,
    `如果${c}发生在它从未出现过的地方，会怎样？`,
    `如果${c}的载体是声音——而不是常见的文字——会变成什么？`,
    `挑${c}里的一个零件，把它换成一个完全不同行业里的对应物。`,
  ],
  fwInvert: (c) => [
    `${c}的反面是什么？把那个东西做出来，看它能干什么。`,
    `找出${c}背后那个"显然为真"的假设。把它反过来，继续往下推。`,
    `如果${c}免费了，什么会变？如果${c}违法了，什么会变？`,
    `想象${c}反着跑——输出变输入。结果会是个什么东西？`,
  ],
  fwDecompose: (c) => [
    `说出${c}你能识别出的五个最小零件。`,
    `这五个里，哪一个单独拿出来卖也仍然有价值？`,
    `哪两个零件不带其他零件、单独组合，会变成另一个版本的${c}？`,
    `哪一块在干最多活？哪一块几乎没在干活？`,
  ],
  fwAnalogize: (c) => [
    `自然界里，什么东西和${c}有同样的结构？`,
    `数学里，什么和${c}有同样的结构？`,
    `19 世纪的某门手艺里，什么和${c}有同样的结构？`,
    `细胞生物学里，什么和${c}有同样的结构？`,
  ],
  fwRemove: (c) => [
    `${c}身上现在哪个约束其实已经不再重要？把它拿掉。`,
    `${c}的哪个"功能"，其实只是它出生时遗留下来的债？`,
    `如果${c}便宜十倍，哪个使用场景就不再荒唐了？`,
    `如果${c}快十倍，哪些过去不可能的用法就成立了？`,
  ],
};

export default function ExpandPage() {
  const { tr, lang } = useI();
  const [concept, setConcept] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("c");
    if (c) setConcept(c);
  }, []);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (concept) p.set("c", concept); else p.delete("c");
    window.history.replaceState({}, "", `${window.location.pathname}?${p.toString()}`);
  }, [concept]);

  const prompts = lang === "zh" ? PROMPTS_ZH : PROMPTS_EN;

  return (
    <main className="container-i py-12 md:py-16">
      <header className="mb-12 max-w-3xl animate-slow-in">
        <div className="eyebrow mb-3">{tr("expandEyebrow")}</div>
        <h1 className="display-1 mb-5">{tr("expandTitle")}</h1>
        <p className="lede max-w-2xl">{tr("expandSubtitle")}</p>
      </header>

      <div className="card mb-10">
        <label className="eyebrow mb-2 block">
          {lang === "en" ? "Your concept" : "你的概念"}
        </label>
        <input
          type="text"
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          placeholder={tr("expandPlaceholder")}
          className="input-quiet text-xl md:text-2xl"
        />
      </div>

      {concept.trim().length > 0 ? (
        <div className="space-y-12">
          {FRAMEWORKS.map((f, idx) => (
            <section key={f.k}>
              <div className="mb-3 flex items-baseline gap-4">
                <span className="font-mono text-xs tracking-[0.2em] text-spark">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="display-2">{tr(f.k)}</h2>
              </div>
              <p className="lede mb-6 max-w-2xl text-bone">{tr(f.descK as any)}</p>
              <ol className="grid gap-3 md:grid-cols-2">
                {prompts[f.k](concept).map((p, i) => (
                  <li
                    key={i}
                    className="card !p-5 text-paper/85"
                    style={{ borderColor: "rgba(244, 114, 182, 0.2)" }}
                  >
                    <span className="mr-2 font-mono text-xs text-spark">{String(i + 1).padStart(2, "0")}.</span>
                    <span className="text-[1.0625rem] leading-[1.55]">{p}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      ) : (
        <div className="card !border-dashed py-16 text-center">
          <p className="prose-body italic">
            {lang === "en"
              ? "Type any noun or short phrase above. Five classical thinking moves will apply themselves to it."
              : "在上面输入任何名词或短语。五种经典思考动作会自动施加在它身上。"}
          </p>
        </div>
      )}
    </main>
  );
}
