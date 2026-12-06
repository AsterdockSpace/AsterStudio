import type { Text } from "./i18n";

/**
 * 页面上用到的公司、产品与开源计划的文字。改动这里的内容，页面各段随之变化。
 *
 * 文字都写成中英成对的 `{ zh, en }`（见 lib/i18n.ts），两种语言改一处时另一处一并改。英文不是逐字翻译：
 * 数字、单位与名称照原样，不添中文里没有的说法；中文注明「仅在仿真里」或已知缺陷的地方，英文同样写明。
 * 用语与仓库的英文 README 一致（局 → trial，安全壳 / 安全包络 → safety envelope）。
 * 标题里的轻量标记（由 home/kit.tsx 的 Rich 画出）：`\n` 换行，`|` 只在宽屏换行，`{…}` 空心字，`[…]` 高光字，`*…*` 加粗。
 */

/** 开源仓库所在的 GitHub 账号或组织；仓库迁移时只改这一处与 README 里的链接。 */
export const GITHUB = "https://github.com/AsterdockSpace";
export const CONTACT = "contact@asterdock.com";
export const LEGAL_NAME = { zh: "星坞空间（北京）科技有限公司", en: "Asterdock Space (星坞空间（北京）科技有限公司)" };

/** 标签页标题。index.html 里写死的是中文，进页面后按语言换。 */
export const SITE_TITLE = { zh: "星坞空间 ASTERDOCK", en: "Asterdock Space" };

/** 页内各段的名字：顶栏、手机菜单、右侧的分段指示器与页脚都用这一份，次序由 Home 定 */
export const NAV = {
  top: { zh: "首屏", en: "Top" },
  dream: { zh: "愿景", en: "Vision" },
  dock: { zh: "星坞", en: "Dock" },
  robot: { zh: "产品", en: "Product" },
  simulation: { zh: "仿真", en: "Simulation" },
  models: { zh: "模型", en: "Models" },
  strategy: { zh: "战略", en: "Strategy" },
  ecosystem: { zh: "生态", en: "Ecosystem" },
  opensource: { zh: "开源", en: "Open Source" },
} satisfies Record<string, Text>;

/**
 * 官网的四个二级页面，顶栏里列的就是这四个（首页各段的名字不进顶栏，在右侧的分段指示器里）：
 * AsterWorm（模型的报告）、AsterStudio 与 AsterLab（两个产品的介绍）、开源计划。`id` 也是地址里的那一段（各有一个入口 <id>/index.html）。
 */
export const PAGES = [
  { id: "asterworm", name: { zh: "AsterWorm", en: "AsterWorm" } },
  { id: "asterstudio", name: { zh: "AsterStudio", en: "AsterStudio" } },
  { id: "asterlab", name: { zh: "AsterLab", en: "AsterLab" } },
  { id: "opensource", name: { zh: "开源计划", en: "Open Source" } },
] as const;
export type PageId = (typeof PAGES)[number]["id"];

/** AsterWorm 页的题头：模型家族的名字与一句主张；`top` 与 `report` 是右侧分段指示器上两段的名字 */
export const WORM = {
  kicker: { zh: "AsterWorm · 太空物理 AI", en: "AsterWorm · Physical AI for Space" },
  motto: { zh: "在没有重力、也没有地基的地方，\n{学会触碰、对准与托付重量}", en: "Where there is no gravity and no ground,\n{learning to touch, to align, and to entrust its weight}" },
  top: { zh: "题头", en: "Top" },
  report: { zh: "模型报告", en: "Report" },
};

/** 顶栏、手机菜单、分段指示器与页脚里的字 */
export const CHROME = {
  home: { zh: "星坞空间 ASTERDOCK", en: "Asterdock Space" },
  open: { zh: "开源", en: "Open source" },
  contact: { zh: "联系我们", en: "Contact" },
  language: { zh: "语言", en: "Language" },
  enter: { zh: "全屏展示", en: "Full screen" },
  exit: { zh: "退出全屏", en: "Exit full screen" },
  exitTip: { zh: "退出全屏（Esc）", en: "Exit full screen (Esc)" },
  menu: { zh: "导航", en: "Navigation" },
  openMenu: { zh: "打开导航", en: "Open navigation" },
  closeMenu: { zh: "关闭导航", en: "Close navigation" },
  sections: { zh: "页内分段", en: "Sections" },
  previous: { zh: "上一个画面", en: "Previous view" },
  next: { zh: "下一个画面", en: "Next view" },
  places: { zh: "北京 · 华南", en: "Beijing · South China" },
  /** 顶栏右侧的背景音乐开关 */
  play: { zh: "播放背景音乐", en: "Play background music" },
  mute: { zh: "关闭背景音乐", en: "Stop background music" },
  /** 首屏副标题下面那枚引导按钮上的字；音乐打开后按钮消失 */
  invite: { zh: "开启背景音乐", en: "Turn on the music" },
  /** 页脚里背景音乐署名前面的几个字（曲名、作者、许可见 home/Bgm 的 BgmCredit） */
  music: { zh: "背景音乐：", en: "Music: " },
  /** 二级页面上回首页的入口，以及顶栏里那一组页面链接的读屏名称 */
  back: { zh: "返回首页", en: "Back to home" },
  pages: { zh: "页面", en: "Pages" },
  top: { zh: "页首", en: "Top" },
  /** 页脚里的一句：网站标题连成一句 */
  motto: { zh: "成为星际文明的第一块基石。", en: "The first cornerstone of an interstellar civilization." },
};

