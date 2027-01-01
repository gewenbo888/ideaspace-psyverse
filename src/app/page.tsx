"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useI } from "@/lib/providers";

export default function Home() {
  const { tr, lang } = useI();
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

      {/* SOVEREIGN INFRASTRUCTURE FUNNEL */}
      <section id="psyverse-sovereign-funnel" className="border-t border-smoke/40 py-20 md:py-28">
        <div className="container-i">
          <div className="eyebrow mb-3">
            {lang === "zh" ? "现实主权基础设施 · 零中介抽成" : "SOVEREIGN INFRASTRUCTURE · 0% PLATFORM FEE"}
          </div>
          <h2 className="display-2 mb-4 max-w-3xl">
            {lang === "zh"
              ? "别再让 12% 平台抽成每月吞掉 $400+ 现金流"
              : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="prose-body mb-10 max-w-3xl">
            {lang === "zh"
              ? "散买各类 SaaS 与 AI API 每月烧掉 $2,632 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 130 款在线工具后，第 1 步是直接把 128 套自托管 Node/CLI 源码包（$59 对比单买 $2,632 立省 $2,573）与 18 万字《现实主权》数字 OS（¥99 / $29）打包交付，支持 5 链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。"
              : "Renting fragmented SaaS & AI APIs drains $2,632 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 130 live tools, step 1 is bundling all 128 self-hosted Node/CLI kits ($59 vs $2,632 — save $2,573) plus the 180k-word Reality Sovereignty Digital OS ($29) with 0%-fee 5-chain USDC/USDT, PayPal & WeChat/Alipay checkout."}
          </p>
          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <a
              href="https://psyverse.fun/pay?src=ideaspace-psyverse&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-ink2 md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-cyan">
                {lang === "zh" ? "旗舰著作 · ¥99 / ¥199 · $29 / $49" : "DIGITAL OS · $29 / $49 · ¥99 / ¥199"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-cyan">
                {lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，直连 0% 抽成主权收银台。"
                  : "94-page vector PDF + offline Web-Book + Obsidian vault covering sovereign systems and direct checkout."}
              </p>
            </a>
            <a
              href="https://psyverse.fun/pay?src=ideaspace-psyverse&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-ink2 md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-spark">
                {lang === "zh" ? "生产源码合辑 · $59 对比 $2,632（省 $2,573）" : "PRODUCTION BUNDLE · $59 VS $2,632 (SAVE $2,573)"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-spark">
                {lang === "zh" ? "Sovereign AI 128 件套源码包（130 工具）→" : "Sovereign AI All-128-Kit Bundle (130 Tools) →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "130 款在线 Base USDC x402 API & MCP 端点 + 128 套 MIT 自托管源码包，支持 5 链 USDC/USDT 秒验解锁。"
                  : "130 live Base USDC x402 APIs & MCP endpoints plus 128 MIT self-hosted kits with 5-chain USDC/USDT verification."}
              </p>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-bone">
            <a href="https://sovereign-ai.psyverse.fun/sample?src=ideaspace-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "免费试用包 ↗" : "Free Sample Kit ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=ideaspace-psyverse&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "$9 核心 5 件套体验包 ↗" : "$9 Top-5 Starter Pack ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=ideaspace-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "Sovereign AI Hub 工具总站 ↗" : "Sovereign AI Hub ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=ideaspace-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://bluefruit.psyverse.fun/?src=ideaspace-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "蓝果短剧 · 12 节点 GPU ↗" : "BlueFruit Studio ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=ideaspace-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "微信 · 支付宝 · USDC · PayPal ↗" : "WeChat · Alipay · USDC · PayPal ↗"}
            </a>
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
