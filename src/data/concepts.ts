// 80 canonical concepts across 10 categories. Bilingual labels.
// Edges encode the strongest known structural / influence / extension relationships.

export type CategoryKey =
  | "philosophy"
  | "science"
  | "mathematics"
  | "technology"
  | "art"
  | "economics"
  | "biology"
  | "computation"
  | "social"
  | "language";

export interface Concept {
  id: string;
  en: string;
  zh: string;
  cat: CategoryKey;
  // optional short blurb (rendered when selected)
  blurbEn?: string;
  blurbZh?: string;
}

export const CATEGORY_COLOR: Record<CategoryKey, string> = {
  philosophy: "#A78BFA", // electric (purple)
  science: "#22D3EE",     // cyan
  mathematics: "#60A5FA", // blue
  technology: "#34D399",  // emerald
  art: "#F472B6",         // spark pink
  economics: "#FBBF24",   // amber
  biology: "#FB923C",     // orange
  computation: "#10B981", // green
  social: "#F87171",      // rose
  language: "#E879F9",    // fuchsia
};

export const CONCEPTS: Concept[] = [
  // PHILOSOPHY
  { id: "logic", en: "Logic", zh: "逻辑", cat: "philosophy" },
  { id: "ethics", en: "Ethics", zh: "伦理学", cat: "philosophy" },
  { id: "metaphysics", en: "Metaphysics", zh: "形而上学", cat: "philosophy" },
  { id: "phenomenology", en: "Phenomenology", zh: "现象学", cat: "philosophy" },
  { id: "stoicism", en: "Stoicism", zh: "斯多葛主义", cat: "philosophy" },
  { id: "existentialism", en: "Existentialism", zh: "存在主义", cat: "philosophy" },
  { id: "dialectic", en: "Dialectic", zh: "辩证法", cat: "philosophy" },
  { id: "skepticism", en: "Skepticism", zh: "怀疑论", cat: "philosophy" },

  // SCIENCE
  { id: "thermodynamics", en: "Thermodynamics", zh: "热力学", cat: "science" },
  { id: "relativity", en: "Relativity", zh: "相对论", cat: "science" },
  { id: "quantum", en: "Quantum mechanics", zh: "量子力学", cat: "science" },
  { id: "entropy", en: "Entropy", zh: "熵", cat: "science" },
  { id: "evolution", en: "Evolution", zh: "进化论", cat: "science" },
  { id: "feedback", en: "Feedback loop", zh: "反馈回路", cat: "science" },
  { id: "emergence", en: "Emergence", zh: "涌现", cat: "science" },
  { id: "chaos", en: "Chaos theory", zh: "混沌理论", cat: "science" },

  // MATH
  { id: "calculus", en: "Calculus", zh: "微积分", cat: "mathematics" },
  { id: "geometry", en: "Geometry", zh: "几何", cat: "mathematics" },
  { id: "topology", en: "Topology", zh: "拓扑学", cat: "mathematics" },
  { id: "probability", en: "Probability", zh: "概率论", cat: "mathematics" },
  { id: "graphTheory", en: "Graph theory", zh: "图论", cat: "mathematics" },
  { id: "infinity", en: "Infinity", zh: "无穷", cat: "mathematics" },
  { id: "symmetry", en: "Symmetry", zh: "对称性", cat: "mathematics" },
  { id: "fractals", en: "Fractals", zh: "分形", cat: "mathematics" },

  // TECH
  { id: "wheel", en: "The wheel", zh: "轮子", cat: "technology" },
  { id: "printingPress", en: "Printing press", zh: "印刷机", cat: "technology" },
  { id: "steam", en: "Steam engine", zh: "蒸汽机", cat: "technology" },
  { id: "electricity", en: "Electricity", zh: "电", cat: "technology" },
  { id: "telegraph", en: "Telegraph", zh: "电报", cat: "technology" },
  { id: "internet", en: "The internet", zh: "互联网", cat: "technology" },
  { id: "smartphone", en: "Smartphone", zh: "智能手机", cat: "technology" },
  { id: "gpu", en: "GPU", zh: "图形处理器", cat: "technology" },

  // ART
  { id: "perspective", en: "Linear perspective", zh: "透视法", cat: "art" },
  { id: "harmony", en: "Harmony", zh: "和声", cat: "art" },
  { id: "narrative", en: "Narrative", zh: "叙事", cat: "art" },
  { id: "abstraction", en: "Abstraction", zh: "抽象", cat: "art" },
  { id: "metaphor", en: "Metaphor", zh: "隐喻", cat: "art" },
  { id: "cinema", en: "Cinema", zh: "电影", cat: "art" },
  { id: "minimalism", en: "Minimalism", zh: "极简主义", cat: "art" },
  { id: "improvisation", en: "Improvisation", zh: "即兴", cat: "art" },

  // ECON
  { id: "money", en: "Money", zh: "货币", cat: "economics" },
  { id: "market", en: "Market", zh: "市场", cat: "economics" },
  { id: "incentives", en: "Incentives", zh: "激励", cat: "economics" },
  { id: "compounding", en: "Compounding", zh: "复利", cat: "economics" },
  { id: "supplyDemand", en: "Supply & demand", zh: "供需", cat: "economics" },
  { id: "monopoly", en: "Monopoly", zh: "垄断", cat: "economics" },
  { id: "credit", en: "Credit", zh: "信用", cat: "economics" },
  { id: "scarcity", en: "Scarcity", zh: "稀缺", cat: "economics" },

  // BIO
  { id: "dna", en: "DNA", zh: "DNA", cat: "biology" },
  { id: "natSelection", en: "Natural selection", zh: "自然选择", cat: "biology" },
  { id: "ecosystem", en: "Ecosystem", zh: "生态系统", cat: "biology" },
  { id: "neuron", en: "Neuron", zh: "神经元", cat: "biology" },
  { id: "homeostasis", en: "Homeostasis", zh: "稳态", cat: "biology" },
  { id: "symbiosis", en: "Symbiosis", zh: "共生", cat: "biology" },
  { id: "metamorphosis", en: "Metamorphosis", zh: "蜕变", cat: "biology" },
  { id: "metabolism", en: "Metabolism", zh: "新陈代谢", cat: "biology" },

  // COMPUTATION
  { id: "algorithm", en: "Algorithm", zh: "算法", cat: "computation" },
  { id: "turingMachine", en: "Turing machine", zh: "图灵机", cat: "computation" },
  { id: "neuralNet", en: "Neural network", zh: "神经网络", cat: "computation" },
  { id: "compression", en: "Compression", zh: "压缩", cat: "computation" },
  { id: "abstraction2", en: "Abstraction (CS)", zh: "抽象（CS）", cat: "computation" },
  { id: "concurrency", en: "Concurrency", zh: "并发", cat: "computation" },
  { id: "search", en: "Search", zh: "搜索", cat: "computation" },
  { id: "encryption", en: "Encryption", zh: "加密", cat: "computation" },

  // SOCIAL
  { id: "city", en: "The city", zh: "城市", cat: "social" },
  { id: "law", en: "Law", zh: "法律", cat: "social" },
  { id: "religion", en: "Religion", zh: "宗教", cat: "social" },
  { id: "education", en: "Education", zh: "教育", cat: "social" },
  { id: "democracy", en: "Democracy", zh: "民主", cat: "social" },
  { id: "trust", en: "Trust", zh: "信任", cat: "social" },
  { id: "ritual", en: "Ritual", zh: "仪式", cat: "social" },
  { id: "tribe", en: "Tribe", zh: "部落", cat: "social" },

  // LANGUAGE
  { id: "writing", en: "Writing", zh: "文字", cat: "language" },
  { id: "grammar", en: "Grammar", zh: "语法", cat: "language" },
  { id: "translation", en: "Translation", zh: "翻译", cat: "language" },
  { id: "rhetoric", en: "Rhetoric", zh: "修辞", cat: "language" },
  { id: "poetry", en: "Poetry", zh: "诗", cat: "language" },
  { id: "story", en: "Story", zh: "故事", cat: "language" },
  { id: "code", en: "Code (as text)", zh: "代码（作为文字）", cat: "language" },
  { id: "silence", en: "Silence", zh: "沉默", cat: "language" },
];