/** 段与段之间滑过的三句空心大字：一句大字，下面一行小字写另一种语言 */
export const DRIFTS = {
  foothold: { text: { zh: "立足于无垠之处", en: "A foothold in the boundless" }, sub: { zh: "A foothold in the boundless", en: "立足于无垠之处" } },
  moon: { text: { zh: "Fly Me to the Moon", en: "Fly Me to the Moon" }, sub: { zh: "", en: "" } },
  together: { text: { zh: "星海辽阔，我们并非独行", en: "Space is vast, and we are not going alone" }, sub: { zh: "Not alone among the stars", en: "星海辽阔，我们并非独行" } },
};

/** 几个名称各指什么。公司是星坞空间 ASTERDOCK，模型系列是 AsterWorm，开源的仿真与控制是 AsterLab，训练、评测与运控平台是 AsterStudio。 */
export const BRANDS = [
  { id: "robot", mark: "ASTERDOCK", name: { zh: "星坞空间", en: "Asterdock Space" }, role: { zh: "轨道与月面空间机器人", en: "Robots for orbit and the Moon" }, about: { zh: "让航天器在入轨之后，依然可以被检修、被升级、被延续。", en: "So that a spacecraft, once in orbit, can still be serviced, upgraded and kept going." } },
  { id: "models", mark: "ASTERWORM", name: { zh: "星尺", en: "Model family" }, role: { zh: "太空物理 AI", en: "Physical AI for space" }, about: { zh: "在没有重力、也没有地基的地方，学会触碰、对准与托付重量。", en: "Where there is no gravity and no ground, learning to touch, to align, and to entrust its weight." } },
  { id: "simulation", mark: "ASTERLAB", name: { zh: "开源仿真与控制", en: "Open-source engine" }, role: { zh: "仿真与控制", en: "Simulation and control" }, about: { zh: "每一个在轨动作，都先在这里被演算、被推翻、再被确认。", en: "Every move in orbit is worked out here first, overturned, then confirmed." } },
] as const;

/** 页脚里另列的一项：开源的训练、评测与运控平台。 */
export const STUDIO = { id: "opensource", mark: "ASTERSTUDIO", name: { zh: "开源平台", en: "Open-source platform" }, role: { zh: "训练、评测与运控", en: "Training, evaluation and operations" } } as const;

/** 首屏：小标、网站标题（两行，第二行是高光字）与副标题。英文的「人类命运共同体」不照字面译，写作人类共同的未来。 */
export const HERO = {
  kicker: { zh: "星坞空间 · Asterdock Space", en: "Asterdock Space · 星坞空间" },
  title: { zh: ["成为星际文明的", "第一块基石"], en: ["The first cornerstone", "of an interstellar civilization"] },
  subtitle: { zh: "为了人类命运共同体未来的深空探索，提供持续、可复用的先进太空服务", en: "Sustained, reusable space services for humanity's shared future in deep space." },
};

/** 序章：七十年的出发，到我们的愿景。 */
export const PROLOGUE = {
  kicker: { zh: "00 · The Dream", en: "00 · The Dream" },
  title: { zh: "永不停止的\n{深空之梦}", en: "The endless\n{dream of deep space}" },
  body: {
    zh: "从第一颗人造卫星划破夜空，到足迹印上月球静海，再到飞行器飞掠火星、驶向星际——七十年来，人类仰望的同一片深空，从未辜负每一次出发。每一代人都把前人的想象，变成下一程的起点。",
    en: "From the first satellite cutting across the night sky, to footprints in the Sea of Tranquility, to spacecraft flying past Mars and on toward the stars: for seventy years, the same deep sky has never failed those who set out for it. Each generation turns the imagination of the last into the starting point of the next.",
  },
  visionKicker: { zh: "Our Vision · 终极愿景", en: "Our Vision" },
  /** 愿景：画面上的写法（带空心字与换行），与读屏念的整句 */
  vision: { zh: "成为人类探索深空的{前哨站}，\n建立能维修、能建造、能转运的太空门户。", en: "To be humanity's {outpost} in deep space,|a gateway that can repair, build and ferry." },
  visionSpoken: { zh: "成为人类探索深空的前哨站，建立能维修、能建造、能转运的太空门户。", en: "To be humanity's outpost in deep space: a gateway that can repair, build and ferry." },
};
export const MILESTONES = [
  { year: "1957", image: "/media/dream-1957.jpg", name: { zh: "第一个太空飞行器", en: "The first spacecraft" }, about: { zh: "斯普特尼克一号入轨，人类的第一个太空造物。", en: "Sputnik 1 reaches orbit, the first thing humanity ever placed in space." } },
  { year: "1961", image: "/media/dream-1961.jpg", name: { zh: "第一次载人航天", en: "The first human in space" }, about: { zh: "加加林环绕地球 108 分钟，人类亲眼看见了地球的全貌。", en: "Gagarin circles the Earth in 108 minutes, and human eyes see the whole planet for the first time." } },
  { year: "1965", image: "/media/dream-1965.jpg", name: { zh: "第一次抵达火星", en: "The first to reach Mars" }, about: { zh: "水手四号飞掠火星传回首批照片，来自地球的飞行器开始走向深空。", en: "Mariner 4 flies past Mars and sends back the first pictures; spacecraft from Earth begin heading into deep space." } },
  { year: "1969", image: "/media/dream-1969.jpg", name: { zh: "第一次登月", en: "The first Moon landing" }, about: { zh: "阿姆斯特朗踏上静海，38 万公里第一次被脚步丈量。", en: "Armstrong steps onto the Sea of Tranquility, and 380,000 km are measured in footsteps for the first time." } },
  // 我们自己的一步：图是锚点一号在轨构型的渲染
  { year: "2027", image: "/media/anchor-one.jpg", name: { zh: "第一个星坞机器人进入太空", en: "The first Asterdock robot in space" }, about: { zh: "锚点一号随首飞入轨，在航天器表面迈出星坞的第一步。", en: "Anchor One reaches orbit on a first flight and takes Asterdock's first step on a spacecraft's surface." }, ours: true },
  { year: "2035+", image: "/media/dream-2035.jpg", name: { zh: "抵达星海彼岸", en: "To the far shore of the stars" }, about: { zh: "重返月球、走向火星、寻找第二个地球——我们永远在出发路上。", en: "Back to the Moon, on to Mars, in search of a second Earth: we are always setting out." }, ours: true },
] as { year: string; image: string; name: Text; about: Text; ours?: boolean }[];

