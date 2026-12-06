import type { Text } from "./i18n";

/**
 * 两个产品各自的介绍页：AsterLab（仿真、分层控制与数据引擎）与 AsterStudio（训练、评测与星地运控平台）。
 * 内容是两个开源仓库 README 的全文，一节对一节：中文照 README-cn.md，英文照 README.md，不删节，也不添 README 里没有的说法；
 * 只有几处小节标题与表头改成了陈述的写法（README 里是「文档在哪」「仓库里有什么」这样的问句，放在页面的大标题上不合适）；
 * 配图是 README 里的同一批，放在 public/shots/（随语言换的图写成中英一对）。README 改了，这里跟着改。
 * 正文里的标记同 lib/company.ts：`*…*` 加粗。内部名与公开名：AsterWorm Studio → AsterStudio，WormLab → AsterLab。
 */
export type Picture = { image: string | Text; caption?: Text; alt: Text };
export type Chapter = {
  title?: Text;
  /** 这一节开头的大图 */
  figure?: Picture;
  /** 大图之后的正文，一项一段 */
  body?: Text[];
  /** 并排的小图：两张一行 */
  gallery?: Picture[];
  /** 表格：表头与各行 */
  table?: { head: Text<string[]>; rows: Text<string[]>[] };
  /** 命令行：每块一个说明（可无）与几行命令 */
  code?: { label?: Text; text: Text | string }[];
  /** 排在小图、表格、命令之后的正文 */
  after?: Text[];
  /** 这一节末尾的大图 */
  closing?: Picture;
};
export type Product = {
  id: "asterlab" | "asterstudio";
  mark: string;
  role: Text;
  motto: Text;
  cover: string;
  repo: string;
  chapters: Chapter[];
};

const LAB = "https://github.com/AsterdockSpace/AsterLab";
const STUDIO = "https://github.com/AsterdockSpace/AsterStudio";

