export type Lang = "en" | "zh";
type T = { en: string; zh: string };
type Dict = Record<string, T>;

export const t: Dict = {
  brand: { en: "Idea Space", zh: "概念空间" },
  langToggle: { en: "中文", zh: "EN" },

  navManifesto: { en: "Manifesto", zh: "宣言" },
  navGraph: { en: "Graph", zh: "图谱" },
  navSynthesize: { en: "Synthesize", zh: "合成" },
  navInnovation: { en: "Innovation", zh: "演化" },
  navExpand: { en: "Expand", zh: "展开" },

  // ── Landing
  heroEyebrow: { en: "A generator of human ideas and concepts", zh: "人类观念与概念的生成器" },
  heroTitle: { en: "Every idea is two old ideas in a room.", zh: "每个新观念，都是两个旧观念的相遇。" },
  heroSubtitle: {
    en: "Idea Space treats human concepts as a combinational lattice. Pull two threads from anywhere — physics and poetry, biology and economics — and the room between them is where everything new comes from.",
    zh: "概念空间，把人类的全部观念视为一张可组合的晶格。从任何两端各抽一根线——物理与诗歌、生物与经济——它们交会的那个房间，就是一切新事物的来处。",
  },
  heroCta: { en: "Open the graph", zh: "进入图谱" },
  heroSecondary: { en: "Read the thesis", zh: "阅读思路" },

  thesisEyebrow: { en: "Thesis", zh: "命题" },
  thesisTitle: { en: "Three observations about ideas.", zh: "关于观念的三个观察。" },

  thesis1Title: { en: "Ideas are not invented — they are combined.", zh: "观念不是被发明的，是被组合的。" },
  thesis1Body: {
    en: "Every breakthrough turns out, on inspection, to be two existing concepts placed in a new room together. Calculus is geometry plus algebra. The wheel is the disc plus the axle. The smartphone is the telephone plus the camera plus the calculator plus the watch. Originality is mostly recombination — done with taste.",
    zh: "几乎所有重大突破，仔细看都是两个已有概念被放进同一个房间。微积分是几何加代数。轮子是圆盘加轴。智能手机是电话加相机加计算器加手表。所谓原创，多数其实是有品味的再组合。",
  },
  thesis2Title: { en: "Distance is the source of value.", zh: "距离，是价值的来源。" },
  thesis2Body: {
    en: "Combining two ideas from the same field produces noise. Combining two ideas from distant fields produces signal — if the analogy is structurally true. The further the two source domains, the higher the variance of the result, and the rarer the lucky bridge.",
    zh: "在同一个领域内组合两个概念，结果是噪音。在相距遥远的领域之间组合，结果是信号——前提是那个类比在结构上成立。两个源头领域越远，结果方差越大，能跨过去的那条桥也越稀有。",
  },
  thesis3Title: { en: "The graph is mostly empty.", zh: "图谱大部分还是空的。" },
  thesis3Body: {
    en: "If we could draw all human concepts as a graph, only a tiny fraction of possible edges have ever been considered. Most pairs have never been put in a room together. The unexplored adjacencies are the inventory of the future.",
    zh: "如果把人类全部概念画成一张图，所有可能的连边里，被认真想过的只是极小的一部分。多数概念两两从未被放进同一个房间。那些尚未被探索的邻接关系，就是未来的库存。",
  },

  // ── Module index
  modIndexEyebrow: { en: "Four rooms", zh: "四个房间" },
  modIndexTitle: { en: "Walk through the lattice.", zh: "穿过这张晶格。" },

  graphCardTitle: { en: "Concept Graph", zh: "概念图谱" },
  graphCardDesc: {
    en: "An interactive map of canonical ideas across philosophy, science, art, and technology. Drag a node, see its neighbors, follow the threads.",
    zh: "一张可交互的图谱，覆盖哲学、科学、艺术、技术中的经典观念。拖动节点，看它的邻居，沿着线索一路追下去。",
  },
  synthCardTitle: { en: "Synthesis Engine", zh: "合成引擎" },
  synthCardDesc: {
    en: "Pick two concepts, get a generated combination — a hypothesis, a metaphor, a project. Algorithmic, deterministic, free.",
    zh: "选两个概念，得到一个组合——一条假设、一个隐喻、一项计划。算法生成，可重现，免费。",
  },
  innovCardTitle: { en: "Innovation Map", zh: "演化地图" },
  innovCardDesc: {
    en: "How seven ideas became the world we live in. Each step required the previous; none of them happened in isolation.",
    zh: "七条观念是怎么一步步长成我们现在的世界的。每一步都依赖上一步，没有一个是孤立发生的。",
  },
  expandCardTitle: { en: "Expansion Frameworks", zh: "展开框架" },
  expandCardDesc: {
    en: "Type any idea. Five classical thinking moves apply themselves to it: substitute, invert, decompose, analogize, remove constraint.",
    zh: "输入任何一个想法。五种经典思考动作会自动施加在它身上：替换、反向、拆解、类比、撤掉约束。",
  },

  // ── Graph page
  graphEyebrow: { en: "Module · 1", zh: "模块·一" },
  graphTitle: { en: "The concept graph", zh: "概念图谱" },
  graphSubtitle: {
    en: "Eighty seeded ideas, drawn with the strongest known structural relationships. Drag any node. The graph relaxes around you.",
    zh: "八十个初始观念，按照已知最强的结构性关系绘制。拖动任意节点，整张图会围绕你重新放松。",
  },
  graphHint: {
    en: "Click a node to see its connections in detail.",
    zh: "点击任意节点，查看它的连接细节。",
  },
  graphLegendStrong: { en: "Strong link", zh: "强连接" },
  graphLegendWeak: { en: "Weak link", zh: "弱连接" },
  graphSelectedTitle: { en: "Selected", zh: "已选中" },
  graphSelectedNeighbors: { en: "Neighbors", zh: "相邻概念" },
  graphSelectedNothing: { en: "Click a node to begin.", zh: "点击任意节点开始。" },

  // Categories
  catPhilosophy: { en: "Philosophy", zh: "哲学" },
  catScience: { en: "Science", zh: "科学" },
  catMathematics: { en: "Mathematics", zh: "数学" },
  catTechnology: { en: "Technology", zh: "技术" },
  catArt: { en: "Art", zh: "艺术" },
  catEconomics: { en: "Economics", zh: "经济" },
  catBiology: { en: "Biology", zh: "生物" },
  catComputation: { en: "Computation", zh: "计算" },
  catSocial: { en: "Society", zh: "社会" },
  catLanguage: { en: "Language", zh: "语言" },

  // ── Synthesize
  synthEyebrow: { en: "Module · 2", zh: "模块·二" },
  synthTitle: { en: "Take two. The room between is the third.", zh: "选两个。它们之间的房间，就是第三个。" },
  synthSubtitle: {
    en: "Pick two concepts. The engine below produces six structural combinations — analogy, application, opposite, hybrid, constraint, bridge. Most will be useless. One or two will not be.",
    zh: "选两个概念。下方引擎会给出六种结构性组合——类比、迁移、对立、混合、约束、跨越。大多数会没用。但其中一两个不会。",
  },
  synthA: { en: "Concept A", zh: "概念 A" },
  synthB: { en: "Concept B", zh: "概念 B" },
  synthRandom: { en: "Random pair", zh: "随机一对" },
  synthGenerate: { en: "Generate", zh: "生成" },

  combAnalogyTitle: { en: "Analogy", zh: "类比" },
  combApplyTitle: { en: "Apply", zh: "迁移" },
  combOppositeTitle: { en: "Invert", zh: "反向" },
  combHybridTitle: { en: "Hybrid", zh: "混合" },
  combConstraintTitle: { en: "Constraint", zh: "约束" },
  combBridgeTitle: { en: "Bridge", zh: "跨越" },

  // ── Innovation
  innovEyebrow: { en: "Module · 3", zh: "模块·三" },
  innovTitle: { en: "Seven chains. Every world we know.", zh: "七条链。我们所知的整个世界。" },
  innovSubtitle: {
    en: "Each chain is a sequence of ideas where each step required the previous. Read across to feel how slow most progress is. Read backwards to see what each step would have looked like without its predecessors.",
    zh: "每条链都是一组观念，每一步都依赖前一步。横着读一遍，能感受到多数进步其实很慢。倒着读，能看到没有前一步时，这一步会是什么样子。",
  },

  // ── Expand
  expandEyebrow: { en: "Module · 4", zh: "模块·四" },
  expandTitle: { en: "Five moves you can run on any idea.", zh: "五种你可以对任何想法执行的动作。" },
  expandSubtitle: {
    en: "Type a concept. Each framework applies a classical creative operation to it. No AI is needed for any of them — these are mental tools that have been working since at least Aristotle.",
    zh: "输入一个概念。每个框架会对它施加一种经典的创造性操作。这些都不需要 AI——它们至少从亚里士多德起就一直好用。",
  },
  expandPlaceholder: { en: "e.g. coffee shop, library, curriculum…", zh: "例如：咖啡馆、图书馆、课程……" },

  fwSubstitute: { en: "Substitute", zh: "替换" },
  fwSubstituteDesc: { en: "Replace one component with something from a distant domain.", zh: "把其中一部分，换成另一个遥远领域里的东西。" },
  fwInvert: { en: "Invert", zh: "反向" },
  fwInvertDesc: { en: "Reverse the most obvious assumption it depends on.", zh: "把它最显然的那个假设，反过来。" },
  fwDecompose: { en: "Decompose", zh: "拆解" },
  fwDecomposeDesc: { en: "Break it into its irreducible parts and recombine subsets.", zh: "拆成最小的零件，再随机重新组合一部分。" },
  fwAnalogize: { en: "Analogize", zh: "类比" },
  fwAnalogizeDesc: { en: "Find the same structure in a completely different domain.", zh: "在一个完全不同的领域里，找到同样的结构。" },
  fwRemove: { en: "Remove constraint", zh: "撤约束" },
  fwRemoveDesc: { en: "Identify what it costs more than it should — remove that, see what remains.", zh: "找出代价比应有的更高的那个部分——拿掉它，看剩下什么。" },

  // ── Footer
  footerLine: { en: "Combine relentlessly. Discard ruthlessly. Keep what surprises you.", zh: "无止境地组合，毫不留情地丢弃，留下能让你吃惊的那些。" },
  footerPart: { en: "Part of", zh: "属于" },
  footerPsyverse: { en: "the Psyverse", zh: "Psyverse 宇宙" },
};

export const tr = (k: keyof typeof t, lang: Lang) => t[k][lang];