/** 我们是谁：船坞的比喻与业务范围。 */
export const DOCKYARD = {
  kicker: { zh: "Who We Are · 星坞空间", en: "Who We Are · Asterdock Space" },
  title: { zh: "人类走向深空的\n{太空船坞}", en: "A {dockyard in space}|on the road to deep space" },
  lines: [
    {
      zh: "大航海时代，船坞让远洋成为可能：船在那里修补、建造、补给，再驶向更远的海。大航天时代，同样需要这样一座港口。",
      en: "In the Age of Sail, dockyards made ocean voyages possible: ships were repaired, built and resupplied there, then sailed for farther seas. The age of spaceflight needs a harbor like that too.",
    },
    {
      zh: "今天的航天器，入轨即是告别——再没有人能为它拧紧一颗螺钉、换下一块电池。一次出舱，要调动整支航天员团队与地面系统，还要直面撞击、辐射与失压。",
      en: "Today, reaching orbit means goodbye: no one will ever tighten a screw or swap a battery on that spacecraft again. A single spacewalk calls on a whole astronaut team and the ground systems behind it, and still means facing impacts, radiation and depressurization.",
    },
    {
      zh: "星坞空间研制在轨道与月面上工作的空间机器人。它们在微重力、真空、强辐射、极端温差与通信时延之中，独自完成巡检、维护、装配、采样与建造。先造出港口里的工人，再由它们建起港口。",
      en: "Asterdock Space develops robots that work in orbit and on the Moon. Through microgravity, vacuum, hard radiation, extreme temperature swings and communication delay, they inspect, maintain, assemble, sample and build on their own. First we build the harbor's workers; then they build the harbor.",
    },
  ],
};

/** 维护、建造、转运三项能力。配图是在轨实拍的场景照片（NASA 公有领域，出处见 public/SOURCES.md）；`tag` 是卡片上的小标。 */
export const CRAFT = [
  { tag: { zh: "Inspect · Maintain", en: "Maintain" }, image: "/media/craft-service.jpg", position: "58% 35%", name: { zh: "巡检与维护", en: "Inspection and maintenance" }, about: { zh: "沿航天器表面行走巡检，旋拧紧固件、插拔电连接器、热插拔更换功能模块，为在轨资产延寿。", en: "Walking a spacecraft's surface to inspect it, turning fasteners, mating electrical connectors and hot-swapping functional modules, to extend the life of assets in orbit." } },
  { tag: { zh: "Assemble · Build", en: "Build" }, image: "/media/craft-assembly.jpg", position: "35% 50%", name: { zh: "装配与建造", en: "Assembly and construction" }, about: { zh: "在轨装配载荷，把入轨后的结构拼装为空间桁架；在月面整备地表、装配构件，以月壤就地建造。", en: "Assembling payloads in orbit and joining structures already up there into space trusses; on the Moon, preparing the ground, assembling components and building in place with regolith." } },
  { tag: { zh: "Transfer · Relay", en: "Ferry" }, image: "/media/craft-transit.jpg", position: "45% 45%", name: { zh: "转运与中继", en: "Transfer and relay" }, about: { zh: "多轨道服务节点与月轨星坞，承担跨轨运输、往返中转与通信中继。", en: "Service nodes across several orbits and a dock in lunar orbit, handling transport between orbits, round trips and communications relay." } },
];

