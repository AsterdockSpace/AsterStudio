/**
 * 页面上用到的公司、产品与开源计划的文字。改动这里的内容，页面各段随之变化。
 */

/** 开源仓库所在的 GitHub 账号或组织；仓库迁移时只改这一处与 README 里的链接。 */
export const GITHUB = "https://github.com/AsterDockSpace";
export const CONTACT = "contact@asterdock.com";
export const LEGAL_NAME = "星坞空间（北京）科技有限公司";

/** 几个名称各指什么。公司是星坞空间 ASTERDOCK，模型系列是 AsterWorm，开源的仿真与控制是 AsterLab，训练、评测与运控平台是 AsterStudio。 */
export const BRANDS = [
  { id: "robot", mark: "ASTERDOCK", name: "星坞空间", role: "轨道与月面空间机器人", about: "让航天器在入轨之后，依然可以被检修、被升级、被延续。" },
  { id: "models", mark: "ASTERWORM", name: "星尺", role: "太空物理 AI", about: "在没有重力、也没有地基的地方，学会触碰、对准与托付重量。" },
  { id: "simulation", mark: "ASTERLAB", name: "开源仿真与控制", role: "仿真与控制", about: "每一个在轨动作，都先在这里被演算、被推翻、再被确认。" },
] as const;

/** 页脚里另列的一项：开源的训练、评测与运控平台。 */
export const STUDIO = { id: "opensource", mark: "ASTERSTUDIO", name: "开源平台", role: "训练、评测与运控" } as const;

export const TITLE = ["成为星际文明的", "第一块基石"] as const;
export const SUBTITLE = "为了人类命运共同体未来的深空探索，提供持续、可复用的先进太空服务";

/** 序章：七十年的出发。 */
export const PROLOGUE =
  "从第一颗人造卫星划破夜空，到足迹印上月球静海，再到飞行器飞掠火星、驶向星际——七十年来，人类仰望的同一片深空，从未辜负每一次出发。每一代人都把前人的想象，变成下一程的起点。";
export const MILESTONES = [
  { year: "1957", image: "/media/dream-1957.jpg", name: "第一个太空飞行器", about: "斯普特尼克一号入轨，人类的第一个太空造物。" },
  { year: "1961", image: "/media/dream-1961.jpg", name: "第一次载人航天", about: "加加林环绕地球 108 分钟，人类亲眼看见了地球的全貌。" },
  { year: "1965", image: "/media/dream-1965.jpg", name: "第一次抵达火星", about: "水手四号飞掠火星传回首批照片，来自地球的飞行器开始走向深空。" },
  { year: "1969", image: "/media/dream-1969.jpg", name: "第一次登月", about: "阿姆斯特朗踏上静海，38 万公里第一次被脚步丈量。" },
  // 我们自己的一步：图是锚点一号在轨构型的渲染
  { year: "2027", image: "/media/anchor-one.jpg", name: "第一个星坞机器人进入太空", about: "锚点一号随首飞入轨，在航天器表面迈出星坞的第一步。", ours: true },
  { year: "2035+", image: "/media/dream-2035.jpg", name: "抵达星海彼岸", about: "重返月球、走向火星、寻找第二个地球——我们永远在出发路上。", ours: true },
] as { year: string; image: string; name: string; about: string; ours?: boolean }[];
export const VISION = "成为人类探索深空的前哨站，建立能维修、能建造、能转运的太空门户。";

/** 我们是谁：船坞的比喻与业务范围。 */
export const DOCKYARD = [
  "大航海时代，船坞让远洋成为可能：船在那里修补、建造、补给，再驶向更远的海。大航天时代，同样需要这样一座港口。",
  "今天的航天器，入轨即是告别——再没有人能为它拧紧一颗螺钉、换下一块电池。一次出舱，要调动整支航天员团队与地面系统，还要直面撞击、辐射与失压。",
  "星坞空间研制在轨道与月面上工作的空间机器人。它们在微重力、真空、强辐射、极端温差与通信时延之中，独自完成巡检、维护、装配、采样与建造。先造出港口里的工人，再由它们建起港口。",
];

/** 维护、建造、转运三项能力。配图是在轨实拍的场景照片（NASA 公有领域，出处见 public/SOURCES.md）；`en` 是卡片上的小标。 */
export const CRAFT = [
  { en: "Inspect · Maintain", image: "/media/craft-service.jpg", position: "58% 35%", name: "巡检与维护", about: "沿航天器表面行走巡检，旋拧紧固件、插拔电连接器、热插拔更换功能模块，为在轨资产延寿。" },
  { en: "Assemble · Build", image: "/media/craft-assembly.jpg", position: "35% 50%", name: "装配与建造", about: "在轨装配载荷，把入轨后的结构拼装为空间桁架；在月面整备地表、装配构件，以月壤就地建造。" },
  { en: "Transfer · Relay", image: "/media/craft-transit.jpg", position: "45% 45%", name: "转运与中继", about: "多轨道服务节点与月轨星坞，承担跨轨运输、往返中转与通信中继。" },
];

