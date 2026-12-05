import type { Text } from "./i18n";

/**
 * 六层控制架构：层的划分、节拍、各层做什么与守住什么。
 * 页面上的分层架构图与 README 里的表格都照这里写；英文与 README.md 的用语一致（安全壳 → safety envelope）。
 */
export type Layer = {
  id: "L5" | "L4" | "L3" | "L2" | "L1" | "L0";
  name: Text;
  rate: Text;
  /** 这一层做什么 */
  role: Text;
  /** 这一层守住什么 */
  guard: Text;
  /** 交给下一层的东西 */
  hands: Text;
};

export const LAYERS: Layer[] = [
  {
    id: "L5",
    name: { zh: "任务编排", en: "Task orchestration" },
    rate: { zh: "事件触发", en: "On event" },
    role: { zh: "将任务分解为按序执行的技能；技能失败时决定重试、改道或交还人工。", en: "Breaks a task into skills run in sequence; when a skill fails, decides whether to retry, reroute or hand back to a human." },
    guard: { zh: "仅下达带参数的技能请求，不直接给出关节角。", en: "Issues only parameterized skill requests, never joint angles." },
    hands: { zh: "技能及其参数", en: "Skills and their parameters" },
  },
  {
    id: "L4",
    name: { zh: "感知", en: "Perception" },
    rate: { zh: "10–30 Hz", en: "10–30 Hz" },
    role: { zh: "末端相机取图，识别锚点上的二维码，解算锚点相对末端的位姿并交控制器登记。", en: "Takes images from the end-effector camera, reads the marker on each anchor, solves the anchor's pose relative to the end-effector and registers it with the controller." },
    guard: { zh: "仅有图纸位姿、未经实测的锚点不参与自动对接。", en: "Anchors with only a drawing pose, never measured, take no part in autonomous docking." },
    hands: { zh: "锚点位姿与末端画面", en: "Anchor poses and end-effector images" },
  },
  {
    id: "L3",
    name: { zh: "规划与动量", en: "Planning and momentum" },
    rate: { zh: "按需", en: "On demand" },
    role: { zh: "七轴逆解取姿态代价最小的解，规划无碰撞路径，将活动端送至目标前 120 mm 的入口；基座自由漂浮时预估并补偿其姿态扰动。", en: "Seven-axis inverse kinematics picks the lowest-cost posture and plans a collision-free path that brings the active end to an entry 120 mm short of the target; with a free-floating base, predicts and compensates its attitude disturbance." },
    guard: { zh: "路径执行前按同一间隙规则复检。", en: "Paths are rechecked against the same clearance rules before they run." },
    hands: { zh: "关节轨迹", en: "Joint trajectories" },
  },
  {
    id: "L2",
    name: { zh: "局部策略", en: "Local policy" },
    rate: { zh: "10 Hz", en: "10 Hz" },
    role: { zh: "仅在最后 120 mm 内工作：读取末端图像与局部状态，每次给出一小段末端位移与锁紧意图。模型运行于独立进程。", en: "Works only within the last 120 mm: reads the end-effector image and local state, and outputs a short end-effector displacement and a lock intent at each step. The model runs in its own process." },
    guard: { zh: "每个动作须转为意图提交安全壳，被拒绝的动作不执行；连续被拒达到上限即停机并交还人工。", en: "Every action becomes an intent submitted to the safety envelope; rejected actions do not run, and too many rejections in a row stop the robot and hand it back to a human." },
    hands: { zh: "末端位移与锁紧意图", en: "End-effector displacement and lock intent" },
  },
  {
    id: "L1",
    name: { zh: "安全壳与控制器", en: "Safety envelope and controller" },
    rate: { zh: "100 Hz", en: "100 Hz" },
    role: { zh: "全部请求的唯一入口。逐条检查关节限位、连续碰撞间隙、对接通道内沿轴线进出，以及支撑交接的夹紧、承载确认、释放三步。", en: "The single entry point for every request. Checks joint limits, continuous collision clearance, on-axis entry and exit inside the docking corridor, and the three steps of support handover: clamp, confirm load, release." },
    guard: { zh: "不合规的请求即时拒绝并给出原因；任何情况下不释放唯一的支撑端。", en: "Rejects a non-compliant request at once, with a reason; the only anchored end is never released, whatever happens." },
    hands: { zh: "关节指令与裁决", en: "Joint commands and rulings" },
  },
  {
    id: "L0",
    name: { zh: "伺服与后端", en: "Servo and backend" },
    rate: { zh: "200–500 Hz", en: "200–500 Hz" },
    role: { zh: "经同一个后端接口驱动仿真、带误差的实验台或真机九轴；两端锁紧轴按夹紧流程动作。", en: "Drives the simulation, an off-spec test bench or the real robot's nine axes through one backend interface; the locking axes at both ends follow the clamping procedure." },
    guard: { zh: "急停为刹停并保持，不释放力矩。", en: "An emergency stop brakes and holds; it does not release torque." },
    hands: { zh: "关节与锁紧轴的状态", en: "Joint and locking-axis states" },
  },
];