/** 为什么是机器人，与在轨和月面作业的五道难题。 */
export const FRONTIER = {
  kicker: { zh: "Why Robots · 无人之境", en: "Why Robots" },
  title: { zh: "人无法久留之处，\n{交给不知疲倦的手}", en: "Where no one can stay,\n{hands that never tire}" },
  body: {
    zh: "轨道与月面从来不是为人类准备的。真空、辐射、温差与漫长的通信时延，让每一次人工作业都昂贵而危险——这些地方，需要能独自工作的机器。",
    en: "Orbit and the Moon were never made for people. Vacuum, radiation, temperature extremes and long communication delays make every crewed task costly and dangerous. These places need machines that can work on their own.",
  },
  photo: { zh: "航天员出舱作业", en: "An astronaut working outside a spacecraft" },
  caption: { zh: "Extravehicular Activity · 舱外作业", en: "Extravehicular Activity" },
};
export const CHALLENGES = [
  { name: { zh: "人员成本与作业安全", en: "Crew cost and safety" }, about: { zh: "出舱占用航天员与地面资源，面对撞击、辐射与减压；载人月面任务还要防范跌倒与月尘暴露。", en: "Spacewalks tie up astronauts and ground resources and face impacts, radiation and depressurization; crewed lunar missions must also guard against falls and dust exposure." } },
  { name: { zh: "真实作业数据稀缺", en: "Scarce real-world data" }, about: { zh: "在轨缺少微重力下的视触觉与故障数据，月面缺少真实月壤的接触与通行数据。", en: "In orbit there is little visual, tactile or failure data from microgravity; on the Moon, little contact or traversal data from real regolith." } },
  { name: { zh: "时延、窗口与信号", en: "Latency, windows and signal" }, about: { zh: "测控弧段限制指令与回传的时段；月面地形遮挡可能失联，地月时延限制实时遥操作。", en: "Ground-station passes limit when commands go up and data comes down; lunar terrain can block the link, and Earth–Moon delay limits real-time teleoperation." } },
  { name: { zh: "热真空与辐照", en: "Thermal vacuum and radiation" }, about: { zh: "真空与周期性热循环，日照区与阴影区之间的巨大温差，辐照对元器件的持续损伤。", en: "Vacuum and repeated thermal cycling, huge temperature swings between sunlight and shadow, and steady radiation damage to electronics." } },
  { name: { zh: "接口洁净度与月尘", en: "Clean interfaces and lunar dust" }, about: { zh: "舱外精细操作要求接口洁净；月尘附着并磨损关节与密封件，污染光学与散热表面。", en: "Fine work outside a spacecraft needs clean interfaces; lunar dust clings to joints and seals, wears them down and fouls optical and radiator surfaces." } },
];

/** 第一代产品「锚点一号」（暂定名）：整幅画面上的字，与它已学会的作业。 */
export const ROBOT = {
  kicker: { zh: "第一代产品 · 轨—月两用智能刚性机械臂", en: "First Product · A Rigid, Intelligent Arm for Orbit and the Moon" },
  title: { zh: "锚点[一号]", en: "Anchor [One]" },
  body: {
    zh: "随卫星入轨，在星上常驻值守；同一套机构与控制，也将踏上月面。七个正交旋转关节，两端各一副锁紧机构——它以尺蠖的步态，丈量航天器的每一寸表面。",
    en: "It rides a satellite into orbit and stays aboard on watch; the same mechanism and control will also go to the Moon. Seven orthogonal revolute joints and a locking mechanism at each end: with an inchworm's gait, it measures every inch of a spacecraft's surface.",
  },
  photo: { zh: "锚点一号在轨工作构型", en: "Anchor One in its working configuration in orbit" },
  sensing: { zh: "多模态感知", en: "Multimodal sensing" },
  skillsKicker: { zh: "Capabilities · 作业能力", en: "Capabilities" },
  skillsTitle: { zh: "它已习得\n{在空间行走}", en: "It has learned\n{to walk in space}" },
  caption: { zh: "AsterLab 仿真录像 · 二代机在 Landsat 8 星体表面行走 · 公开航天器模型，锚点为示意布设", en: "AsterLab simulation recording · The second-generation arm walking on Landsat 8 · Public spacecraft model, anchors placed for illustration" },
};

/** 锚点一号的工程设计指标。 */
export const PAYLOAD = [
  [{ zh: "工作臂展", en: "Reach" }, "0.5 m"],
  [{ zh: "整机质量", en: "Total mass" }, "4.7 kg"],
  [{ zh: "末端重复定位精度", en: "End-effector repeatability" }, "±1 mm"],
  [{ zh: "关节峰值输出力矩", en: "Peak joint torque" }, "150 N·m"],
  [{ zh: "环境适应性", en: "Operating temperature" }, { zh: "−55 至 +160 ℃", en: "−55 to +160 ℃" }],
] as [Text, string | Text][];
export const ABILITIES = [
  { zh: "跨平面自主爬行转位", en: "Autonomous crawling from face to face" },
  { zh: "阻抗柔顺接触", en: "Compliant contact under impedance control" },
  { zh: "紧固件精准旋拧", en: "Precise fastener turning" },
  { zh: "高可靠电连接器插拔", en: "Reliable mating of electrical connectors" },
  { zh: "功能模块与算力单元热插拔更换", en: "Hot-swapping functional modules and compute units" },
];
export const SENSING = { zh: "六维力／力矩 · 双目视觉 · 短波红外 · 结构光三维成像", en: "Six-axis force/torque · Stereo vision · Short-wave infrared · Structured-light 3D imaging" };

/** 仿真一段：铺满一屏的录像上叠的字 */
export const STAGE = {
  kicker: { zh: "AsterLab · 仿真控制台", en: "AsterLab · Simulation Console" },
  title: { zh: "每个动作\n{在这里演练}", en: "Every move,\n{rehearsed here}" },
  body: { zh: "逆解、碰撞检查、轨迹执行与支撑交接，逐帧演算，分毫可溯。", en: "Inverse kinematics, collision checks, trajectory execution and support handover, computed frame by frame and traceable to the millimeter." },
  readings: { time: { zh: "任务时间", en: "Mission time" }, phase: { zh: "控制器阶段", en: "Controller phase" }, clamp: { zh: "支撑端锁紧", en: "Support clamp" }, torque: { zh: "关节力矩峰值", en: "Peak joint torque" } },
  caption: { zh: "AsterLab 仿真录像 · 读数取自同一次运行 · 演示用的占位航天器", en: "AsterLab simulation recording · Readouts from the same run · Placeholder spacecraft for demonstration" },
};