export const PRODUCTS: Product[] = [
  {
    id: "asterlab",
    mark: "AsterLab",
    role: { zh: "ASTERDOCK SPACE 开源计划 · 空间机器人的仿真、分层控制与数据引擎", en: "ASTERDOCK SPACE open-source program · simulation, layered control and data engine for space robots" },
    motto: { zh: "每一个在轨动作出发之前，\n{都先在地面走完全程}", en: "Every move in orbit\n{is walked through on the ground first}" },
    cover: "/shots/lab-cover.jpg",
    repo: LAB,
    chapters: [
      {
        body: [
          {
            zh: "AsterLab 是七自由度尺蠖机器人的仿真控制台：两端各一副锁紧机构，靠交替锚定在航天器表面行走。物理由 MuJoCo 计算，其上是一套六层受控自主的控制栈，以及把资产、数据、训练、评测、运行收敛成命令行契约的工具链——窗口里能做的事，无窗口也能做，人能做的事，AI Agent 也能做。",
            en: "AsterLab is the simulation console for a seven-degree-of-freedom inchworm robot: a locking mechanism at each end lets it walk across a spacecraft's surface by anchoring one end, then the other. MuJoCo computes the physics. On top sit a six-layer control stack for bounded autonomy and a toolchain that folds assets, data, training, evaluation and operations into command-line contracts. Whatever you can do in the window, you can do headless; whatever a person can do, an AI agent can too.",
          },
          { zh: "配套的训练、评测与星地运控平台见 AsterStudio。", en: "Its training, evaluation and mission-operations platform is AsterStudio." },
        ],
        closing: { image: { zh: "/shots/lab-stack-zh.svg", en: "/shots/lab-stack-en.svg" }, alt: { zh: "控制栈与工具链", en: "Control stack and toolchain" } },
      },
      {
        title: { zh: "在轨", en: "In orbit" },
        figure: { image: "/shots/lab-orbit-tess.jpg", alt: { zh: "TESS 星体表面：自由漂浮基座上的任务执行", en: "On the surface of TESS: running a task from a free-floating base" }, caption: { zh: "TESS 星体表面：自由漂浮基座上的任务执行", en: "On the surface of TESS: running a task from a free-floating base" } },
        body: [{ zh: "微重力、自由漂浮的宿主航天器：机械臂的每一次加速都会把反力矩注入星体。AsterLab 把基座的角动量与偏移一并算出来，规划时按最小扰动取姿态。", en: "In microgravity the host spacecraft floats free, and every acceleration of the arm feeds a reaction torque into it. AsterLab computes the base's angular momentum and drift along with the arm, and plans for the posture that disturbs it least." }],
        gallery: [
          { image: "/shots/lab-docking.jpg", alt: { zh: "80 mm 预对准后沿轴线对接", en: "Pre-aligned at 80 mm, then docking along the axis" }, caption: { zh: "80 mm 预对准，再沿轴线直线对接", en: "Pre-align at 80 mm, then dock straight in along the axis" } },
          { image: "/shots/lab-free-floating.jpg", alt: { zh: "少扰动姿态与基座偏移监测", en: "Low-disturbance posture with base drift monitoring" }, caption: { zh: "少扰动姿态，实时监测角动量与基座偏移", en: "Low-disturbance postures, angular momentum and base drift monitored live" } },
        ],
      },
      {
        title: { zh: "月面", en: "On the Moon" },
        figure: { image: "/shots/lab-lunar-rover.jpg", alt: { zh: "玉兔号月球车表面作业", en: "Working on the Yutu lunar rover" }, caption: { zh: "玉兔号月球车表面作业", en: "Working on the Yutu lunar rover" } },
        body: [{ zh: "六分之一重力，基座固定，太阳平行光。环境是一份配置：同一条机械臂、同一套控制，换个环境就是另一类任务。", en: "One-sixth gravity, a fixed base, parallel sunlight. An environment is just configuration: the same arm and the same control in a new environment make a new class of task." }],
      },
      {
        title: { zh: "技能与任务", en: "Skills and tasks" },
        figure: { image: "/shots/lab-solar-wing.jpg", alt: { zh: "太阳翼卡滞与辅助展开", en: "Helping a jammed solar array deploy" }, caption: { zh: "太阳翼卡滞与辅助展开", en: "Helping a jammed solar array deploy" } },
        body: [{ zh: "行走、抵近观察、取放工具、抓取模块、力控插拔、太阳翼卡滞时辅助展开。技能排成任务，每一步写明前置条件、成功判据与失败处置；一句话或一个任务文件都能执行。", en: "Walking, close-up inspection, fetching and stowing tools, grasping modules, force-controlled plugging and unplugging, helping a jammed solar array deploy. Skills chain into tasks, and every step states its preconditions, success criteria and failure handling; one sentence or one task file is enough to run it." }],
      },
      {
        title: { zh: "本地部署与运行", en: "Install and run locally" },
        body: [{ zh: "*环境*：Python 3.12 或更新的版本（Windows 需 64 位），macOS、Linux、Windows 均可；首次安装需要联网，之后离线可用。不需要 GPU，仿真与控制都在 CPU 上跑；只有训练模型才用到另一套环境（见下文）。", en: "*Requirements*: Python 3.12 or newer (64-bit on Windows), on macOS, Linux or Windows. The first install needs the network; after that everything runs offline. No GPU is needed, since simulation and control run on the CPU; only model training uses a second environment (see below)." }],
        code: [
          { label: { zh: "1. 取代码", en: "1. Get the code" }, text: "git clone https://github.com/AsterdockSpace/AsterLab.git\ncd AsterLab" },
          { label: { zh: "2. 安装：在仓库里建 .venv 并装好锁定版本的依赖，只需一次（Windows 双击 SETUP.bat）", en: "2. Install: creates .venv in the repository and installs the pinned dependencies, needed once (on Windows, double-click SETUP.bat)" }, text: "./setup.sh\n# python3 < 3.12 ?  PYTHON=/path/to/python3.12 ./setup.sh" },
          { label: { zh: "3. 启动窗口（Windows 双击 START.bat）", en: "3. Open the window (on Windows, double-click START.bat)" }, text: "./start.sh\n./start.sh --lang en" },
          { label: { zh: "4. 自检（可选）：跑一遍离线验收，报告写到 outputs/acceptance_report.html（Windows 双击 CHECK.bat）", en: "4. Self-check (optional): runs the offline acceptance and writes its report to outputs/acceptance_report.html (CHECK.bat on Windows)" }, text: "./check.sh" },
        ],
        after: [
          { zh: "窗口打开后加载“01 地面往复行走”场景，机器人一端已锁紧在地面上。界面默认是中文，点标题栏右端的按钮可切换到英文，也可以用 ./start.sh --lang en（或环境变量 WORMLAB_LANG=en）启动。", en: "The window opens on the scene \"01 地面往复行走\" (walking back and forth on the ground), with one end of the robot already locked to the ground. The interface starts in Chinese. Switch to English with the button at the right end of the title bar, or start with ./start.sh --lang en (or WORMLAB_LANG=en)." },
          { zh: "第一次用，建议对照操作手册（docs/操作手册.md）从第 1 章“启动与界面总览”看起。", en: "New here? Follow the operator manual (docs/操作手册.md) from chapter 1, \"启动与界面总览\" (starting up and the interface at a glance)." },
        ],
      },
      {
        title: { zh: "命令行", en: "Command line" },
        body: [{ zh: "窗口里能做的事都有对应的命令，入口只有一个。Windows 上把 ./.venv/bin/python 换成 .venv\\Scripts\\python.exe。每一级都可以加 --help 查看用法，--lang en 换成英文。", en: "Everything the window does has a command, and there is one entry point. On Windows, use .venv\\Scripts\\python.exe in place of ./.venv/bin/python. Add --help at any level, and --lang en for English output." }],
        code: [
          { text: { zh: "./.venv/bin/python -m wormlab.cli <领域> <命令> [选项]\n\n./.venv/bin/python -m wormlab.cli --help                 # 五个领域\n./.venv/bin/python -m wormlab.cli ops --help             # 某个领域下的全部命令\n./.venv/bin/python -m wormlab.cli ops run-task --help    # 某条命令的参数", en: "./.venv/bin/python -m wormlab.cli <domain> <command> [options]\n\n./.venv/bin/python -m wormlab.cli --lang en --help       # the five domains\n./.venv/bin/python -m wormlab.cli ops --help             # every command in a domain\n./.venv/bin/python -m wormlab.cli ops run-task --help    # one command's options" } },
        ],
        table: {
          head: { zh: ["领域", "范围", "常用命令"], en: ["Domain", "Covers", "Common commands"] },
          rows: [
            { zh: ["asset", "航天器与机械臂资产", "import-step 导入 STEP / GLB 模型，audit 校核锚点与对接通道，inspect 出巡检图"], en: ["asset", "Spacecraft and robot assets", "import-step imports a STEP / GLB model, audit checks anchors and docking corridors, inspect renders inspection views"] },
            { zh: ["data", "示范与数据集", "record 批量录示范，index 查片段库，split 划分数据集，export 导出 LeRobot"], en: ["data", "Demonstrations and datasets", "record records demonstrations in batches, index lists the episode library, split builds dataset splits, export writes a LeRobot dataset"] },
            { zh: ["train", "模型训练与推理服务", "presets 列预设，run 训练，check-ckpt 核验检查点，serve 起策略服务"], en: ["train", "Training and policy serving", "presets lists presets, run trains, check-ckpt verifies a checkpoint, serve starts a policy server"] },
            { zh: ["eval", "评测与基准", "benchmark 整星基准，policy 策略闭环评测，grasp / insert / wing 等专项"], en: ["eval", "Evaluation and benchmarks", "benchmark for the whole-spacecraft benchmark, policy for closed-loop policy evaluation, grasp / insert / wing and other skill evaluations"] },
            { zh: ["ops", "运行与维护", "run-task 无窗口执行任务，calibrate 实验台标定，checks 分级回归检查"], en: ["ops", "Running and upkeep", "run-task runs a task without a window, calibrate calibrates a test bench, checks runs the tiered regression checks"] },
          ],
        },
        after: [
          { zh: "tools/ 下的同名脚本（tools/run_task.py、tools/run_benchmark.py、tools/generate_demos.py 等）是这些命令的转发入口，两种写法等价。全部命令与参数的对照表见 tools/README.md。", en: "The scripts of the same names under tools/ (tools/run_task.py, tools/run_benchmark.py, tools/generate_demos.py and so on) forward to these commands; either form works. The full table of commands and options is in tools/README.md." },
          { zh: "*训练环境*与仿真环境分开，装在 .venv-train，只在导出 LeRobot 数据集和训练模型时需要；安装步骤写在 requirements-train.txt 开头和《模型训练与评测指南》第 3 章。", en: "*The training environment* is kept apart from the simulation one, in .venv-train, and is needed only to export LeRobot datasets and train models. Its install steps are at the top of requirements-train.txt and in chapter 3 of the training and evaluation guide." },
          { zh: "*真机手柄上位机* wormControl 是独立程序：./start_wormcontrol.sh（Windows 双击 START_WORMCONTROL.bat），不接硬件也能先在内置仿真里走一遍，见《wormControl 使用手册》。", en: "*wormControl*, the host app that drives the real robot from a gamepad, is a separate program: ./start_wormcontrol.sh (START_WORMCONTROL.bat on Windows). It has a built-in simulation mode, so you can try it with no hardware attached; see the wormControl manual." },
        ],
      },
      {
        title: { zh: "常用命令示例", en: "Example commands" },
        code: [
          { label: { zh: "不开窗口执行一个任务：给一个任务文件，或者一句话", en: "Run a task without a window: give it a task file, or one sentence (in Chinese)" }, text: './.venv/bin/python -m wormlab.cli ops run-task tasks/取回展示牌.json --scene scenes/03_transition.json\n./.venv/bin/python -m wormlab.cli ops run-task "走到地面 2" --scene scenes/01_ground.json' },
          { label: { zh: "整星基准：先列出四个占位卫星上的 13 个用例，再全部跑一遍，报告写到 outputs/benchmark/", en: "Whole-spacecraft benchmark: list the 13 cases on four placeholder satellites, then run them all; the report goes to outputs/benchmark/" }, text: "./.venv/bin/python -m wormlab.cli eval benchmark --list\n./.venv/bin/python -m wormlab.cli eval benchmark" },
          { label: { zh: "批量录 20 条示范到片段库，再查看片段库并逐条校验", en: "Record 20 demonstrations into an episode library, then list it and verify every episode" }, text: "./.venv/bin/python -m wormlab.cli data record --count 20 --out outputs/episodes/demo\n./.venv/bin/python -m wormlab.cli data index outputs/episodes/demo --check" },
          { label: { zh: "导入自己的航天器模型（先装一次导入用的依赖）", en: "Import your own spacecraft model (install the import dependencies once first)" }, text: { zh: './.venv/bin/python -m pip install -r requirements-tools.txt\n./.venv/bin/python -m wormlab.cli asset import-step path/to/sat.step --id my_sat --name "我的卫星"', en: './.venv/bin/python -m pip install -r requirements-tools.txt\n./.venv/bin/python -m wormlab.cli asset import-step path/to/sat.step --id my_sat --name "My satellite"' } },
        ],
      },
      {
        title: { zh: "文档", en: "Documentation" },
        body: [{ zh: "文档都在 docs/ 下，目前只有中文版。", en: "Everything is under docs/, in Chinese only for now." }],
        table: {
          head: { zh: ["文档", "用途"], en: ["Document", "Use"] },
          rows: [
            { zh: ["操作手册", "第一次使用先看这份。按界面逐页说明：视角与键鼠、手动操控、任务、策略、标定、录制、数据、评测；第 17 章是常见情况，第 18 章是各类文件的位置"], en: ["Operator manual", "Start here. Goes through the interface page by page: views, keyboard and mouse, manual control, tasks, policies, calibration, recording, data, evaluation. Chapter 17 covers common situations, chapter 18 where each kind of file lives"] },
            { zh: ["tools/README.md", "命令行的全部命令、参数与示例"], en: ["tools/README.md", "Every command-line command, with options and examples"] },
            { zh: ["模型训练与评测指南", "训练环境、数据集、训练与闭环评测"], en: ["Training and evaluation guide", "Training environment, datasets, training and closed-loop evaluation"] },
            { zh: ["技术方案", "六层控制栈与整体设计"], en: ["Technical design", "The six-layer control stack and overall design"] },
            { zh: ["2.0 接口规范", "数据格式与接口定义"], en: ["Interface spec 2.0", "Data formats and interface definitions"] },
            { zh: ["wormControl 使用手册", "真机手柄上位机，同目录下还有接线与排障、手柄说明等"], en: ["wormControl manual", "The gamepad host app for the real robot; wiring, troubleshooting and gamepad notes sit beside it"] },
          ],
        },
      },
      {
        title: { zh: "仓库内容", en: "Repository contents" },
        table: {
          head: { zh: ["随仓库提供", "不随仓库提供"], en: ["Included", "Not included"] },
          rows: [
            { zh: ["一代机（config/robot.json）：七轴、两端锁紧", "二代机与星上载荷的构型（按代际开放）"], en: ["First-generation robot (config/robot.json): seven axes, locks at both ends", "Second-generation robot and on-board payload configurations (opened generation by generation)"] },
            { zh: ["六个内置场景、六个示例场景、两个实验台", "由 CAD 模型导入的航天器（TESS、Landsat 8、玉兔号等，用 asset 命令自行导入）"], en: ["Six built-in scenes, six example scenes, two test benches", "Spacecraft imported from CAD models (TESS, Landsat 8, Yutu and others; import them yourself with asset)"] },
            { zh: ["四个占位卫星、在轨 / 月面 / 地面三种环境", "训练好的模型权重与数据集"], en: ["Four placeholder satellites; orbit, lunar and ground environments", "Trained model weights and datasets"] },
            { zh: ["控制栈、技能库、工具链与测试", ""], en: ["Control stack, skill library, toolchain and tests", ""] },
            { zh: ["真机手柄上位机 wormcontrol/", ""], en: ["wormcontrol/, the host app that drives the real robot from a gamepad", ""] },
          ],
        },
        after: [
          { zh: "上面的画面取自内部版本：带 ASTERDOCK 标识的白色机械臂是二代机，TESS 与玉兔号是由公开模型导入的场景。Python 包名与界面上的名称仍是 wormlab / WormLab。", en: "The images above come from an internal build, and the screenshots show its Chinese interface. The white arm with ASTERDOCK lettering is the second-generation robot; TESS and Yutu are scenes imported from public models. The Python package and the interface still go by wormlab / WormLab." },
          { zh: "代码以 Apache-2.0 开源。品牌标识不在许可之内；地球、星空等影像的来源见 assets/ 下各目录的 SOURCES.md。", en: "Code is open source under Apache-2.0. Brand marks are not covered; sources for the Earth, star-field and other imagery are in the SOURCES.md of each directory under assets/." },
        ],
      },
    ],
  },
  {
    id: "asterstudio",
    mark: "AsterStudio",
    role: { zh: "ASTERDOCK SPACE 开源计划 · 面向具身智能的空间机器人仿真、控制与训练平台", en: "ASTERDOCK SPACE open-source program · simulation, control and training for embodied-AI space robots" },
    motto: { zh: "让机器在太空学会工作，\n{让人类去往更远的深空}", en: "Let machines learn to work in space,\n{so people can reach deeper into it}" },
    cover: "/shots/orbit-billboard.jpg",
    repo: STUDIO,
    chapters: [
      {
        body: [
          { zh: "太空具身智能今天是一片*黑暗森林*：工业级航天仿真闭源且受管制，公开的飞控中间件对策略训练并不友好，每支团队都要花几个月重搭同一套环境——成果互不可见，也无从比较。", en: "Embodied AI in space is a *dark forest* today, every team hidden from the rest. Industrial-grade space simulators are closed and export-controlled, open flight middleware is a poor fit for policy training, and each team spends months rebuilding the same environment, with results no one else can see or compare." },
          { zh: "封闭的工具不构成壁垒，持续进化的模型和迭代速度才是。与其各自造轮子，*不如由我们先点起一把火*。", en: "Closed tools are not a moat; models that keep improving, and the speed to iterate on them, are. Instead of everyone reinventing the wheel in the dark, *we are lighting the first fire*." },
        ],
      },
      {
        title: { zh: "一个引擎，一个平台", en: "One engine, one platform" },
        figure: { image: { zh: "/shots/studio-arch-zh.svg", en: "/shots/studio-arch-en.svg" }, alt: { zh: "系统架构", en: "System architecture" } },
        body: [{ zh: "*AsterLab* 把航天器导入、数据合成、训练、评测、运行收敛成五组命令行契约，人和 AI Agent 用的是同一套。*AsterStudio* 只读它带版本号的产物，把这些环节串成一个看得见的飞轮。", en: "*AsterLab* folds spacecraft import, data synthesis, training, evaluation and operations into five command-line contracts, the same for people and AI agents. *AsterStudio* reads only its versioned outputs and joins those steps into a flywheel you can watch." }],
      },
      {
        title: { zh: "看得见的每一个动作", en: "Every move, in view" },
        figure: { image: "/shots/view-closeup.jpg", alt: { zh: "回放：关节力矩环、对接通道与末端相机", en: "Replay: joint-torque rings, docking corridor and end-effector camera" }, caption: { zh: "回放：关节力矩环、对接通道与末端相机", en: "Replay: joint-torque rings, docking corridor and end-effector camera" } },
        body: [{ zh: "三维数字孪生、末端相机与逐帧读数共用一条时间轴。每个关节上一道随力矩变化的圆环，要去的锚点上方立着对接通道，进入角与偏离轴线的距离实时标出。", en: "The 3D digital twin, the end-effector camera and the per-frame readouts share one timeline. A ring on each joint changes with its torque; a docking corridor stands over the target anchor, with approach angle and off-axis distance marked live." }],
        gallery: [
          { image: "/shots/view-transfer.jpg", alt: { zh: "换支撑的瞬间", en: "The moment of support handover" }, caption: { zh: "换支撑：夹紧、承载确认、释放，三步都在画面里", en: "Support handover: clamp, confirm load, release, every step on screen" } },
          { image: "/shots/studio-architecture.jpg", alt: { zh: "六层架构立体页", en: "3D six-layer architecture page" }, caption: { zh: "六块层板悬在一次真实运行上方，层间流动的是那一刻的数据", en: "Six layer plates float over a real run, that moment's data flowing between them" } },
        ],
      },
      {
        title: { zh: "在轨，与月面", en: "In orbit, and on the Moon" },
        figure: { image: "/shots/orbit-sunrise.jpg", alt: { zh: "Landsat 8 星体表面，晨昏线上的对接", en: "Docking on the surface of Landsat 8, at the terminator" }, caption: { zh: "Landsat 8 星体表面，晨昏线上的对接", en: "Docking on the surface of Landsat 8, at the terminator" } },
        body: [{ zh: "自由漂浮基座的多体动力学、晨昏线上的极端光比、月面六分之一重力——同一条机械臂、同一套控制，换的只是环境。仿真引擎本身的画面见 AsterLab。", en: "Multibody dynamics on a free-floating base, the extreme light contrast at the terminator, one-sixth gravity on the Moon: the same arm and the same control, only the environment changes. For the simulation engine itself, see AsterLab." }],
      },
      {
        title: { zh: "先在地面走完全程", en: "Walk it through on the ground first" },
        figure: { image: "/shots/mission-preview.jpg", alt: { zh: "运控：预演通过的剧本与幽灵臂", en: "Mission operations: a rehearsed script and the ghost arm" }, caption: { zh: "运控：预演通过的剧本与幽灵臂", en: "Mission operations: a rehearsed script and the ghost arm" } },
        body: [{ zh: "七轴逆解取姿态代价最小的解，无碰撞路径把活动端送到目标前 80 mm，再沿轴线直线对接。发往星上的每一份剧本先在地面预演：最小间隙、基座扰动、功耗、日光夹角四项逐一判越限，*通过才能签发*；幽灵臂把预演走过的位姿叠在实测上。", en: "Seven-axis inverse kinematics picks the lowest-cost posture; a collision-free path brings the active end to 80 mm short of the target, and it docks in a straight line along the axis. Every script bound for orbit is rehearsed on the ground first and checked against limits on minimum clearance, base disturbance, power and sun angle; *only a pass can be signed off*. The ghost arm lays the rehearsed poses over the measured ones." }],
        closing: { image: "/shots/sim-stage.gif", alt: { zh: "对接、锁紧、换支撑", en: "Dock, lock, hand over support" }, caption: { zh: "对接、锁紧、换支撑", en: "Dock, lock, hand over support" } },
      },
      {
        title: { zh: "任何航天器都是场景", en: "Any spacecraft is a scene" },
        figure: { image: "/shots/mission-landsat.jpg", alt: { zh: "Landsat 8 星体表面的星地运控", en: "Mission operations on the surface of Landsat 8" }, caption: { zh: "Landsat 8 星体表面的星地运控", en: "Mission operations on the surface of Landsat 8" } },
        body: [{ zh: "外部的 STEP / GLB 模型导入即成场景，锚点自动排布，对接通道逐个校核；导入之后，回放、运控、遥操作各页直接可用。隔着时延与测控盲区指挥时，地面所见始终标明落后星上多少。", en: "Import an external STEP or GLB model and it becomes a scene: anchors are laid out automatically and every docking corridor is checked. Replay, mission operations and teleoperation work on it straight away. Commanding across latency and coverage gaps, the ground view always shows how far it lags the spacecraft." }],
      },
      {
        title: { zh: "数据从操作中来", en: "Data comes from operation" },
        gallery: [
          { image: "/shots/studio-teleop.jpg", alt: { zh: "6D 鼠标遥操作与录制", en: "Teleoperation and recording with a 6D mouse" }, caption: { zh: "6D 空间鼠标、键盘或三维手柄带动活动端，一键录制示范", en: "A 6D space mouse, keyboard or on-screen 3D handle drives the active end; one click records a demonstration" } },
          { image: "/shots/studio-calibration.jpg", alt: { zh: "带误差实验台上的锚点标定", en: "Anchor calibration on an off-spec test bench" }, caption: { zh: "锚点偏离图纸的实验台：手动走一圈，解算出实际位置", en: "A bench whose anchors are off the drawings: walk it once by hand and solve for where they really are" } },
        ],
        after: [{ zh: "浏览器直接读六轴空间鼠标，每个输入照常经过安全检查。录下的示范与规划器批量生成的片段一起校验、划分，导出成 LeRobot 数据集。", en: "The browser reads the six-axis space mouse directly, and every input still passes the safety checks. Recorded demonstrations are validated and split together with episodes the planner generates in batches, then exported as a LeRobot dataset." }],
      },
      {
        title: { zh: "把神经网络装进安全壳", en: "Neural networks inside a safety envelope" },
        body: [{ zh: "米级的转移交给确定性的几何规划，*最后 120 毫米*的接触对准交给融合视觉、深度与力觉的策略——两者受同一层安全包络约束。", en: "Meter-scale transfers go to deterministic geometric planning; contact alignment over the *last 120 millimeters* goes to a policy that fuses vision, depth and force. Both answer to the same safety envelope." }],
        closing: { image: { zh: "/shots/fig-layered-zh.png", en: "/shots/fig-layered-en.png" }, alt: { zh: "六层控制栈与 120 mm 捕获漏斗", en: "Six-layer control stack and the 120 mm capture funnel" } },
      },
      {
        body: [
          { zh: "三件事不让步：神经网络没有绕过 L1 的通道；任何情况下不释放唯一的支撑端；急停是刹停并保持，不是松开。", en: "Three rules do not bend: the neural network has no path around L1; the only anchored end is never released, whatever happens; an emergency stop brakes and holds, it does not let go." },
          { zh: "模型怎么训、训得怎样，在训练台上一局一局地看：", en: "The training console shows how each model trains and how well it does, trial by trial:" },
        ],
        gallery: [
          { image: "/shots/studio-training.jpg", alt: { zh: "训练监控", en: "Training monitor" }, caption: { zh: "训练曲线与诊断", en: "Training curves and diagnostics" } },
          { image: "/shots/studio-evaluation.jpg", alt: { zh: "逐种子闭环评测", en: "Per-seed closed-loop evaluation" }, caption: { zh: "一格一局的种子矩阵，失败按方式着色", en: "A seed matrix, one cell per trial, failures colored by mode" } },
          { image: "/shots/studio-failure-pool.jpg", alt: { zh: "难点与失败池", en: "Hard cases and failure pool" }, caption: { zh: "各模型共同失败的布置", en: "Layouts the models fail on in common" } },
          { image: "/shots/studio-mining.jpg", alt: { zh: "错题回流", en: "Failure mining" }, caption: { zh: "失败的尝试回流成纠偏示范", en: "Failed attempts fed back as corrective demonstrations" } },
        ],
        closing: { image: { zh: "/shots/fig-benchmark-zh.png", en: "/shots/fig-benchmark-en.png" }, alt: { zh: "AsterWorm 0.0.3 无辅助闭环通过率", en: "AsterWorm 0.0.3 unassisted closed-loop success rate" } },
        after: [{ zh: "AsterWorm 0.0.3 是内部里程碑：四款模型，三类未见布置各 200 局，关闭对接辅助。全部是仿真里的结果；垂直舱壁一类的布置有已知缺陷，成绩偏高，修复后重测。", en: "AsterWorm 0.0.3 is an internal milestone: four models, 200 trials in each of three unseen layout categories, docking assist off. All results are from simulation. The vertical-wall category has a known layout flaw and reads high; it will be re-run once fixed." }],
      },
      {
        title: { zh: "开源的初衷", en: "Why open source" },
        figure: { image: { zh: "/shots/studio-why-zh.svg", en: "/shots/studio-why-en.svg" }, alt: { zh: "目标、做法与生态", en: "Goals, approach and ecosystem" } },
        body: [
          { zh: "工具开放，口径开放，失败也开放。我们要的不是一个仓库的星标，而是一个公共的基准：任何人都能导入自己的航天器，在同一套口径上检验自己的策略，把失败案例变成所有人的训练数据。", en: "Open tools, open evaluation, open failures. We are not after stars on a repository but a shared benchmark: anyone can import their own spacecraft, test their policy against the same yardstick, and turn failure cases into training data for everyone." },
          { zh: "*星海辽阔，我们并非独行。* 导入你最棘手的航天器构型，提出最挑剔的工程意见——contact@asterdock.com", en: "*Space is vast, and we are not going alone.* Import your thorniest spacecraft configuration and send us your most exacting engineering critique: contact@asterdock.com" },
        ],
      },
      {
        title: { zh: "本地部署与运行", en: "Install and run locally" },
        body: [
          { zh: "开源仓库现在放的是官网（apps/web），纯静态，不依赖任何后端；平台各页分批开放，上面的画面取自内部版本。", en: "The repository currently holds the website (apps/web), fully static with no backend. Platform pages open in stages; the screenshots above come from an internal build with a Chinese interface." },
          { zh: "*环境*：Node.js 22 或更新的版本，以及 pnpm（没有的话 corepack enable，或 npm install -g pnpm）。", en: "*Requirements*: Node.js 22 or newer, and pnpm (if you don't have it, corepack enable or npm install -g pnpm)." },
        ],
        code: [
          { label: { zh: "本地运行", en: "Run it locally" }, text: { zh: "git clone https://github.com/AsterdockSpace/AsterStudio.git\ncd AsterStudio/apps/web\npnpm install\npnpm dev          # 打开 http://localhost:5190，改动即时生效", en: "git clone https://github.com/AsterdockSpace/AsterStudio.git\ncd AsterStudio/apps/web\npnpm install\npnpm dev          # open http://localhost:5190; edits show up at once" } },
          { label: { zh: "构建与部署", en: "Build and deploy" }, text: { zh: "pnpm build        # 类型检查后输出到 apps/web/dist\npnpm preview      # 在 http://localhost:5191 预览构建结果", en: "pnpm build        # type-checks, then writes apps/web/dist\npnpm preview      # previews the build at http://localhost:5191" } },
        ],
        after: [
          { zh: "页面按浏览器语言显示中文或英文，顶栏可以切换，也可以在地址后加 ?lang=zh 或 ?lang=en 指定。", en: "The page follows the browser's language, Chinese or English. Switch from the top bar, or add ?lang=zh or ?lang=en to the address." },
          { zh: "dist/ 里是一套静态文件，放到 Nginx、对象存储、GitHub Pages 等任何静态托管上即可。站点不在域名根路径时，构建时用 BASE 指明子路径，例如 BASE=/AsterStudio/ pnpm build。", en: "dist/ is a set of static files; put it on any static host, such as Nginx, object storage or GitHub Pages. If the site is not served from the domain root, pass the sub-path as BASE when building, for example BASE=/AsterStudio/ pnpm build." },
          { zh: "*要跑仿真与控制*，请到 AsterLab：安装、启动与命令行见它的 README，界面用法见操作手册。", en: "*To run simulation and control*, go to AsterLab: installation, startup and the command line are in its README, and the interface is covered by the operator manual (in Chinese)." },
          { zh: "代码以 Apache-2.0 开源；品牌标识与图片视频不在许可之内，出处见 SOURCES.md。", en: "Code is open source under Apache-2.0; brand marks, images and video are not covered, and their sources are in SOURCES.md." },
        ],
      },
    ],
  },
];