// Edges. Strength: 1 = canonical/strong, 0.5 = related/weak.
// Hand-curated. Bidirectional.
export const EDGES: { a: string; b: string; w: 1 | 0.5 }[] = [
  // Philosophy <-> mathematics
  { a: "logic", b: "calculus", w: 0.5 },
  { a: "logic", b: "algorithm", w: 1 },
  { a: "logic", b: "turingMachine", w: 1 },
  { a: "logic", b: "grammar", w: 1 },
  { a: "logic", b: "code", w: 0.5 },
  { a: "ethics", b: "law", w: 1 },
  { a: "ethics", b: "religion", w: 1 },
  { a: "metaphysics", b: "physics" as any, w: 0.5 },
  { a: "metaphysics", b: "infinity", w: 1 },
  { a: "phenomenology", b: "neuron", w: 0.5 },
  { a: "phenomenology", b: "metaphor", w: 0.5 },
  { a: "stoicism", b: "homeostasis", w: 0.5 },
  { a: "existentialism", b: "narrative", w: 0.5 },
  { a: "dialectic", b: "feedback", w: 1 },
  { a: "skepticism", b: "probability", w: 0.5 },

  // Math
  { a: "calculus", b: "geometry", w: 1 },
  { a: "calculus", b: "thermodynamics", w: 1 },
  { a: "calculus", b: "relativity", w: 1 },
  { a: "geometry", b: "perspective", w: 1 },
  { a: "geometry", b: "topology", w: 1 },
  { a: "topology", b: "fractals", w: 1 },
  { a: "probability", b: "quantum", w: 1 },
  { a: "probability", b: "compression", w: 1 },
  { a: "probability", b: "neuralNet", w: 1 },
  { a: "probability", b: "incentives", w: 0.5 },
  { a: "graphTheory", b: "internet", w: 1 },
  { a: "graphTheory", b: "neuralNet", w: 1 },
  { a: "graphTheory", b: "ecosystem", w: 0.5 },
  { a: "graphTheory", b: "city", w: 0.5 },
  { a: "infinity", b: "fractals", w: 1 },
  { a: "symmetry", b: "harmony", w: 1 },
  { a: "symmetry", b: "quantum", w: 1 },
  { a: "fractals", b: "ecosystem", w: 0.5 },

  // Science
  { a: "thermodynamics", b: "entropy", w: 1 },
  { a: "thermodynamics", b: "steam", w: 1 },
  { a: "thermodynamics", b: "metabolism", w: 1 },
  { a: "entropy", b: "compression", w: 1 },
  { a: "entropy", b: "encryption", w: 1 },
  { a: "entropy", b: "death" as any, w: 0.5 },
  { a: "relativity", b: "quantum", w: 0.5 },
  { a: "quantum", b: "encryption", w: 0.5 },
  { a: "evolution", b: "natSelection", w: 1 },
  { a: "evolution", b: "neuralNet", w: 0.5 },
  { a: "evolution", b: "language" as any, w: 0.5 },
  { a: "feedback", b: "ecosystem", w: 1 },
  { a: "feedback", b: "homeostasis", w: 1 },
  { a: "feedback", b: "market", w: 1 },
  { a: "emergence", b: "ecosystem", w: 1 },
  { a: "emergence", b: "city", w: 1 },
  { a: "emergence", b: "neuralNet", w: 1 },
  { a: "chaos", b: "fractals", w: 1 },
  { a: "chaos", b: "market", w: 0.5 },

  // Tech
  { a: "wheel", b: "steam", w: 0.5 },
  { a: "printingPress", b: "writing", w: 1 },
  { a: "printingPress", b: "education", w: 1 },
  { a: "steam", b: "electricity", w: 0.5 },
  { a: "electricity", b: "telegraph", w: 1 },
  { a: "telegraph", b: "internet", w: 1 },
  { a: "internet", b: "smartphone", w: 1 },
  { a: "internet", b: "search", w: 1 },
  { a: "smartphone", b: "gpu", w: 0.5 },
  { a: "gpu", b: "neuralNet", w: 1 },

  // Art
  { a: "perspective", b: "cinema", w: 1 },
  { a: "harmony", b: "improvisation", w: 1 },
  { a: "narrative", b: "story", w: 1 },
  { a: "narrative", b: "cinema", w: 1 },
  { a: "narrative", b: "religion", w: 1 },
  { a: "abstraction", b: "abstraction2", w: 1 },
  { a: "abstraction", b: "minimalism", w: 0.5 },
  { a: "metaphor", b: "poetry", w: 1 },
  { a: "metaphor", b: "rhetoric", w: 1 },
  { a: "cinema", b: "story", w: 1 },
  { a: "minimalism", b: "compression", w: 0.5 },

  // Econ
  { a: "money", b: "credit", w: 1 },
  { a: "money", b: "trust", w: 1 },
  { a: "market", b: "incentives", w: 1 },
  { a: "market", b: "supplyDemand", w: 1 },
  { a: "compounding", b: "exponential" as any, w: 0.5 },
  { a: "compounding", b: "natSelection", w: 0.5 },
  { a: "monopoly", b: "law", w: 1 },
  { a: "credit", b: "trust", w: 1 },
  { a: "scarcity", b: "supplyDemand", w: 1 },
  { a: "scarcity", b: "minimalism", w: 0.5 },

  // Bio
  { a: "dna", b: "natSelection", w: 1 },
  { a: "dna", b: "code", w: 0.5 },
  { a: "dna", b: "writing", w: 0.5 },
  { a: "ecosystem", b: "city", w: 0.5 },
  { a: "neuron", b: "neuralNet", w: 1 },
  { a: "homeostasis", b: "stoicism", w: 0.5 },
  { a: "symbiosis", b: "trust", w: 0.5 },
  { a: "metamorphosis", b: "narrative", w: 0.5 },
  { a: "metabolism", b: "compounding", w: 0.5 },

  // Computation
  { a: "algorithm", b: "search", w: 1 },
  { a: "turingMachine", b: "encryption", w: 0.5 },
  { a: "neuralNet", b: "metaphor", w: 0.5 },
  { a: "compression", b: "minimalism", w: 0.5 },
  { a: "abstraction2", b: "code", w: 1 },
  { a: "concurrency", b: "city", w: 0.5 },
  { a: "search", b: "internet", w: 1 },
  { a: "encryption", b: "trust", w: 1 },

  // Social
  { a: "city", b: "trust", w: 1 },
  { a: "law", b: "trust", w: 1 },
  { a: "religion", b: "ritual", w: 1 },
  { a: "religion", b: "tribe", w: 1 },
  { a: "education", b: "writing", w: 1 },
  { a: "education", b: "story", w: 1 },
  { a: "democracy", b: "trust", w: 1 },
  { a: "democracy", b: "law", w: 1 },
  { a: "ritual", b: "tribe", w: 1 },
  { a: "tribe", b: "trust", w: 1 },

  // Language
  { a: "writing", b: "translation", w: 1 },
  { a: "writing", b: "code", w: 1 },
  { a: "grammar", b: "code", w: 0.5 },
  { a: "rhetoric", b: "story", w: 1 },
  { a: "poetry", b: "story", w: 0.5 },
  { a: "poetry", b: "silence", w: 1 },
  { a: "silence", b: "minimalism", w: 0.5 },
];

// Filter out edges referencing concepts that don't exist (defensive)
const idSet = new Set(CONCEPTS.map((c) => c.id));
export const VALID_EDGES = EDGES.filter((e) => idSet.has(e.a) && idSet.has(e.b));