/** 物理 AI 一段（报告版式）里的字。成绩与模型名在 lib/benchmark.ts，六层架构在 lib/layers.ts。 */
export const REPORT = {
  kicker: { zh: "AsterWorm · Milestone 0.0.3 · 太空物理 AI", en: "AsterWorm · Milestone 0.0.3 · Physical AI for Space" },
  title: { zh: "在群星与舱壁之间行走的物理智能", en: "Physical intelligence that walks between the stars and the hull" },
  lead: { zh: "七自由度尺蠖机器人的多模态接触模型系列。米级转移交给几何，最后 120 毫米交给视觉、深度与力觉——两者受同一层安全包络约束。", en: "A family of multimodal contact models for a seven-degree-of-freedom inchworm robot. Meter-scale transfers go to geometry; the last 120 millimeters go to vision, depth and force. Both answer to the same safety envelope." },
  contents: { zh: ["轨道之上的无根之境", "分层物理智能", "无辅助闭环评测", "通往 1.0"], en: ["Rootless in orbit", "Layered physical intelligence", "Unassisted closed-loop evaluation", "The road to 1.0"] },
  stats: {
    rate: { zh: "闭环成功率", en: "Closed-loop success" },
    error: { zh: "锁紧位置误差", en: "Lock position error" },
    latency: { zh: "单次推理", en: "Inference" },
    total: { zh: "累计闭环评测", en: "Closed-loop trials" },
    trials: { zh: "局", en: "trials" },
    averaged: { zh: "成功各局平均", en: "mean of successful trials" },
    measured: { zh: "RTX 4090 实测", en: "measured on RTX 4090" },
    formal: { zh: (n: number) => `${n} 次正式评测 · 关闭对接辅助`, en: (n: number) => `${n} formal evaluations · docking assist off` },
  },
  figure: { zh: (no: number) => `图 ${no}：`, en: (no: number) => `Figure ${no}. ` },
  rootless: {
    title: { zh: "轨道之上的无根之境", en: "Rootless in orbit" },
    body: { zh: "地面工业机械臂的一切控制假设，都建立在混凝土地基无穷大的转动惯量之上。进入轨道，这个前提就不复存在。", en: "Every control assumption behind an industrial arm on the ground rests on the effectively infinite inertia of a concrete floor. In orbit, that premise is gone." },
    constraints: [
      { title: { zh: "微重力下的动量与反力", en: "Momentum and reaction in microgravity" }, text: { zh: "一端锁在自由漂浮的航天器上，机械臂的每一次加速都会把反作用力矩注入星体；末端与导向锥的一次硬碰撞，就可能扰动姿态，激起太阳翼的低频振动。", en: "With one end locked to a free-floating spacecraft, every acceleration of the arm feeds a reaction torque into it. One hard knock between the end-effector and a guide cone can disturb its attitude and set the solar arrays into low-frequency vibration." } },
      { title: { zh: "晨昏线上的极端光比", en: "Extreme contrast at the terminator" }, text: { zh: "航天器每九十分钟经历一次昼夜。直射光在隔热组件与对接环上激起强烈眩光，背光一侧几乎全黑，单一视觉线索随时会丢失目标。", en: "A spacecraft passes through day and night every ninety minutes. Direct sunlight throws hard glare off insulation blankets and docking rings while the shadowed side goes almost black; any single visual cue can lose the target at any moment." } },
      { title: { zh: "热交变与结构漂移", en: "Thermal cycling and structural drift" }, text: { zh: "从 −55 ℃ 到 +160 ℃，舱壁热胀冷缩，关节阻尼随润滑脂黏度漂移。面对只有约 2 毫米径向裕度的锁紧接口，名义模型上的开环轨迹难以单独应对。", en: "From −55 ℃ to +160 ℃, hull panels expand and contract, and joint damping drifts with grease viscosity. Against a locking interface with only about 2 millimeters of radial margin, an open-loop trajectory on a nominal model cannot cope on its own." } },
    ],
    split: { zh: "所以我们把这件事拆开：*米级的大跨度转移交给确定性的几何规划，最后 120 毫米的接触对准交给融合视觉、深度与力觉的策略*，两者都受同一层安全包络约束。", en: "So we split the problem: *meter-scale transfers go to deterministic geometric planning, and contact alignment over the last 120 millimeters goes to a policy that fuses vision, depth and force*. Both answer to the same safety envelope." },
  },
  layered: {
    title: { zh: "分层物理智能：几何与策略的共生", en: "Layered physical intelligence: geometry and policy, working as one" },
    body: { zh: "试图用一张端到端网络接管从米级摆动到毫牛米级锁紧的全过程，既浪费样本，也给不出防碰撞的保证。AsterWorm 把控制分成六层，每一层守住一件事。", en: "Handing everything from meter-scale swings to millinewton-meter locking to one end-to-end network wastes samples and cannot guarantee against collisions. AsterWorm splits control into six layers, and each layer guards one thing." },
    caption: { zh: "六层控制栈与末端 120 mm 捕获漏斗。策略运行于独立进程，其动作经单一客户端逐帧转为控制意图提交安全壳——神经网络没有绕过 L1 的通道。", en: "The six-layer control stack and the 120 mm capture funnel at the end-effector. The policy runs in its own process; a single client turns each of its actions, frame by frame, into a control intent submitted to the safety envelope. The neural network has no path around L1." },
    figTitle: { zh: "六层控制栈（L5–L0）与 120 mm 视觉—力觉捕获漏斗", en: "Six-layer control stack (L5–L0) and the 120 mm vision–force capture funnel" },
    /** 图 1 右侧示意图下的四行注记；最后一行接着写锁紧误差的数 */
    funnel: { zh: "· 漏斗包络 ≤ 120 mm（L2 接管）", en: "· Funnel envelope ≤ 120 mm (L2 takes over)" },
    corridor: { zh: "· 轴向走廊 100 mm，只沿轴线进出", en: "· Axial corridor 100 mm, on-axis only" },
    depth: { zh: "· 深度分层 400 / 120 / 40 mm", en: "· Depth bands 400 / 120 / 40 mm" },
    error: { zh: (mm: string) => `· 锁紧误差 ${mm} mm（公差 ±2 mm）`, en: (mm: string) => `· Lock error ${mm} mm (tolerance ±2 mm)` },
  },
  benchmark: {
    title: { zh: "无辅助闭环评测", en: "Unassisted closed-loop evaluation" },
    body: { zh: "评测关闭对接辅助：未见锚点位姿、垂直舱壁、B 端支撑三类布置各 200 局。类别与指标在出结果之前定稿，不随模型表现调整。", en: "Evaluation runs with docking assist off: 200 trials in each of three layout categories, unseen anchor poses, a vertical wall and support on end B. Categories and metrics were fixed before any results came in, and are not adjusted to how the models perform." },
    caption: { zh: "无辅助闭环通过率。各模型取成绩最好的一次正式评测；细线为 95% 置信区间，绿色虚线为阶段准入线。", en: "Unassisted closed-loop success rate, best formal evaluation per model. Whiskers: 95% confidence intervals; green dashed line: the stage gate." },
    flaw: { zh: "垂直舱壁一类的布置有缺陷（锚点的随机偏移被起始站姿抵消），这一类与综合成绩偏高，修复后重测。", en: " The vertical-wall layout has a flaw (the anchor's random offset is canceled out by the starting stance), so this category and the aggregate read high; it will be re-run once fixed." },
    scatter: { zh: "推理延迟与锁紧位置误差。圆的大小是综合通过率；虚线为机械锁紧的 2 mm 径向公差，全部模型都在公差之内。", en: "Inference latency and lock position error. Circle size is the aggregate success rate; the dashed line is the 2 mm radial tolerance of the mechanical lock, and every model is within it." },
  },
  roadmap: {
    title: { zh: "通往 1.0", en: "The road to 1.0" },
    body: { zh: "0.0.3 证明的是流程走得通、迭代够快。从这里往后，每一级版本都有一个可以检验的出口条件，越不过就不升版本号；1.0 以真机上的闭环为界。", en: "0.0.3 proves that the pipeline works end to end and iterates fast enough. From here on, every version has an exit criterion that can be tested; until a model clears it, the version number does not move. 1.0 is defined by a closed loop on the real robot." },
    caption: { zh: "建议的版本节奏。双圈表示日期取决于真机接入的时间。", en: "Proposed version cadence. A double ring means the date depends on when the real robot comes online." },
  },
  /** 图里画的字 */
  bars: {
    title: { zh: "无辅助闭环通过率对比（assist_enabled = false）", en: "Unassisted closed-loop success rate (assist_enabled = false)" },
    sub: { zh: "NEW_POSITION · UNSEEN_SCENE (02_WALL) · SUPPORT_B · 每类 200 局 · 各模型取最好的一次正式评测", en: "NEW_POSITION · UNSEEN_SCENE (02_WALL) · SUPPORT_B · 200 TRIALS EACH · BEST FORMAL EVALUATION PER MODEL" },
    flagship: { zh: "（旗舰）", en: " (flagship)" },
    gate: { zh: "75% 阶段准入线", en: "75% stage gate" },
    count: { zh: "（200 局）", en: " · 200 trials" },
    flawed: { zh: " · 布置缺陷，偏高", en: " · flawed, reads high" },
    overall: { zh: "跨场景综合（600 局）", en: "All layouts · 600 trials" },
    overallFlawed: { zh: " · 含偏高一类", en: " · one reads high" },
  },
  scatterChart: {
    title: { zh: "推理延迟（ms）与锁紧位置误差（mm）谱系", en: "Inference latency (ms) against lock position error (mm)" },
    tolerance: { zh: "2.0 mm 机械锁紧公差上界", en: "2.0 mm mechanical lock tolerance" },
  },
  ladder: {
    title: { zh: "模型版本（建议节奏）", en: "Model versions (proposed cadence)" },
    range: { zh: "2026 年 11 月 — 2027 年 12 月", en: "Nov 2026 — Dec 2027" },
    months: { zh: ["11 月", "12 月", "1 月", "2 月", "3 月", "4 月", "5 月", "6 月", "7 月", "8 月", "9 月", "10 月", "11 月", "12 月"], en: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },
  },
};

