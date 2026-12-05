import { GITHUB } from "./company";
import type { Text } from "./i18n";

/**
 * ASTERDOCK SPACE 开源计划：为什么开源、怎么开源，以及两个项目各是什么。
 * 截图取自内部版本的界面（AsterStudio 内部名 AsterWorm Studio，AsterLab 内部名 WormLab），放在 public/shots/。
 * 中英成对（见 lib/i18n.ts），英文与仓库 README.md 的说法一致：黑暗森林，「we are lighting the first fire」。
 */

/** 这一段的标题与零碎的字 */
export const OPEN = {
  kicker: { zh: "Open Source · Asterdock Space 开源计划", en: "Open Source · The Asterdock Space Program" },
  title: { zh: "黑暗森林里，\n{我们先点亮一盏灯}", en: "In a dark forest,\n{we are lighting}\n{the first fire}" },
  pending: { zh: "仓库筹备中 · 即将开放", en: "Repository in preparation · Opening soon" },
  soon: { zh: "即将开放", en: "Opening soon" },
  enlarge: { zh: (name: string) => `放大：${name}`, en: (name: string) => `Enlarge: ${name}` },
  close: { zh: "关闭", en: "Close" },
  footnote: { zh: "界面截图取自内部版本（AsterStudio 内部名 AsterWorm Studio，AsterLab 内部名 WormLab）；全部数据来自仿真。", en: "Screenshots come from an internal build with a Chinese interface (AsterStudio is internally AsterWorm Studio, AsterLab is WormLab). All data comes from simulation." },
};

export const MANIFESTO = [
  {
    zh: "太空具身智能今天像一片黑暗森林：每支团队各自搭仿真、各自采数据、各自定评测口径，成果互不可见，也无从比较。同样的坑被一遍遍踩过，行业却没有因此走得更快。",
    en: "Embodied AI in space is a dark forest today. Every team builds its own simulation, collects its own data and sets its own yardstick, with results no one else can see or compare. The same pitfalls are found over and over, and the field moves no faster for it.",
  },
  {
    zh: "ASTERDOCK SPACE 开源计划把我们的仿真与控制、训练与评测、运控与数据工具，连同评测口径和失败案例，分批交到社区手里。让物理 AI 机器人成为太空的劳动力——这件事不该、也不可能由一家公司独自完成。",
    en: "The ASTERDOCK SPACE open-source program hands our tools for simulation and control, training and evaluation, operations and data to the community in stages, together with our evaluation protocol and our failure cases. Making physical-AI robots the workforce of space is not a job one company should do alone, nor one it could.",
  },
];

/** 开源的三条做法 */
export const PLEDGES = [
  { name: { zh: "工具开放", en: "Open tools" }, about: { zh: "仿真器、分层控制器与训练平台以宽松许可开源：能跑、能改，能接上自己的机器人、场景与模型。", en: "The simulator, the layered controller and the training platform are open source under a permissive license: run them, change them, plug in your own robots, scenes and models." } },
  { name: { zh: "口径开放", en: "Open evaluation" }, about: { zh: "评测的布置类别、随机种子与指标先于结果定稿并公开；成绩连同置信区间与已知缺陷一起发布。", en: "Layout categories, random seeds and metrics are fixed and published before the results; scores are released with their confidence intervals and known flaws." } },
  { name: { zh: "失败开放", en: "Open failures" }, about: { zh: "失败的每一局都可回放、可归因、可回流成训练数据。难点与失败案例和成绩一样，摆在明处。", en: "Every failed trial can be replayed, traced to a cause and fed back as training data. Hard cases and failures sit in plain view, just like the scores." } },
];

export type Shot = { image: string; name: Text; about: Text };

export type Project = {
  mark: string;
  role: Text;
  /** 仓库地址；还没有公开的为空 */
  repo: string | null;
  status: Text;
  about: Text;
  features: Text[];
  shots: Shot[];
};

