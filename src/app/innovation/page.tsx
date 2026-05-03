"use client";

import { useI } from "@/lib/providers";

interface Step { year: string; en: string; zh: string; whyEn?: string; whyZh?: string; }
interface Chain { titleEn: string; titleZh: string; steps: Step[]; }

const CHAINS: Chain[] = [
  {
    titleEn: "From wheel to autonomous vehicle",
    titleZh: "从轮子到自动驾驶",
    steps: [
      { year: "−3500", en: "Potter's wheel", zh: "陶轮", whyEn: "First continuous rotation tool.", whyZh: "第一种持续旋转的工具。" },
      { year: "−3200", en: "Wheeled cart", zh: "轮式车", whyEn: "Wheel + axle = transport.", whyZh: "轮 + 轴 = 运输。" },
      { year: "1817", en: "Bicycle", zh: "自行车", whyEn: "Wheel + frame + balance.", whyZh: "轮 + 车架 + 平衡。" },
      { year: "1886", en: "Automobile", zh: "汽车", whyEn: "Bicycle + internal combustion.", whyZh: "自行车 + 内燃机。" },
      { year: "1958", en: "Cruise control", zh: "定速巡航", whyEn: "First automated control loop.", whyZh: "第一个自动化控制回路。" },
      { year: "2010s", en: "Self-driving prototypes", zh: "自动驾驶原型", whyEn: "Sensors + ML + GPU.", whyZh: "传感器 + 机器学习 + GPU。" },
      { year: "Now", en: "Robotaxis at scale", zh: "规模化无人出租", whyEn: "All previous steps required.", whyZh: "前面每一步都不可省。" },
    ],
  },
  {
    titleEn: "From clay tablet to ChatGPT",
    titleZh: "从泥板到 ChatGPT",
    steps: [
      { year: "−3200", en: "Cuneiform on clay", zh: "楔形文字", whyEn: "Persistent symbolic record.", whyZh: "可保存的符号记录。" },
      { year: "1440", en: "Movable type", zh: "活字印刷", whyEn: "Mass replication of text.", whyZh: "文字的大规模复制。" },
      { year: "1837", en: "Telegraph", zh: "电报", whyEn: "Text at the speed of electricity.", whyZh: "以电的速度传输文字。" },
      { year: "1969", en: "ARPANET", zh: "阿帕网", whyEn: "Text routed across machines.", whyZh: "文字在机器之间路由。" },
      { year: "1991", en: "World Wide Web", zh: "万维网", whyEn: "Text as a graph.", whyZh: "文字成为一张图。" },
      { year: "2017", en: "The Transformer", zh: "Transformer", whyEn: "Text as attention over context.", whyZh: "文字 = 在上下文上的注意力。" },
      { year: "2022", en: "ChatGPT", zh: "ChatGPT", whyEn: "Text generates text generates text.", whyZh: "文字生成文字，再生成文字。" },
    ],
  },
  {
    titleEn: "From Greek atom to LLM",
    titleZh: "从原子论到大模型",
    steps: [
      { year: "−400", en: "Atomism (Democritus)", zh: "原子论（德谟克利特）", whyEn: "Reality as discrete units.", whyZh: "现实由离散单元组成。" },
      { year: "1854", en: "Boolean logic", zh: "布尔逻辑", whyEn: "Reasoning as discrete operations.", whyZh: "推理是离散运算。" },
      { year: "1936", en: "Turing machine", zh: "图灵机", whyEn: "Computation as discrete state.", whyZh: "计算是离散状态。" },
      { year: "1958", en: "Perceptron", zh: "感知机", whyEn: "Learning from examples.", whyZh: "从样例中学习。" },
      { year: "2012", en: "AlexNet", zh: "AlexNet", whyEn: "Deep learning + GPU + data.", whyZh: "深度学习 + GPU + 数据。" },
      { year: "2022", en: "Frontier LLMs", zh: "前沿大模型", whyEn: "Universal-ish function approximator.", whyZh: "近似的通用函数近似器。" },
    ],
  },
  {
    titleEn: "From barter to programmable money",
    titleZh: "从以物易物到可编程货币",
    steps: [
      { year: "−10000", en: "Barter", zh: "以物易物", whyEn: "Direct exchange, double coincidence required.", whyZh: "直接交换，需要双重需求巧合。" },
      { year: "−600", en: "Coinage", zh: "铸币", whyEn: "Standardized unit, durable, divisible.", whyZh: "标准化、耐久、可分割。" },
      { year: "1300s", en: "Banks of Italy", zh: "意大利银行", whyEn: "Credit, ledgers, double-entry.", whyZh: "信用、账簿、复式记账。" },
      { year: "1971", en: "Fiat unmoored", zh: "法币脱锚", whyEn: "Money is consensus, not gold.", whyZh: "货币是共识，不是黄金。" },
      { year: "2009", en: "Bitcoin", zh: "比特币", whyEn: "Trustless ledger.", whyZh: "无需信任的账簿。" },
      { year: "2015+", en: "Smart contracts", zh: "智能合约", whyEn: "Money runs code.", whyZh: "货币能跑代码。" },
    ],
  },
  {
    titleEn: "From mortar and pestle to mRNA vaccines",
    titleZh: "从研钵到 mRNA 疫苗",
    steps: [
      { year: "−1500", en: "Herbalism", zh: "草药", whyEn: "Empirical compounds.", whyZh: "经验性化合物。" },
      { year: "1796", en: "Smallpox vaccine", zh: "天花疫苗", whyEn: "Trained immunity.", whyZh: "训练免疫系统。" },
      { year: "1953", en: "DNA structure", zh: "DNA 结构", whyEn: "Biology has source code.", whyZh: "生物有源代码。" },
      { year: "1980s", en: "Recombinant DNA", zh: "重组 DNA", whyEn: "Source code is editable.", whyZh: "源代码可以编辑。" },
      { year: "1990s", en: "mRNA platform research", zh: "mRNA 平台研究", whyEn: "Software-like delivery.", whyZh: "类软件式的递送。" },
      { year: "2020", en: "COVID mRNA vaccines", zh: "COVID mRNA 疫苗", whyEn: "12 months from sequence to shot.", whyZh: "从测序到接种 12 个月。" },
    ],
  },
  {
    titleEn: "From cave painting to TikTok",
    titleZh: "从洞穴壁画到 TikTok",
    steps: [
      { year: "−40000", en: "Cave painting", zh: "洞穴壁画", whyEn: "Static, place-bound image.", whyZh: "静态、固定地点的图像。" },
      { year: "1500", en: "Oil painting", zh: "油画", whyEn: "Portable static image.", whyZh: "可携带的静态图像。" },
      { year: "1839", en: "Photography", zh: "摄影", whyEn: "Captured in seconds, infinitely reproducible.", whyZh: "几秒拍下，可无限复制。" },
      { year: "1895", en: "Motion picture", zh: "电影", whyEn: "Image plus time.", whyZh: "图像 + 时间。" },
      { year: "1990s", en: "Camcorder", zh: "便携摄像机", whyEn: "Anyone can record.", whyZh: "任何人都能录。" },
      { year: "2010", en: "Smartphone video", zh: "手机视频", whyEn: "Camera is in every pocket.", whyZh: "每个人口袋里都有摄像机。" },
      { year: "2018", en: "Algorithmic short video", zh: "算法短视频", whyEn: "The feed picks for you.", whyZh: "信息流替你做选择。" },
    ],
  },
  {
    titleEn: "From compass to GPS",
    titleZh: "从指南针到 GPS",
    steps: [
      { year: "200", en: "Magnetic compass", zh: "磁罗盘", whyEn: "Direction without sky.", whyZh: "无需观天就能指方向。" },
      { year: "1730", en: "Sextant", zh: "六分仪", whyEn: "Latitude from sun and stars.", whyZh: "从日月星辰测纬度。" },
      { year: "1761", en: "Marine chronometer", zh: "航海天文钟", whyEn: "Longitude finally solvable.", whyZh: "经度问题终于可解。" },
      { year: "1915", en: "Radio direction finding", zh: "无线电测向", whyEn: "Position from signals.", whyZh: "从信号定位。" },
      { year: "1978", en: "First GPS satellite", zh: "首颗 GPS 卫星", whyEn: "Position from synchronized atomic clocks in orbit.", whyZh: "从轨道上的同步原子钟定位。" },
      { year: "Now", en: "Sub-meter civilian GPS", zh: "亚米级民用 GPS", whyEn: "Every phone knows where it is.", whyZh: "每台手机都知道自己在哪。" },
    ],
  },
];