/** 战略一段：作业疆域、月面与预研的标题。 */
export const STRATEGY = {
  domainsKicker: { zh: "Domains · 作业疆域", en: "Domains" },
  domainsTitle: { zh: "从近地轨道，{到月球南极}", en: "From low Earth orbit\n{to the lunar south pole}" },
  domainsBody: { zh: "机器人要去的地方，正是人去不了、也不该久留的地方。", en: "Robots are headed exactly where people cannot go, or should not stay." },
  moonTitle: { zh: "在月球南极，\n{规划第一条路}", en: "At the lunar south pole,\n{planning the first road}" },
  moonBody: {
    zh: "在月球南极的实测地形上，统一编排月面车、环月卫星与地面站：推算坡度、光照、通信视线与水冰潜势，规划路线与链路窗口，遇到新的障碍即时重规划。星壤的认知与柔顺操控，已在模拟星壤的实物铲挖中得到验证。",
    en: "On measured terrain at the lunar south pole, we coordinate rovers, lunar orbiters and ground stations: estimating slope, sunlight, line of sight and water-ice potential, planning routes and link windows, and replanning on the spot when a new obstacle appears. Regolith sensing and compliant manipulation have been verified by scooping simulated regolith on real hardware.",
  },
  reserveKicker: { zh: "Technology Reserve · 预研", en: "Exploratory R&D" },
  reserveTitle: { zh: "更远处的{准备}", en: "Groundwork\n{for further out}" },
  reserveBody: { zh: "锚点一号之外的预研已经铺开，为组网、空间站与月面阶段备好工具。", en: "Beyond Anchor One, early research is under way, readying tools for the constellation, space-station and lunar phases." },
};

