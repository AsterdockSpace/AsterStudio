import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import { BENCH, FULL_NAME, MODELS, RUNS, TOTALS, type ModelCode, type Run } from "@/lib/benchmark";
import { REPORT } from "@/lib/company";
import { useCopy, type Localized } from "@/lib/i18n";
import { LAYERS } from "@/lib/layers";
import { Parallax, Reveal } from "@/ui/motion";
import { Rich } from "./kit";

/**
 * 深色底上的印刷版式：点阵底板、发丝线框、无衬线图题配等宽副题、
 * 斜线纹表示特权基线、实心表示旗舰、浅色依次表示其余、虚线框表示预览版、柱顶标数值、图下居中写图注。
 */
const INK = "#f2f2f6";
const BODY = "#c6c6cc";
const MUTED = "#8a8a92";
const FAINT = "#5a5a61";
const RULE = "rgb(255 255 255 / 0.24)";
const HAIR = "rgb(255 255 255 / 0.1)";
const SAGE = "#8fbfac";
const TINT = "rgb(143 191 172 / 0.34)";
const STONE = "rgb(255 255 255 / 0.17)";
const PLATE = "#09090b";

/** 各模型在图里的画法 */
const LOOK: Record<ModelCode, { fill: string; stroke: string; dash?: string; strong?: boolean }> = {
  planner: { fill: "url(#m-hatch)", stroke: INK },
  vla450m: { fill: SAGE, stroke: SAGE, strong: true },
  fast52m: { fill: TINT, stroke: BODY },
  slim41m: { fill: STONE, stroke: BODY },
  pro3b: { fill: "transparent", stroke: BODY, dash: "3 2" },
};

/** 版本阶梯（建议节奏）；月份自 2026 年 11 月起算。英文的出口条件写得短，相邻两级的字不叠在一起；最右一级的字可以伸进图框的留白。 */
const LADDER = [
  { version: "0.0.3", gate: { zh: "流程跑通", en: "Pipeline runs" }, month: 0, done: true },
  { version: "0.1", gate: { zh: "评测可信", en: "Trusted eval" }, month: 1 },
  { version: "0.2", gate: { zh: "胜过规划器", en: "Beats planner" }, month: 3 },
  { version: "0.3", gate: { zh: "跨尺寸与重力", en: "Sizes & gravity" }, month: 5 },
  { version: "0.5", gate: { zh: "多技能", en: "Multi-skill" }, month: 9 },
  { version: "0.8", gate: { zh: "真机影子", en: "Robot shadow mode" }, month: 11, pending: true },
  { version: "1.0", gate: { zh: "真机闭环", en: "Robot closed loop" }, month: 13, pending: true },
];

/** 训练台上与这一节相关的四页（界面截图，取自内部版本） */
const WORKBENCH = [
  ["/shots/studio-training.jpg", { zh: "训练监控", en: "Training monitor" }],
  ["/shots/studio-evaluation.jpg", { zh: "逐种子闭环评测", en: "Per-seed closed-loop evaluation" }],
  ["/shots/studio-failure-pool.jpg", { zh: "难点与失败池", en: "Hard cases and failure pool" }],
  ["/shots/studio-mining.jpg", { zh: "错题回流", en: "Failure mining" }],
] as const;

type Report = Localized<typeof REPORT>;
type Models = Localized<typeof MODELS>;

const int = (value: number) => Math.round(value).toLocaleString("en-US");

/**
 * AsterWorm 物理 AI：报告的版式，四节——为什么难、分层架构（六层控制栈与捕获漏斗的静态图）、无辅助闭环评测的两张图、版本阶梯。
 * 数字是一份固化的评测快照（lib/benchmark.ts），模型的名字旁边都带着它的基模。
 */
