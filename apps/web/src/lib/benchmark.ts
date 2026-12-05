import type { Text } from "./i18n";

/**
 * AsterWorm 0.0.3 里程碑的无辅助闭环评测成绩，固化为一份快照（2026-12-05 取自训练平台的正式评测台账）。
 * 全部成绩都是仿真里的结果。每个模型取综合成绩最好的一次正式评测：三类布置各 200 局，共 600 局；
 * 区间是 95% Wilson 置信区间。
 *
 * 已知问题：垂直舱壁（unseen_scene）一类的布置有缺陷——锚点的随机偏移被起始站姿抵消，
 * 这一类与综合成绩偏高，修复后重测。相应条目标了 `flawed`。
 */

export type ModelCode = "fast52m" | "slim41m" | "vla450m" | "pro3b" | "planner";

/** 模型的名字与它的基模；只有规划器的写法随语言换（见 lib/i18n.ts） */
export const MODELS: Record<ModelCode, { name: string | Text; base: string | Text }> = {
  slim41m: { name: "Slim-41M", base: "Diffusion Policy" },
  fast52m: { name: "Fast-52M", base: "ACT" },
  vla450m: { name: "VLA-450M", base: "SmolVLA" },
  pro3b: { name: "Pro-3B", base: "π0.5 LoRA" },
  planner: { name: { zh: "规划器", en: "Planner" }, base: { zh: "解析规划基线", en: "Analytic baseline" } },
};

/** 「Slim-41M（Diffusion Policy）」这样的全称，用在只能写一行字的地方：名字后面括上基模，规划器只写名字。英文用半角括号。 */
export const FULL_NAME = {
  zh: (model: { name: string; base: string }, planner: boolean) => (planner ? model.name : `${model.name}（${model.base}）`),
  en: (model: { name: string; base: string }, planner: boolean) => (planner ? model.name : `${model.name} (${model.base})`),
};

/** 闭环评测的三类布置 */
export const BENCH = [
  { category: "new_position", name: { zh: "未见锚点位姿", en: "Unseen anchor poses" }, note: { zh: "平面上未见的初始偏移与光照", en: "Unseen initial offsets and lighting on a flat surface" } },
  { category: "unseen_scene", name: { zh: "垂直舱壁", en: "Vertical wall" }, note: { zh: "90° 立面悬臂姿态", en: "Cantilevered on a 90° wall" } },
  { category: "support_b", name: { zh: "B 端支撑", en: "Support on end B" }, note: { zh: "首尾互换，检验双端对偶", en: "Ends swapped, to test that both ends work alike" } },
] as const;
export type Category = (typeof BENCH)[number]["category"];

export type Rate = { rate: number; ci: [number, number]; flawed?: boolean };
export type Run = {
  model: ModelCode;
  attempts: number;
  overall: Rate;
  categories: Record<Category, Rate>;
  /** 成功各局的锁紧位置误差均值，毫米 */
  positionErrorMm: number;
  /** 单次推理延迟（RTX 4090），毫秒；规划器不经模型推理 */
  latencyMs: number | null;
};

/** 图里的次序：特权基线在前，旗舰其次 */
export const RUNS: Run[] = [
  {
    model: "planner",
    attempts: 600,
    overall: { rate: 1, ci: [0.9936, 1], flawed: true },
    categories: { new_position: { rate: 1, ci: [0.9812, 1] }, unseen_scene: { rate: 1, ci: [0.9812, 1], flawed: true }, support_b: { rate: 1, ci: [0.9812, 1] } },
    positionErrorMm: 0.19,
    latencyMs: null,
  },
  {
    model: "vla450m",
    attempts: 600,
    overall: { rate: 0.8, ci: [0.7661, 0.8301], flawed: true },
    categories: { new_position: { rate: 0.94, ci: [0.8981, 0.9653] }, unseen_scene: { rate: 0.655, ci: [0.5868, 0.7174], flawed: true }, support_b: { rate: 0.805, ci: [0.7446, 0.8539] } },
    positionErrorMm: 0.9917,
    latencyMs: 599.43,
  },
  {
    model: "fast52m",
    attempts: 600,
    overall: { rate: 0.86, ci: [0.8299, 0.8855], flawed: true },
    categories: { new_position: { rate: 0.94, ci: [0.8981, 0.9653] }, unseen_scene: { rate: 0.815, ci: [0.7554, 0.8627], flawed: true }, support_b: { rate: 0.825, ci: [0.7664, 0.8714] } },
    positionErrorMm: 1.0553,
    latencyMs: 46.62,
  },
  {
    model: "slim41m",
    attempts: 600,
    overall: { rate: 0.8633, ci: [0.8335, 0.8885], flawed: true },
    categories: { new_position: { rate: 0.95, ci: [0.9104, 0.9726] }, unseen_scene: { rate: 0.765, ci: [0.7016, 0.8184], flawed: true }, support_b: { rate: 0.875, ci: [0.822, 0.9139] } },
    positionErrorMm: 0.863,
    latencyMs: 179.47,
  },
  {
    model: "pro3b",
    attempts: 600,
    overall: { rate: 0.5417, ci: [0.5017, 0.5811], flawed: true },
    categories: { new_position: { rate: 0.86, ci: [0.8051, 0.9013] }, unseen_scene: { rate: 0.255, ci: [0.1996, 0.3196], flawed: true }, support_b: { rate: 0.51, ci: [0.4412, 0.5784] } },
    positionErrorMm: 1.2438,
    latencyMs: 528.98,
  },
];

/** 累计：正式评测的次数与闭环评测的总局数 */
export const TOTALS = { formal: 42, attempts: 27_600 };