/** 三个作业域。 */
export const LINES = [
  { image: "/media/domain-orbit.jpg", position: "55% 40%", name: { zh: "在轨服务与装配", en: "On-orbit servicing and assembly" }, tag: "OOS · ISAM", about: { zh: "巡检维护、载荷装配与卫星延寿。双端锚定与柔顺力控，支持插拔、换件和模块装配。", en: "Inspection and maintenance, payload assembly and satellite life extension. Anchoring at both ends and compliant force control allow plugging, part swaps and modular assembly." } },
  { image: "/media/domain-planetary.jpg", position: "70% 40%", name: { zh: "深空巡视与天体采样", en: "Deep-space exploration and sampling" }, tag: "Planetary", about: { zh: "复杂地貌巡视、钻取与样本返回。小行星微重力悬停采样已完成仿真，模拟星壤铲挖已完成实物试验。", en: "Traversing rough terrain, drilling and sample return. Hovering sample collection in asteroid microgravity has been simulated; scooping simulated regolith has been tested on hardware." } },
  { image: "/media/domain-lunar.jpg", position: "50% 50%", name: { zh: "月面勘探与原位建造", en: "Lunar prospecting and in‑situ construction" }, tag: "Lunar Base", about: { zh: "水冰勘探、运输与月壤原位建造。统筹月面车、环月星与地面站，联合规划路线与链路窗口。", en: "Prospecting for water ice, transport, and building in place with regolith. Coordinating rovers, lunar orbiters and ground stations to plan routes and link windows together." } },
];

/** 其他技术储备。 */
export const RESERVES = [
  { image: "/media/reserve-1.png", name: { zh: "刚柔耦合与绳驱连续体机械臂", en: "Rigid–flexible, cable-driven continuum arm" }, about: { zh: "刚性臂配绳驱末端，面向狭窄舱段巡检与管线绕障。", en: "A rigid arm with a cable-driven tip, for inspecting cramped compartments and threading around pipes and cables." } },
  { image: "/media/reserve-2.jpg", name: { zh: "多指灵巧手与微重力精密操作", en: "Dexterous hands for precision work in microgravity" }, about: { zh: "面向太空制药和材料实验，取放样本管、更换工具与微小器件装配。", en: "For pharmaceutical and materials experiments in space: handling sample tubes, changing tools and assembling tiny parts." } },
  { image: "/media/reserve-3.jpg", name: { zh: "空间碎片离轨与可控再入", en: "Debris deorbiting and controlled reentry" }, about: { zh: "面向已获授权且预留接口的退役卫星，轻量化拖曳离轨与受控再入处置。", en: "Lightweight towing out of orbit and controlled reentry, for retired satellites that are authorized and fitted with interfaces." } },
  { image: "/media/reserve-4.jpg", name: { zh: "运载火箭末级在轨结构化重构", en: "Spent upper stages rebuilt into structure" }, about: { zh: "利用标准化预置接口，将入轨后的末级结构拼装为空间桁架。", en: "Standardized pre-installed interfaces let upper stages left in orbit be assembled into space trusses." } },
  { image: "/media/reserve-5.jpg", name: { zh: "空天飞机机械臂协同作业", en: "Arms working with spaceplanes" }, about: { zh: "载荷部署回收、在轨维修、设施建造与热防护巡检。", en: "Payload deployment and retrieval, on-orbit repair, facility construction and thermal-protection inspection." } },
  { image: "/media/reserve-6.jpg", name: { zh: "在轨无损探伤与故障检测", en: "Non-destructive inspection and fault detection in orbit" }, about: { zh: "针对撞击、复材分层、热防护脱粘与泄漏，激光与光学复检、质谱检漏。", en: "Laser and optical re-inspection and mass-spectrometry leak checks, for impacts, composite delamination, thermal-protection debonding and leaks." } },
];