export function Model() {
  const r = useCopy(REPORT);
  const models = useCopy(MODELS);
  const full = useCopy(FULL_NAME);
  const workbench = useCopy(WORKBENCH);
  const layers = useCopy(LAYERS);
  const fullName = (code: ModelCode) => full(models[code], code === "planner");
  const learned = RUNS.filter((run) => run.model !== "planner");
  const lead = [...learned].sort((a, b) => b.overall.rate - a.overall.rate)[0]!;
  const sharpest = [...learned].sort((a, b) => a.positionErrorMm - b.positionErrorMm)[0]!;
  const quickest = learned.filter((run) => run.latencyMs != null).sort((a, b) => a.latencyMs! - b.latencyMs!)[0]!;
  const flawed = RUNS.some((run) => run.overall.flawed);

  return (
    <section id="models" className="relative overflow-hidden" style={{ background: "#050506" }}>
      <div className="absolute inset-x-0 top-0 h-[900px]">
        <Parallax src={asset("/media/bg-earth-limb.jpg")} className="absolute inset-0 opacity-55" position="50% 20%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-[#050506]/70 to-[#050506]" />
      </div>
      <div className="relative mx-auto max-w-[1120px] px-12 pt-40 pb-36 max-md:px-5 max-md:pt-28 max-md:pb-24">
        {/* 报告式的题头：标题、副题与点线目录 */}
        <Reveal className="text-center">
          <div className="mono text-[11.5px] tracking-[0.28em] text-fg/60 uppercase max-md:text-[10px] max-md:tracking-[0.14em]">{r.kicker}</div>
          <h2 className="epic mx-auto mt-8 max-w-[880px] text-[56px] leading-[1.2] max-md:mt-6 max-md:text-[30px] max-md:leading-[1.3]">{r.title}</h2>
          <p className="mx-auto mt-6 max-w-[680px] text-[16px] leading-[1.8] text-fg/65 max-md:text-[14.5px]">{r.lead}</p>
        </Reveal>
        <Reveal delay={150} className="mx-auto mt-16 max-w-[520px] max-md:mt-10">
          {r.contents.map((name, n) => (
            <div key={name} className="flex items-baseline gap-3 py-1.5">
              <span className="mono text-[12px] text-fg/45">[{n + 1}]</span>
              <span className="flex-1 border-b border-dotted border-white/20" />
              <span className="text-[15px] tracking-[0.04em] text-fg/85">{name}</span>
            </div>
          ))}
        </Reveal>

        {/* 读数 */}
        <Reveal className="mt-20 grid grid-cols-4 border-y max-md:mt-12 max-md:grid-cols-2" style={{ borderColor: RULE }}>
          {(
            [
              [(lead.overall.rate * 100).toFixed(1), "%", r.stats.rate, `${fullName(lead.model)} · ${int(lead.attempts)} ${r.stats.trials}`],
              [sharpest.positionErrorMm.toFixed(2), "mm", r.stats.error, `${fullName(sharpest.model)} · ${r.stats.averaged}`],
              [String(Math.round(quickest.latencyMs!)), "ms", r.stats.latency, `${fullName(quickest.model)} · ${r.stats.measured}`],
              [int(TOTALS.attempts), r.stats.trials, r.stats.total, r.stats.formal(TOTALS.formal)],
            ] as const
          ).map(([value, unit, label, note], n) => (
            <div key={label} className={`px-6 py-8 max-md:px-4 max-md:py-6 ${n ? "border-l" : ""} ${n === 2 ? "max-md:border-l-0" : ""} ${n >= 2 ? "max-md:border-t" : ""}`} style={{ borderColor: HAIR }}>
              <div className="mono text-[11px] tracking-[0.2em] text-fg/50 uppercase">{label}</div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="num text-[50px] leading-none font-extralight max-md:text-[32px]">{value}</span>
                <span className="mono text-[13px] text-fg/50">{unit}</span>
              </div>
              <div className="mt-3 text-[12px] text-fg/40">{note}</div>
            </div>
          ))}
        </Reveal>

        <Chapter no="01" title={r.rootless.title}>
          <P>{r.rootless.body}</P>
          <div className="mt-10 grid grid-cols-3 gap-4 max-md:mt-8 max-md:grid-cols-1">
            {r.rootless.constraints.map(({ title, text }, n) => (
              <Reveal key={title} delay={n * 120} className="border p-6" style={{ borderColor: RULE, background: PLATE }}>
                <div className="mono text-[10.5px] tracking-[0.22em] text-fg/45">CONSTRAINT 0{n + 1}</div>
                <div className="mt-3 text-[18px] tracking-[0.04em]">{title}</div>
                <p className="mt-3 text-[13.5px] leading-[1.9] text-fg/60">{text}</p>
              </Reveal>
            ))}
          </div>
          <P className="mt-10">
            <Rich text={r.rootless.split} />
          </P>
        </Chapter>

        <Chapter no="02" title={r.layered.title}>
          <P>{r.layered.body}</P>
          <Figure no={r.figure(1)} caption={r.layered.caption}>
            <FigTitle title={r.layered.figTitle} sub="CLASSICAL GEOMETRY (> 120 mm) · EMBODIED AI FUNNEL (≤ 120 mm, 10 Hz) · DETERMINISTIC L1 SAFETY ENVELOPE" />
            <div className="mt-5 grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-4 max-md:grid-cols-1">
              <div className="space-y-2">
                {layers.map((layer) => {
                  const policy = layer.id === "L2";
                  const shell = layer.id === "L1";
                  return (
                    <div key={layer.id} className="grid grid-cols-[48px_minmax(0,1fr)_86px] border max-md:grid-cols-[40px_minmax(0,1fr)_66px]" style={{ borderColor: RULE, background: policy ? "rgb(143 191 172 / 0.1)" : shell ? "rgb(255 255 255 / 0.04)" : PLATE }}>
                      <div className="mono flex items-center justify-center border-r text-[12.5px] font-semibold" style={{ borderColor: RULE, background: policy ? SAGE : shell ? "repeating-linear-gradient(135deg, rgb(255 255 255 / 0.32) 0 1px, transparent 1px 6px)" : "rgb(255 255 255 / 0.05)", color: policy ? "#0a0a0a" : INK }}>
                        {layer.id}
                      </div>
                      <div className="px-4 py-2.5">
                        <div className={`text-[14.5px] tracking-[0.03em] ${policy ? "font-medium" : ""}`}>{layer.name}</div>
                        <div className="mt-0.5 text-[11.5px] leading-[1.6]" style={{ color: MUTED }}>
                          {layer.guard}
                        </div>
                      </div>
                      <div className="mono flex items-center justify-end pr-4 text-[11px] max-md:pr-2.5 max-md:text-[10px]" style={{ color: MUTED }}>
                        {layer.rate}
                      </div>
                    </div>
                  );
                })}
              </div>
              <Capture error={sharpest.positionErrorMm} r={r} />
            </div>
          </Figure>
        </Chapter>

        <Chapter no="03" title={r.benchmark.title}>
          <P>{r.benchmark.body}</P>
          <Figure no={r.figure(2)} caption={`${r.benchmark.caption}${flawed ? r.benchmark.flaw : ""}`}>
            <Bars runs={RUNS} r={r} models={models} />
          </Figure>
          <Figure no={r.figure(3)} caption={r.benchmark.scatter}>
            <Scatter runs={learned} r={r} models={models} />
          </Figure>
          <Reveal className="mt-14 grid grid-cols-4 gap-3 max-md:mt-10 max-md:grid-cols-2">
            {workbench.map(([image, name]) => (
              <figure key={image}>
                <img src={asset(image)} alt={name} loading="lazy" decoding="async" className="aspect-[16/10] w-full border object-cover object-top opacity-85" style={{ borderColor: RULE }} />
                <figcaption className="mono mt-3 text-[10.5px] tracking-[0.16em]" style={{ color: MUTED }}>
                  {name}
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </Chapter>

        <Chapter no="04" title={r.roadmap.title}>
          <P>{r.roadmap.body}</P>
          <Figure no={r.figure(4)} caption={r.roadmap.caption}>
            <Ladder r={r} />
          </Figure>
        </Chapter>
      </div>
    </section>
  );
}

/** 报告式的小节：等宽编号、一条发丝线、标题，正文收在窄栏里。 */
function Chapter({ no, title, children }: { no: string; title: string; children: ReactNode }) {
  return (
    <div data-stop className="mt-28 scroll-mt-24 max-md:mt-20">
      <Reveal className="mx-auto max-w-[760px]">
        <div className="mono text-[12px] text-fg/45">{no}</div>
        <div className="mt-2 h-px" style={{ background: RULE }} />
        <h3 className="epic mt-7 text-[34px] leading-[1.3] max-md:mt-5 max-md:text-[24px]">{title}</h3>
      </Reveal>
      {children}
    </div>
  );
}

function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={`mx-auto mt-6 max-w-[760px] text-[16px] leading-[2] max-md:text-[14.5px] max-md:leading-[1.9] ${className}`} style={{ color: BODY }}>
      <p>{children}</p>
    </Reveal>
  );
}

/** 图：点阵底板、发丝线框，图注居中写在框下。 */
function Figure({ no, caption, children }: { no: string; caption: string; children: ReactNode }) {
  return (
    <Reveal className="mt-12 max-md:mt-8">
      <figure>
        <div className="border p-7 max-md:overflow-x-auto max-md:p-4" style={{ borderColor: RULE, background: `radial-gradient(rgb(255 255 255 / 0.07) 0.8px, transparent 0.8px) 0 0 / 14px 14px, ${PLATE}` }}>
          {children}
        </div>
        <figcaption className="mx-auto mt-4 max-w-[820px] text-center text-[12.5px] leading-[1.85] max-md:text-left max-md:text-[12px]" style={{ color: MUTED }}>
          <b className="font-medium" style={{ color: INK }}>
            {no}
          </b>
          {caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}

function FigTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <div className="text-[14.5px]" style={{ color: INK }}>
        {title}
      </div>
      <div className="mono mt-1 text-[9.5px] tracking-[0.08em]" style={{ color: MUTED }}>
        {sub}
      </div>
    </div>
  );
}

/** 图 1 右侧：轨道捕获几何的示意。机械臂从 A 端伸向目标锚点，末段落入漏斗与轴向走廊。 */
function Capture({ error, r }: { error: number; r: Report }) {
  return (
    <svg viewBox="0 0 270 360" className="w-full border" style={{ borderColor: RULE, background: PLATE }}>
      <defs>
        <pattern id="m-hull" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke={BODY} strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="270" height="28" fill="rgb(255 255 255 / 0.05)" stroke={RULE} />
      <text x="12" y="18" className="mono" fontSize="10" fontWeight="600" fill={INK}>
        ORBITAL CAPTURE GEOMETRY
      </text>
      <rect x="16" y="228" width="238" height="14" fill="url(#m-hull)" stroke={BODY} strokeWidth="0.8" />
      <text x="135" y="256" textAnchor="middle" className="mono" fontSize="8.5" fill={MUTED}>
        SPACECRAFT HULL (−55 ~ +160 ℃)
      </text>
      <rect x="32" y="218" width="28" height="10" fill={STONE} stroke={BODY} strokeWidth="0.8" />
      <text x="46" y="210" textAnchor="middle" className="mono" fontSize="8" fill={BODY}>
        END-A
      </text>
      <polygon points="158,120 250,120 218,218 190,218" fill={SAGE} fillOpacity="0.2" stroke={SAGE} strokeDasharray="4 3" />
      <rect x="184" y="134" width="40" height="84" fill="none" stroke={BODY} strokeWidth="0.8" strokeDasharray="2 2" />
      <rect x="190" y="218" width="28" height="10" fill={SAGE} />
      <polyline points="46,218 62,138 118,84 172,98 204,136" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {[
        [46, 218],
        [62, 138],
        [118, 84],
        [172, 98],
        [204, 136],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" fill={PLATE} stroke={INK} strokeWidth="1.2" />
      ))}
      <line x1="204" y1="140" x2="204" y2="208" stroke={SAGE} strokeWidth="1.2" />
      <text x="232" y="174" className="mono" fontSize="8.5" fill={SAGE}>
        +Z
      </text>
      <g className="mono" fontSize="9" fill={BODY}>
        <text x="16" y="284">{r.layered.funnel}</text>
        <text x="16" y="302">{r.layered.corridor}</text>
        <text x="16" y="320">{r.layered.depth}</text>
        <text x="16" y="338" fill={SAGE}>
          {r.layered.error(error.toFixed(2))}
        </text>
      </g>
    </svg>
  );
}