export const PROJECTS: Project[] = [
  {
    mark: "AsterStudio",
    role: { zh: "训练、评测与运控平台", en: "Training, evaluation and mission operations" },
    repo: `${GITHUB}/AsterStudio`,
    status: { zh: "已开放 · 官网先行，平台各页分批开放", en: "Open · Website first, platform pages opening in stages" },
    about: { zh: "围绕仿真器的网页平台：排队训练与评测，逐局检查失败并回流成数据，回放每一条片段，在星地链路上演练任务。本站的源码也在这个仓库里。", en: "A web platform built around the simulator: queue training and evaluation, inspect failures trial by trial and feed them back as data, replay every episode, and rehearse missions over the space–ground link. This website's source lives in the same repository." },
    features: [
      { zh: "训练队列与监控", en: "Training queue and monitoring" },
      { zh: "闭环评测与配对对照", en: "Closed-loop evaluation with paired comparison" },
      { zh: "难点、失败池与错题回流", en: "Hard cases, failure pool and failure mining" },
      { zh: "片段录制与回放", en: "Episode recording and replay" },
      { zh: "六层架构立体页", en: "3D six-layer architecture page" },
      { zh: "星地运控演练", en: "Space–ground mission rehearsal" },
      { zh: "遥操作示教", en: "Teleoperated demonstrations" },
      { zh: "锚点标定", en: "Anchor calibration" },
    ],
    shots: [
      { image: "/shots/view-closeup.jpg", name: { zh: "可视化回放", en: "Replay" }, about: { zh: "关节力矩环、对接通道与末端相机共用一条时间轴，每一帧都能追到原因。", en: "Joint-torque rings, the docking corridor and the end-effector camera share one timeline; every frame can be traced to its cause." } },
      { image: "/shots/mission-preview.jpg", name: { zh: "预演与幽灵臂", en: "Rehearsal and the ghost arm" }, about: { zh: "剧本先在地面预演，四项逐一判越限，通过才能签发；幽灵臂叠在实测上。", en: "Every script is rehearsed on the ground first and checked against four limits; only a pass can be signed off. The ghost arm lies over the measured poses." } },
      { image: "/shots/mission-landsat.jpg", name: { zh: "星地运控", en: "Mission operations" }, about: { zh: "隔着时延与测控盲区指挥，地面所见始终标明落后星上多少。", en: "Commanding across latency and coverage gaps, the ground view always shows how far it lags the spacecraft." } },
      { image: "/shots/view-transfer.jpg", name: { zh: "换支撑", en: "Support handover" }, about: { zh: "夹紧、承载确认、释放，三步都在画面里。", en: "Clamp, confirm load, release: every step on screen." } },
      { image: "/shots/studio-teleop.jpg", name: { zh: "6D 鼠标遥操作", en: "6D-mouse teleoperation" }, about: { zh: "空间鼠标、键盘或三维手柄带动活动端，一键录制示范。", en: "A space mouse, keyboard or on-screen 3D handle drives the active end; one click records a demonstration." } },
      { image: "/shots/studio-architecture.jpg", name: { zh: "六层架构", en: "Six-layer architecture" }, about: { zh: "六块层板悬在一次真实运行上方，层间流动的是那一刻的数据。", en: "Six layer plates float over a real run, that moment's data flowing between them." } },
    ],
  },
  {
    mark: "AsterLab",
    role: { zh: "仿真、分层控制与数据", en: "Simulation, layered control and data" },
    repo: `${GITHUB}/AsterLab`,
    status: { zh: "已开放 · 一代机与默认场景", en: "Open · First-generation robot and default scenes" },
    about: { zh: "七自由度尺蠖机器人的仿真控制台，物理由 MuJoCo 计算：末端逆解、碰撞检查、轨迹执行与支撑交接；其上是六层控制栈、技能与任务编排、示范生成与数据集导出、策略服务与闭环评测。", en: "The simulation console for a seven-degree-of-freedom inchworm robot, with physics computed by MuJoCo: end-effector inverse kinematics, collision checks, trajectory execution and support handover. On top sit the six-layer control stack, skill and task orchestration, demonstration generation and dataset export, policy serving and closed-loop evaluation." },
    features: [
      { zh: "自由漂浮基座动力学", en: "Free-floating base dynamics" },
      { zh: "七轴逆解与无碰撞规划", en: "Seven-axis IK and collision-free planning" },
      { zh: "安全壳与意图接口", en: "Safety envelope and intent interface" },
      { zh: "技能与任务编排", en: "Skill and task orchestration" },
      { zh: "示范生成与 LeRobot 导出", en: "Demonstration generation and LeRobot export" },
      { zh: "策略服务与闭环评测", en: "Policy serving and closed-loop evaluation" },
      { zh: "带误差实验台的锚点标定", en: "Anchor calibration on off-spec test benches" },
    ],
    shots: [
      { image: "/shots/orbit-sunrise.jpg", name: { zh: "在轨对接", en: "Docking in orbit" }, about: { zh: "Landsat 8 星体表面，晨昏线上的一次对接。", en: "On the surface of Landsat 8, a docking at the terminator." } },
      { image: "/shots/scene-lunar-rover.jpg", name: { zh: "月面作业", en: "On the Moon" }, about: { zh: "月面六分之一重力下，玉兔号车体上的锚点行走与路径回溯。", en: "In one-sixth lunar gravity, walking from anchor to anchor on the Yutu rover and retracing the path." } },
      { image: "/shots/scene-solar-wing.jpg", name: { zh: "技能与任务", en: "Skills and tasks" }, about: { zh: "太阳翼卡滞时取工具、辅助展开、放回工具，技能排成任务执行。", en: "When a solar array jams: fetch a tool, help it deploy, stow the tool. Skills chained into a task." } },
      { image: "/shots/lab-free-floating.jpg", name: { zh: "自由漂浮基座", en: "Free-floating base" }, about: { zh: "基座自由漂浮时按少扰动取姿态，实时监测角动量与基座偏移。", en: "With the base floating free, postures are chosen to disturb it least, and angular momentum and base drift are monitored live." } },
    ],
  },
];