export default function InnovationPage() {
  const { tr, lang } = useI();
  return (
    <main className="container-i py-12 md:py-16">
      <header className="mb-16 max-w-3xl animate-slow-in">
        <div className="eyebrow mb-3">{tr("innovEyebrow")}</div>
        <h1 className="display-1 mb-5">{tr("innovTitle")}</h1>
        <p className="lede max-w-2xl">{tr("innovSubtitle")}</p>
      </header>

      <div className="space-y-24">
        {CHAINS.map((chain, idx) => (
          <ChainView key={idx} chain={chain} lang={lang} idx={idx} />
        ))}
      </div>
    </main>
  );
}

function ChainView({ chain, lang, idx }: { chain: Chain; lang: "en" | "zh"; idx: number }) {
  const title = lang === "zh" ? chain.titleZh : chain.titleEn;
  return (
    <section>
      <div className="mb-8 flex items-baseline gap-4">
        <span className="font-mono text-xs tracking-[0.2em] text-cyan">
          {String(idx + 1).padStart(2, "0")}
        </span>
        <h2 className="display-2">{title}</h2>
      </div>

      {/* Horizontal timeline */}
      <div className="relative overflow-x-auto pb-2">
        <div className="flex min-w-max items-stretch gap-px">
          {chain.steps.map((s, i) => (
            <div key={i} className="flex">
              <article className="w-[230px] bg-graphite/40 p-5 transition-colors hover:bg-graphite/70">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">{s.year}</div>
                <h3 className="display-3 mt-2 mb-3">
                  {lang === "zh" ? s.zh : s.en}
                </h3>
                {(s.whyEn || s.whyZh) && (
                  <p className="text-sm italic text-bone">
                    {lang === "zh" ? s.whyZh : s.whyEn}
                  </p>
                )}
              </article>
              {i < chain.steps.length - 1 && (
                <div className="flex w-6 items-center justify-center text-cyan/40">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
