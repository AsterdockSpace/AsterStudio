import { GITHUB } from "./company";

/**
 * ASTERDOCK SPACE 开源计划：为什么开源、怎么开源，以及两个项目各是什么。
 * 截图取自内部版本的界面（AsterStudio 内部名 AsterWorm Studio，AsterLab 内部名 WormLab），放在 public/shots/。
 */

export const MANIFESTO = [
  "太空具身智能今天像一片黑暗森林：每支团队各自搭仿真、各自采数据、各自定评测口径，成果互不可见，也无从比较。同样的坑被一遍遍踩过，行业却没有因此走得更快。",
  "ASTERDOCK SPACE 开源计划把我们的仿真与控制、训练与评测、运控与数据工具，连同评测口径和失败案例，分批交到社区手里。让物理 AI 机器人成为太空的劳动力——这件事不该、也不可能由一家公司独自完成。",
];

/** 开源的三条做法 */
export const PLEDGES = [
  { name: "工具开放", about: "仿真器、分层控制器与训练平台以宽松许可开源：能跑、能改，能接上自己的机器人、场景与模型。" },
  { name: "口径开放", about: "评测的布置类别、随机种子与指标先于结果定稿并公开；成绩连同置信区间与已知缺陷一起发布。" },
  { name: "失败开放", about: "失败的每一局都可回放、可归因、可回流成训练数据。难点与失败案例和成绩一样，摆在明处。" },
];

export type Shot = { image: string; name: string; about: string };

export type Project = {
  mark: string;
  role: string;
  /** 仓库地址；还没有公开的为空 */
  repo: string | null;
  status: string;
  about: string;
  features: string[];
  shots: Shot[];
};

export const PROJECTS: Project[] = [
  {
    mark: "AsterStudio",
    role: "训练、评测与运控平台",
    repo: `${GITHUB}/AsterStudio`,
    status: "已开放 · 官网先行，平台各页分批开放",
    about: "围绕仿真器的网页平台：排队训练与评测，逐局检查失败并回流成数据，回放每一条片段，在星地链路上演练任务。本站的源码也在这个仓库里。",
    features: ["训练队列与监控", "闭环评测与配对对照", "难点、失败池与错题回流", "片段录制与回放", "六层架构立体页", "星地运控演练", "遥操作示教", "锚点标定"],
    shots: [
      { image: "/shots/view-closeup.jpg", name: "可视化回放", about: "关节力矩环、对接通道与末端相机共用一条时间轴，每一帧都能追到原因。" },
      { image: "/shots/mission-preview.jpg", name: "预演与幽灵臂", about: "剧本先在地面预演，四项逐一判越限，通过才能签发；幽灵臂叠在实测上。" },
      { image: "/shots/mission-landsat.jpg", name: "星地运控", about: "隔着时延与测控盲区指挥，地面所见始终标明落后星上多少。" },
      { image: "/shots/view-transfer.jpg", name: "换支撑", about: "夹紧、承载确认、释放，三步都在画面里。" },
      { image: "/shots/studio-teleop.jpg", name: "6D 鼠标遥操作", about: "空间鼠标、键盘或三维手柄带动活动端，一键录制示范。" },
      { image: "/shots/studio-architecture.jpg", name: "六层架构", about: "六块层板悬在一次真实运行上方，层间流动的是那一刻的数据。" },
    ],
  },
  {
    mark: "AsterLab",
    role: "仿真、分层控制与数据",
    repo: `${GITHUB}/AsterLab`,
    status: "已开放 · 一代机与默认场景",
    about: "七自由度尺蠖机器人的仿真控制台，物理由 MuJoCo 计算：末端逆解、碰撞检查、轨迹执行与支撑交接；其上是六层控制栈、技能与任务编排、示范生成与数据集导出、策略服务与闭环评测。",
    features: ["自由漂浮基座动力学", "七轴逆解与无碰撞规划", "安全壳与意图接口", "技能与任务编排", "示范生成与 LeRobot 导出", "策略服务与闭环评测", "带误差实验台的锚点标定"],
    shots: [
      { image: "/shots/orbit-sunrise.jpg", name: "在轨对接", about: "Landsat 8 星体表面，晨昏线上的一次对接。" },
      { image: "/shots/scene-lunar-rover.jpg", name: "月面作业", about: "月面六分之一重力下，玉兔号车体上的锚点行走与路径回溯。" },
      { image: "/shots/scene-solar-wing.jpg", name: "技能与任务", about: "太阳翼卡滞时取工具、辅助展开、放回工具，技能排成任务执行。" },
      { image: "/shots/lab-free-floating.jpg", name: "自由漂浮基座", about: "基座自由漂浮时按少扰动取姿态，实时监测角动量与基座偏移。" },
    ],
  },
];