/** 图 2：三类布置加综合，每组一根柱子一个模型，柱顶标数值，细线是置信区间。图例里模型名下面一行是它的基模。 */
function Bars({ runs, r, models }: { runs: Run[]; r: Report; models: Models }) {
  const W = 960;
  const H = 372;
  const [left, top, bottom] = [52, 92, 324];
  const flawed = (key: string) => runs.some((run) => run.categories[key as keyof Run["categories"]]?.flawed);
  const bench = useCopy(BENCH);
  const groups = [...bench.map((b) => ({ key: b.category as string, name: b.category as string, sub: `${b.name}${r.bars.count}${flawed(b.category) ? r.bars.flawed : ""}` })), { key: "overall", name: "Aggregate", sub: `${r.bars.overall}${flawed("unseen_scene") ? r.bars.overallFlawed : ""}` }];
  const span = (W - left - 10) / groups.length;
  const bar = Math.min(30, (span - 40) / runs.length);
  const y = (rate: number) => bottom - rate * (bottom - top);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-md:min-w-[760px]">
      <defs>
        <pattern id="m-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke={INK} strokeWidth="0.9" />
        </pattern>
      </defs>
      <text x="0" y="16" fontSize="14.5" fontWeight={400} fill={INK}>
        {r.bars.title}
      </text>
      <text x="0" y="33" className="mono" fontSize="9.5" fill={MUTED}>
        {r.bars.sub}
      </text>
      <g fontSize="10.5">
        {runs.map((run, n) => {
          const look = LOOK[run.model];
          return (
            <g key={run.model} transform={`translate(${n * 150}, 44)`}>
              <rect width="11" height="11" fill={look.fill} stroke={look.stroke} strokeDasharray={look.dash} />
              <text x="17" y="10" fill={INK} fontWeight={look.strong ? 600 : 400}>
                {models[run.model].name}
                {look.strong ? r.bars.flagship : ""}
              </text>
              <text x="17" y="24" fontSize="9.5" fill={MUTED}>
                {models[run.model].base}
              </text>
            </g>
          );
        })}
        <g transform={`translate(${runs.length * 150}, 44)`}>
          <line x1="0" y1="6" x2="24" y2="6" stroke={SAGE} strokeDasharray="5 3" />
          <text x="30" y="10" fill={SAGE} fontWeight={600}>
            {r.bars.gate}
          </text>
        </g>
      </g>
      {[0.25, 0.5, 1].map((tick) => (
        <line key={tick} x1={left} x2={W - 10} y1={y(tick)} y2={y(tick)} stroke={HAIR} />
      ))}
      <line x1={left} x2={W - 10} y1={y(0.75)} y2={y(0.75)} stroke={SAGE} strokeDasharray="5 4" />
      <path d={`M ${left} ${top - 8} L ${left} ${bottom} L ${W - 10} ${bottom}`} fill="none" stroke={BODY} />
      <g className="mono" fontSize="9.5" textAnchor="end" fill={MUTED}>
        {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
          <text key={tick} x={left - 7} y={y(tick) + 3.5} fill={tick === 0.75 ? SAGE : MUTED} fontWeight={tick === 0.75 ? 600 : 400}>
            {tick * 100}%
          </text>
        ))}
      </g>
      {groups.map((group, g) => {
        const x0 = left + g * span + (span - bar * runs.length) / 2;
        return (
          <g key={group.key}>
            {runs.map((run, n) => {
              const rate = group.key === "overall" ? run.overall : run.categories[group.key as keyof Run["categories"]];
              const look = LOOK[run.model];
              const x = x0 + n * bar;
              return (
                <g key={run.model}>
                  <rect x={x + 2} y={y(rate.rate)} width={bar - 4} height={bottom - y(rate.rate)} fill={look.fill} stroke={look.stroke} strokeDasharray={look.dash} strokeWidth="0.9" />
                  <line x1={x + bar / 2} x2={x + bar / 2} y1={y(rate.ci[1])} y2={y(rate.ci[0])} stroke={look.strong ? INK : MUTED} strokeWidth="0.8" />
                  <text x={x + bar / 2} y={y(Math.max(rate.rate, rate.ci[1])) - 6} className="mono" fontSize="8.6" fill={INK} textAnchor="middle" fontWeight={look.strong ? 700 : 400}>
                    {(rate.rate * 100).toFixed(1)}
                  </text>
                </g>
              );
            })}
            <text x={left + g * span + span / 2} y={bottom + 22} className="mono" fontSize="10.5" fill={INK} textAnchor="middle" fontWeight={600}>
              {group.name}
            </text>
            <text x={left + g * span + span / 2} y={bottom + 39} fontSize="10" fill={MUTED} textAnchor="middle">
              {group.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 图 3：延迟—误差散点，点旁标出名字、基模与坐标。 */
function Scatter({ runs, r: copy, models }: { runs: Run[]; r: Report; models: Models }) {
  const W = 960;
  const H = 320;
  const [left, top, bottom, right] = [52, 46, 270, 20];
  const most = Math.max(800, ...runs.map((run) => run.latencyMs ?? 0)) * 1.06;
  const x = (ms: number) => left + (ms / most) * (W - left - right);
  const y = (mm: number) => bottom - (mm / 2.4) * (bottom - top);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-md:min-w-[760px]">
      <text x="0" y="16" fontSize="14.5" fontWeight={400} fill={INK}>
        {copy.scatterChart.title}
      </text>
      <text x="0" y="33" className="mono" fontSize="9.5" fill={MUTED}>
        LOWER-LEFT IS BETTER · CIRCLE AREA ∝ AGGREGATE PASS RATE · RTX 4090
      </text>
      {[0.5, 1, 1.5].map((tick) => (
        <line key={tick} x1={left} x2={W - right} y1={y(tick)} y2={y(tick)} stroke={HAIR} />
      ))}
      <line x1={left} x2={W - right} y1={y(2)} y2={y(2)} stroke={BODY} strokeDasharray="5 4" />
      <text x={W - right} y={y(2) - 7} className="mono" fontSize="9.5" fill={BODY} textAnchor="end">
        {copy.scatterChart.tolerance}
      </text>
      <path d={`M ${left} ${top} L ${left} ${bottom} L ${W - right} ${bottom}`} fill="none" stroke={BODY} />
      <g className="mono" fontSize="9.5" fill={MUTED}>
        {[0, 0.5, 1, 1.5, 2].map((tick) => (
          <text key={tick} x={left - 7} y={y(tick) + 3.5} textAnchor="end">
            {tick.toFixed(1)}
          </text>
        ))}
        {[0, 200, 400, 600, 800].map((tick) => (
          <text key={tick} x={x(tick)} y={bottom + 18} textAnchor="middle">
            {tick} ms
          </text>
        ))}
      </g>
      {runs.map((run) => {
        if (run.latencyMs == null) return null;
        const look = LOOK[run.model];
        const r = 5 + 11 * Math.sqrt(run.overall.rate);
        const cx = x(run.latencyMs);
        const cy = y(run.positionErrorMm);
        // 名字默认写在点的右边。右边紧挨着另一个点时写到左边；左边也没有地方（贴着纵轴）就写到点的上方，两行字不和别的点叠在一起
        const crowded = runs.some((other) => other !== run && other.latencyMs != null && x(other.latencyMs) > cx && x(other.latencyMs) - cx < 190 && Math.abs(y(other.positionErrorMm) - cy) < 34);
        const side = cx > W * 0.72 || (crowded && cx - r - 180 > left) ? "left" : crowded ? "above" : "right";
        const at = side === "above" ? cx - r : cx + (side === "left" ? -r - 6 : r + 6);
        const [first, second] = side === "above" ? [cy - r - 17, cy - r - 5] : [cy - 2, cy + 11];
        const anchor = side === "left" ? "end" : "start";
        return (
          <g key={run.model}>
            <circle cx={cx} cy={cy} r={r} fill={look.fill === "transparent" ? PLATE : look.fill} stroke={look.stroke} strokeDasharray={look.dash} />
            <text x={at} y={first} className="mono" fontSize="10" fill={look.strong ? SAGE : INK} textAnchor={anchor} fontWeight={look.strong ? 700 : 500}>
              {models[run.model].name}
              <tspan fill={MUTED} fontWeight={400}>
                {" · "}
                {models[run.model].base}
              </tspan>
            </text>
            <text x={at} y={second} className="mono" fontSize="9" fill={MUTED} textAnchor={anchor}>
              {Math.round(run.latencyMs)} ms · {run.positionErrorMm.toFixed(2)} mm · {(run.overall.rate * 100).toFixed(1)}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 图 4：版本阶梯，横轴是 2026 年 11 月到 2027 年 12 月。 */
function Ladder({ r }: { r: Report }) {
  const W = 960;
  const H = 170;
  const [left, right, axis] = [40, 30, 104];
  const x = (month: number) => left + (month / 13) * (W - left - right);
  const months = r.ladder.months;
  const ladder = useCopy(LADDER);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible max-md:min-w-[760px]">
      <text x="0" y="16" fontSize="14.5" fontWeight={400} fill={INK}>
        {r.ladder.title}
      </text>
      <text x={W} y="16" className="mono" fontSize="9.5" fill={MUTED} textAnchor="end">
        {r.ladder.range}
      </text>
      <line x1={left - 10} x2={W - right + 10} y1={axis} y2={axis} stroke={BODY} />
      {months.map((name, n) => (
        <g key={n}>
          <line x1={x(n)} x2={x(n)} y1={axis - 4} y2={axis + 4} stroke={MUTED} />
          <text x={x(n)} y={axis + 22} className="mono" fontSize="9" fill={MUTED} textAnchor="middle">
            {name}
          </text>
        </g>
      ))}
      <text x={x(1)} y={axis + 38} className="mono" fontSize="9" fill={FAINT} textAnchor="middle">
        2026
      </text>
      <text x={x(2)} y={axis + 38} className="mono" fontSize="9" fill={FAINT} textAnchor="middle">
        2027
      </text>
      {ladder.map((step) => (
        <g key={step.version}>
          <text x={x(step.month)} y={axis - 42} className="mono" fontSize="12" fontWeight="700" fill={step.done ? SAGE : INK} textAnchor="middle">
            {step.version}
          </text>
          <text x={x(step.month)} y={axis - 26} fontSize="10" fill={step.done ? SAGE : BODY} textAnchor="middle">
            {step.gate}
          </text>
          {step.pending && <circle cx={x(step.month)} cy={axis} r="9" fill="none" stroke={INK} />}
          <circle cx={x(step.month)} cy={axis} r="5.5" fill={step.done ? SAGE : PLATE} stroke={step.done ? SAGE : INK} strokeWidth="1.3" />
        </g>
      ))}
    </svg>
  );
}