/** 星坞生态全景的七种服务。 */
export const ECOSYSTEM = [
  { no: 1, name: { zh: "分散部署", en: "Distributed servicing" }, about: { zh: "高价值单星驻留维修机器人", en: "Repair robots stationed on high-value satellites" } },
  { no: 2, name: { zh: "集中作业", en: "Cluster operations" }, about: { zh: "专机集群：展开、插拔、紧固、检测", en: "Specialist swarms: deploy, plug, fasten, inspect" } },
  { no: 3, name: { zh: "主动救援", en: "Active rescue" }, about: { zh: "可变轨大型维修整星出击", en: "A large repair satellite changes orbit to respond" } },
  { no: 4, name: { zh: "拖回维修", en: "Tow-back repair" }, about: { zh: "故障星座小星拖回星坞维修", en: "Failed constellation smallsats towed to the dock for repair" } },
  { no: 5, name: { zh: "补能补给", en: "Refueling and resupply" }, about: { zh: "燃料包补给，在轨加油站", en: "Fuel-pack resupply, a filling station in orbit" } },
  { no: 6, name: { zh: "资源复用", en: "Resource reuse" }, about: { zh: "失效资产回收与碎片清除", en: "Recovering dead assets and clearing debris" } },
  { no: 7, name: { zh: "月球轨道与月面", en: "Lunar orbit and surface" }, about: { zh: "月轨星坞往返中转，月面勘探与原位建造", en: "Round trips via a lunar-orbit dock; prospecting and in-situ construction on the surface" } },
] as const;

/**
 * 生态全景里叠在画面上的字：画面上标的名字（次序与 Ecosystem 里的位置一一对应）、开场的说明、巡览每一幕的配文、
 * 全景成形后的标题与列表上的字。巡览配文是一句话，后半句空心。
 */
export const PANORAMA = {
  places: [
    { zh: "星坞平台", en: "Asterdock platform" },
    { zh: "高价值单星 · GEO", en: "High-value satellite · GEO" },
    { zh: "星座舰队 · LEO", en: "Constellation fleet · LEO" },
    { zh: "失效资产与碎片", en: "Dead assets and debris" },
  ],
  lunar: { zh: "远期 · 月球轨道星坞", en: "Future · Lunar-orbit dock" },
  openingKicker: { zh: "Node · Asterdock Platform", en: "Node · Asterdock Platform" },
  opening: { zh: "蜂窝桁架的星坞平台，\n{一节一节向外生长}", en: "A honeycomb-truss dock,\n{growing out, beam by beam}" },
  scroll: { zh: "向下滚动，镜头将拉远", en: "Scroll down to pull the camera back" },
  tour: { zh: "自动巡览", en: "Guided tour" },
  stop: { zh: "停止巡览", en: "Stop tour" },
  back: { zh: "← 回到全景", en: "← Back to panorama" },
  captions: {
    1: { kicker: { zh: "01 · Distributed Servicing · 分散部署", en: "01 · Distributed Servicing" }, line: { zh: "高价值单星上，\n{常驻一台维修机器人}", en: "On a high-value satellite,\n{a repair robot stays aboard}" } },
    2: { kicker: { zh: "02 · Cluster Operations · 集中作业", en: "02 · Cluster Operations" }, line: { zh: "专机集群围着星坞，\n{展开、插拔、紧固、检测}", en: "Specialist craft swarm the dock,\n{deploy, plug, fasten, inspect}" } },
    3: { kicker: { zh: "03 · Active Rescue · 主动救援", en: "03 · Active Rescue" }, line: { zh: "接到求援，\n{维修整星变轨出击}", en: "When a call for help comes,\n{a repair satellite changes orbit}" } },
    4: { kicker: { zh: "04 · Tow-back Repair · 拖回维修", en: "04 · Tow-back Repair" }, line: { zh: "出了故障的星座小星，\n{拖回星坞修好再放飞}", en: "A failed constellation smallsat,\n{towed in, repaired, set free again}" } },
    5: { kicker: { zh: "05 · Refueling · 补能补给", en: "05 · Refueling" }, line: { zh: "燃料包送上轨道，\n{星坞就是在轨加油站}", en: "Fuel packs go up to orbit;\n{the dock is a filling station}" } },
    6: { kicker: { zh: "06 · Resource Reuse · 资源复用", en: "06 · Resource Reuse" }, line: { zh: "失效的资产回收再用，\n{碎片清出轨道}", en: "Dead assets put back to use,\n{debris cleared from orbit}" } },
    7: { kicker: { zh: "07 · Lunar Orbit & Surface · 月球轨道与月面", en: "07 · Lunar Orbit & Surface" }, line: { zh: "从星坞出发，\n{往返月轨，建到月面}", en: "Setting out from the dock,\n{to lunar orbit, and down to build}" } },
  },
  kicker: { zh: "Asterdock Ecosystem · 生态", en: "Asterdock Ecosystem" },
  title: { zh: "星坞{生态全景}", en: "The Asterdock {ecosystem}" },
  body: { zh: "近地轨道的星座舰队，地球同步轨道的高价值单星，远方的月球轨道——星坞居于其间，让维修、建造与转运连成一张网。", en: "Constellation fleets in low Earth orbit, high-value satellites in geostationary orbit, lunar orbit in the distance: the dock sits among them and ties repair, construction and transfer into one network." },
  services: { zh: "Services · 点选聚焦", en: "Services · Select to Focus" },
};

/** 结语：小标是网站标题连成的一句，下面是联系方式。 */
export const CLOSING = {
  kicker: { zh: "成为星际文明的第一块基石", en: "The first cornerstone of an interstellar civilization" },
  title: { zh: "共赴\n[星海之约]", en: "A rendezvous\n[among the stars]" },
  body: { zh: "人类的星际文明时代，从今日启程。", en: "Humanity's interstellar age sets out today." },
};