/** 在轨与月面作业的五道难题。 */
export const CHALLENGES = [
  { name: "人员成本与作业安全", about: "出舱占用航天员与地面资源，面对撞击、辐射与减压；载人月面任务还要防范跌倒与月尘暴露。" },
  { name: "真实作业数据稀缺", about: "在轨缺少微重力下的视触觉与故障数据，月面缺少真实月壤的接触与通行数据。" },
  { name: "时延、窗口与信号", about: "测控弧段限制指令与回传的时段；月面地形遮挡可能失联，地月时延限制实时遥操作。" },
  { name: "热真空与辐照", about: "真空与周期性热循环，日照区与阴影区之间的巨大温差，辐照对元器件的持续损伤。" },
  { name: "接口洁净度与月尘", about: "舱外精细操作要求接口洁净；月尘附着并磨损关节与密封件，污染光学与散热表面。" },
];

/** 第一代产品「锚点一号」（暂定名）的工程设计指标。 */
export const PAYLOAD = [
  ["工作臂展", "0.5 m"],
  ["整机质量", "4.7 kg"],
  ["末端重复定位精度", "±1 mm"],
  ["关节峰值输出力矩", "150 N·m"],
  ["环境适应性", "−55 至 +160 ℃"],
] as const;
export const ABILITIES = ["跨平面自主爬行转位", "阻抗柔顺接触", "紧固件精准旋拧", "高可靠电连接器插拔", "功能模块与算力单元热插拔更换"];
export const SENSING = "六维力／力矩 · 双目视觉 · 短波红外 · 结构光三维成像";

/** 三个作业域。 */
export const LINES = [
  { image: "/media/domain-orbit.jpg", position: "55% 40%", name: "在轨服务与装配", tag: "OOS · ISAM", about: "巡检维护、载荷装配与卫星延寿。双端锚定与柔顺力控，支持插拔、换件和模块装配。" },
  { image: "/media/domain-planetary.jpg", position: "70% 40%", name: "深空巡视与天体采样", tag: "Planetary", about: "复杂地貌巡视、钻取与样本返回。小行星微重力悬停采样已完成仿真，模拟星壤铲挖已完成实物试验。" },
  { image: "/media/domain-lunar.jpg", position: "50% 50%", name: "月面勘探与原位建造", tag: "Lunar Base", about: "水冰勘探、运输与月壤原位建造。统筹月面车、环月星与地面站，联合规划路线与链路窗口。" },
];

/** 其他技术储备。 */
export const RESERVES = [
  { image: "/media/reserve-1.png", name: "刚柔耦合与绳驱连续体机械臂", about: "刚性臂配绳驱末端，面向狭窄舱段巡检与管线绕障。" },
  { image: "/media/reserve-2.jpg", name: "多指灵巧手与微重力精密操作", about: "面向太空制药和材料实验，取放样本管、更换工具与微小器件装配。" },
  { image: "/media/reserve-3.jpg", name: "空间碎片离轨与可控再入", about: "面向已获授权且预留接口的退役卫星，轻量化拖曳离轨与受控再入处置。" },
  { image: "/media/reserve-4.jpg", name: "运载火箭末级在轨结构化重构", about: "利用标准化预置接口，将入轨后的末级结构拼装为空间桁架。" },
  { image: "/media/reserve-5.jpg", name: "空天飞机机械臂协同作业", about: "载荷部署回收、在轨维修、设施建造与热防护巡检。" },
  { image: "/media/reserve-6.jpg", name: "在轨无损探伤与故障检测", about: "针对撞击、复材分层、热防护脱粘与泄漏，激光与光学复检、质谱检漏。" },
];

/** 星坞生态全景的七种服务。 */
export const ECOSYSTEM = [
  { no: 1, name: "分散部署", about: "高价值单星驻留维修机器人" },
  { no: 2, name: "集中作业", about: "专机集群：展开、插拔、紧固、检测" },
  { no: 3, name: "主动救援", about: "可变轨大型维修整星出击" },
  { no: 4, name: "拖回维修", about: "故障星座小星拖回星坞维修" },
  { no: 5, name: "补能补给", about: "燃料包补给，在轨加油站" },
  { no: 6, name: "资源复用", about: "失效资产回收与碎片清除" },
  { no: 7, name: "月球轨道与月面", about: "月轨星坞往返中转，月面勘探与原位建造" },
] as const;
