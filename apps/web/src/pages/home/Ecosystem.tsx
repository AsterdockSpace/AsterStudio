import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { asset } from "@/lib/asset";
import { ECOSYSTEM, PANORAMA } from "@/lib/company";
import { useCopy } from "@/lib/i18n";
import { span } from "@/ui/motion";
import { Kicker, Rich } from "./kit";

/** 太阳的方向（世界坐标）：在地球右上方偏后，地球上沿亮起一道晨昏线，朝向观者的一面是夜晚的灯火。 */
const SUN = new THREE.Vector3(0.45, 0.55, -0.7).normalize();
/** 轨道画在正对观者的平面上，上沿略向后倒，看起来有纵深。 */
const TILT = new THREE.Euler(-0.28, 0, 0);
const R = 3;
const WHITE = new THREE.Color("#e9eef2");
const SAGE = new THREE.Color("#8fbfac");

/** 轨道平面上的一点：半径、自正上方起算的角度（度，向右为正）、离开平面的深度。尺度不按真实比例。 */
const at = (radius: number, degrees: number, depth = 0) => {
  const a = THREE.MathUtils.degToRad(degrees);
  return new THREE.Vector3(radius * Math.sin(a), radius * Math.cos(a), depth);
};

const LEO = 3.55;
const MID = 4.05;
const GEO = 5.0;
const DOCK = at(MID, 2);
const SINGLE = at(GEO, 36);
const RESCUE = at(GEO, 16, 0.1);
const BROKEN = at(LEO, -30);
const DEBRIS = at(4.45, 50, 0.1);
const LAUNCH = at(R, -14);
const MOON = new THREE.Vector3(3.6, 9.4, -10);
const LUNAR_DOCK = MOON.clone().add(new THREE.Vector3(-1.2, -0.5, 0.6));
/**
 * 全景的机位、注视点与视场角。从远处用窄视场看，画面里的地球与轨道不被透视拉歪。
 * 列表不显示时，地球上沿、星坞、两圈轨道、月球与左侧舰队这一块铺满全屏（巡览的各幕）；
 * 列表显示时，镜头右移、视场略放宽，同一块内容摆在列表左边，不被列表盖住。
 */
const WIDE_EYE = new THREE.Vector3(1.6, 2.3, 19.8);
const WIDE_TARGET = new THREE.Vector3(0.1, 4.8, 0);
const WIDE_FOV = 17.4;
const SHELF_TARGET = new THREE.Vector3(1.4, 4.68, 0.04);
const SHELF_FOV = 19.4;
/**
 * 取景是按这个宽高比定的。窗口比它更窄（手机竖屏）时，把纵向视场角放大到横向看得见的范围不变，
 * 地球、星坞与两圈轨道照样完整地落在画面里，多出来的是上下的天空。
 */
const FRAMED_ASPECT = 1.45;
const framed = (fov: number, aspect: number) => (aspect >= FRAMED_ASPECT ? fov : THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * (FRAMED_ASPECT / aspect))));
/** 列表显示时内容向左让出的角度（弧度的正切），聚焦某一项时按机位远近换成平移 */
const SHELF_SHIFT = 0.0657;
/** 聚焦一项服务时机位离注视点的远近按全景的视场角缩放 */
const NEAR = Math.tan(THREE.MathUtils.degToRad(12)) / Math.tan(THREE.MathUtils.degToRad(WIDE_FOV / 2));
/** 全景机位的右、上、朝向观者三个方向 */
const [RIGHT, UPWARD, BACK] = (() => {
  const back = WIDE_EYE.clone().sub(WIDE_TARGET).normalize();
  const right = new THREE.Vector3(0, 1, 0).cross(back).normalize();
  return [right, back.clone().cross(right), back];
})();
/** 全景视线向右、向上偏这么多度的方向 */
const aside = (right: number, up: number) =>
  WIDE_TARGET.clone().sub(WIDE_EYE).normalize().addScaledVector(RIGHT, Math.tan(THREE.MathUtils.degToRad(right))).addScaledVector(UPWARD, Math.tan(THREE.MathUtils.degToRad(up))).normalize();
/**
 * 画面里的太阳，在月球右上方：铺满全屏时在画面右上角，列表显示时在列表上方。两种取景之间跟着镜头过渡。
 * 照亮地球的仍是 SUN，两者相差二十来度，画面上看不出来。
 */
const SUN_FULL = aside(10.3, 6.45);
const SUN_SHELF = aside(13.4, 8.1);
/** 月球的受光方向：从右上方偏前照过来，看上去是一轮凸月，陨坑的明暗与贴图里画好的一致 */
const MOONLIGHT = RIGHT.clone().multiplyScalar(0.8).addScaledVector(UPWARD, 0.45).addScaledVector(BACK, 0.4).normalize();
/** 月球轨道与月面一项：从星坞出发、经地月之间到月轨星坞的转移轨道（轨道平面坐标，与其他航迹画在一起） */
const LUNAR_ROUTE = (() => {
  const back = new THREE.Quaternion().setFromEuler(TILT).invert();
  const start = at(MID, 2).applyEuler(TILT);
  const bend = new THREE.Vector3(1.6, 8.0, -3.5);
  const middle = start.clone().multiplyScalar(0.25).addScaledVector(bend, 0.5).addScaledVector(LUNAR_DOCK, 0.25);
  return [start, middle, LUNAR_DOCK].map((point) => point.clone().applyQuaternion(back));
})();
/**
 * 星坞平台是蜂窝状的桁架（星坞自身的坐标，蜂窝躺在 XZ 平面上）：六边形的每条边是一节桁架梁，
 * 交汇处是节点核心舱，机械臂在梁上行走和作业。
 * `SEGMENT` 是一节梁的长度，`TUBE` 是梁截面的半高，梁的上表面在 y = TUBE。
 */
const SEGMENT = 0.26;
const TUBE = 0.024;
/** 相邻两个蜂窝格中心相距的一半 */
const HALF = (SEGMENT * Math.sqrt(3)) / 2;
/** 蜂窝格的中心，以格距为单位（横向 1.5 节梁长，纵向 HALF）；整片沿 Z 平移，让最靠近观者的一节梁落在 z = APOTHEM */
const CELLS: [column: number, row: number][] = [[0, 2], [0, 0], [0, -2], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 0], [-2, 0]];
/** 朝向观者的那一节梁离平台中心的距离 */
const APOTHEM = 0.48;
/** 平台横向的半宽，太阳翼从这里向外伸 */
const RING = 2.5 * SEGMENT;
/** 星座舰队在近地轨道上走过的角度范围：从左侧渐显，到右侧渐隐。 */
const FLEET_FROM = -108;
const FLEET_TO = -14;

/** 六种服务各自走过的路径（轨道平面坐标）。集中作业是绕星坞的一圈。 */
const ROUTES: Record<number, THREE.Vector3[]> = {
  1: [DOCK, at(4.45, 14, 0.25), at(4.85, 28, 0.1), SINGLE],
  2: Array.from({ length: 25 }, (_, i) => DOCK.clone().add(new THREE.Vector3(Math.cos((i / 24) * Math.PI * 2) * 0.72, Math.sin((i / 24) * Math.PI * 2) * 0.14, Math.sin((i / 24) * Math.PI * 2) * 0.5))),
  3: [DOCK, at(4.35, 6, -0.25), at(4.75, 11, -0.1), RESCUE],
  4: [BROKEN, at(LEO + 0.1, -22), at(LEO + 0.3, -12), DOCK],
  5: [LAUNCH, at(3.25, -11), at(3.7, -6), DOCK],
  6: [DOCK, at(4.1, 22, 0.1), at(4.3, 38, 0.15), DEBRIS],
  7: LUNAR_ROUTE,
};
/** 每一项服务的航迹在下滑时出现的先后（进度区间）。 */
const APPEAR: Record<number, [number, number]> = { 2: [0.08, 0.18], 5: [0.26, 0.36], 4: [0.28, 0.38], 1: [0.32, 0.42], 3: [0.35, 0.45], 6: [0.38, 0.48], 7: [0.44, 0.54] };
/** 标在画面上的名字所在的位置（轨道平面坐标）与出现的进度区间；名字按同样的次序写在 lib/company.ts 的 PANORAMA.places。 */
const PLACES: [where: THREE.Vector3, from: number, to: number][] = [
  [at(MID - 0.8, 2), 0.2, 0.3],
  [at(GEO + 0.45, 36), 0.32, 0.42],
  [at(LEO + 0.5, -60), 0.2, 0.3],
  [at(4.45 - 0.5, 54), 0.38, 0.48],
];
/** 下滑进度到这里时全景成形，可以点选聚焦。 */
const FORMED = 0.58;
/** 下滑进度到这里时全景与列表都已完整展开；此后进度不再回退 */
const SETTLED = 0.64;
/** 自动巡览的节拍，毫秒：开场停留、拉远、全景成形后停一下、每一项停留、最后回到全景停留 */
/** 入场时自己放的那一段运镜：从平台与星座已在画面里的中景（进度 from）拉远到全景，不经过开场的近景，也不停顿；pull 是这一段走多久，秒 */
const ENTRY = { from: 0.27, pull: 4.2 };
const TOUR = { hold: 1200, pull: 2600, dwell: 2800, finale: 1600, sweep: 700, close: 2500 };
/** 个别几项多停一会儿，毫秒：第六项（碎片）离得远、第七项（月球）路最长，镜头到了还要看一眼 */
const LINGER: Record<number, number> = { 6: 1200, 7: 1400 };
/** 巡览里各项依次从何时开始（自开场停留结束起算），末尾一个数是全部走完的时刻 */
const STARTS = ECOSYSTEM.reduce((starts, service) => [...starts, starts.at(-1)! + TOUR.dwell + (LINGER[service.no] ?? 0)], [0]);
/** 巡览时镜头换目标走多久，毫秒：比平时点选快，一项只停不到三秒，路上不能耗掉一大半；整段巡览不超过三十秒 */
const TOUR_TRAVEL_MS: [number, number] = [1200, 1900];
/** 巡览的一幕：开场的平台近景、聚焦某一项服务（编号）、最后的全景 */
type Act = "close" | number | "final";
/** 镜头换一个目标时走多久，毫秒：按要走的距离在这个范围里取，缓进缓出 */
const TRAVEL_MS: [number, number] = [2600, 4600];
/** 到了之后继续缓慢推近，这段时间里推近的比例 */
const DRIFT = { ms: 7000, share: 0.08 };
/** 中止巡览的按键：会让页面滚动的那些 */
const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

const earthVertex = `
varying vec2 vUv; varying vec3 vNormal;
void main(){ vUv=uv; vNormal=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`;
const earthFragment = `
uniform sampler2D day; uniform sampler2D night; uniform vec3 sun;
varying vec2 vUv; varying vec3 vNormal;
void main(){
  float light=dot(normalize(vNormal),sun);
  float mixer=smoothstep(-.15,.25,light);
  vec3 d=texture2D(day,vUv).rgb*(.22+.9*max(light,0.));
  vec3 n=texture2D(night,vUv).rgb*vec3(1.1,1.0,.9)*1.5;
  gl_FragColor=vec4(mix(n,d,mixer),1.);
}`;
const glowVertex = `
varying vec3 vNormal; varying vec3 vView;
void main(){ vec4 world=modelMatrix*vec4(position,1.); vNormal=normalize(mat3(modelMatrix)*normal); vView=normalize(cameraPosition-world.xyz); gl_Position=projectionMatrix*viewMatrix*world; }`;
const glowFragment = `
uniform vec3 sun; varying vec3 vNormal; varying vec3 vView;
void main(){
  float rim=pow(1.-max(dot(vNormal,vView),0.),2.6);
  float lit=.25+.75*smoothstep(-.3,.6,dot(vNormal,sun));
  gl_FragColor=vec4(vec3(.42,.66,1.)*rim*lit*1.5,rim*lit);
}`;

const moonVertex = earthVertex;
const moonFragment = `
uniform sampler2D map; uniform vec3 light; uniform float opacity;
varying vec2 vUv; varying vec3 vNormal;
void main(){
  float d=dot(normalize(vNormal),light);
  float lit=smoothstep(-.05,.32,d)*(.3+.8*max(d,0.));
  vec3 c=texture2D(map,vUv).rgb;
  gl_FragColor=vec4(c*(.045+1.3*lit),opacity);
}`;

/** 可复现的伪随机数 */
const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/**
 * 月面贴图（等距柱状投影）：月壤的细颗粒、几片月海、四百来个陨坑和两处辐射纹。月海集中在朝向观者的一侧；
 * 陨坑按右上方来光画出明暗——坑内右上壁背光、左下壁受光。是按随机种子画的示意图，不是月面影像。
 */
function moonTexture() {
  const [W, H] = [2048, 1024];
  const k = W / 1024; // 下面的尺寸按 1024 宽写
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d")!;
  const rand = seeded(20261203);
  g.fillStyle = "#8e8a84";
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 52000; i++) {
    const size = (rand() * 2.4 + 0.5) * k * 0.7;
    g.fillStyle = rand() < 0.5 ? `rgba(255,252,246,${0.03 + rand() * 0.06})` : `rgba(0,0,0,${0.03 + rand() * 0.07})`;
    g.fillRect(rand() * W, rand() * H, size, size);
  }
  // 月海：贴图 u≈0.25 一带朝向观者
  const maria: [number, number, number, number][] = [
    [210, 170, 95, 60], [300, 205, 70, 48], [255, 255, 60, 40], [170, 230, 52, 70], [330, 150, 48, 34], [140, 150, 40, 30], [360, 260, 36, 26], [700, 210, 60, 40], [820, 300, 44, 30],
  ];
  maria.forEach(([x, y, rx, ry]) => {
    [x, y, rx, ry] = [x * k, y * k, rx * k, ry * k];
    g.save();
    g.translate(x, y);
    g.scale(1, ry / rx);
    const shade = g.createRadialGradient(0, 0, 0, 0, 0, rx);
    shade.addColorStop(0, "rgba(46,44,42,0.62)");
    shade.addColorStop(0.65, "rgba(46,44,42,0.42)");
    shade.addColorStop(1, "rgba(46,44,42,0)");
    g.fillStyle = shade;
    g.beginPath();
    g.arc(0, 0, rx, 0, Math.PI * 2);
    g.fill();
    g.restore();
  });
  // 陨坑：小的多、大的少
  for (let i = 0; i < 900; i++) {
    const r = (Math.pow(rand(), 3.4) * 22 + 1.2) * k;
    const [x, y] = [rand() * W, 30 * k + rand() * (H - 60 * k)];
    const floor = g.createRadialGradient(x, y, 0, x, y, r);
    floor.addColorStop(0, "rgba(38,36,34,0.22)");
    floor.addColorStop(0.8, "rgba(38,36,34,0.16)");
    floor.addColorStop(1, "rgba(38,36,34,0)");
    g.fillStyle = floor;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = Math.max(1, r * 0.2);
    g.strokeStyle = "rgba(20,19,18,0.3)"; // 坑内右上壁背光
    g.beginPath();
    g.arc(x, y, r * 0.84, -Math.PI * 0.95, Math.PI * 0.05);
    g.stroke();
    g.strokeStyle = "rgba(240,236,228,0.24)"; // 坑内左下壁受光
    g.beginPath();
    g.arc(x, y, r * 0.84, Math.PI * 0.05, Math.PI * 1.05);
    g.stroke();
  }
  // 辐射纹：一处年轻的陨坑向外抛出的亮纹
  ([[250 * k, 400 * k]] as const).forEach(([x, y]) => {
    for (let n = 0; n < 40; n++) {
      const a = rand() * Math.PI * 2;
      const length = (24 + rand() * 80) * k;
      const ray = g.createLinearGradient(x, y, x + Math.cos(a) * length, y + Math.sin(a) * length);
      ray.addColorStop(0, "rgba(245,242,236,0.2)");
      ray.addColorStop(1, "rgba(245,242,236,0)");
      g.strokeStyle = ray;
      g.lineWidth = (0.6 + rand() * 1.4) * k;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * length, y + Math.sin(a) * length);
      g.stroke();
    }
    g.fillStyle = "rgba(250,248,242,0.7)";
    g.beginPath();
    g.arc(x, y, 3 * k, 0, Math.PI * 2);
    g.fill();
  });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

/** 太阳：亮白的日面、暖色的光晕和几道很淡的衍射芒。 */
function sunTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  const c = size / 2;
  const halo = g.createRadialGradient(c, c, 0, c, c, c);
  halo.addColorStop(0, "rgba(255,255,255,1)");
  halo.addColorStop(0.035, "rgba(255,255,250,1)");
  halo.addColorStop(0.07, "rgba(255,240,215,0.55)");
  halo.addColorStop(0.2, "rgba(255,214,170,0.16)");
  halo.addColorStop(0.5, "rgba(255,200,150,0.045)");
  halo.addColorStop(1, "rgba(255,200,150,0)");
  g.fillStyle = halo;
  g.fillRect(0, 0, size, size);
  g.globalCompositeOperation = "lighter";
  for (const [angle, length, alpha] of [[0, 1, 0.16], [Math.PI / 2, 0.55, 0.1], [Math.PI / 4, 0.4, 0.06], [-Math.PI / 4, 0.4, 0.06]] as const) {
    g.save();
    g.translate(c, c);
    g.rotate(angle);
    const streak = g.createLinearGradient(-c * length, 0, c * length, 0);
    streak.addColorStop(0, "rgba(255,230,200,0)");
    streak.addColorStop(0.5, `rgba(255,240,220,${alpha})`);
    streak.addColorStop(1, "rgba(255,230,200,0)");
    g.fillStyle = streak;
    g.fillRect(-c * length, -1.5, c * length * 2, 3);
    g.restore();
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

let glow: THREE.Texture | null = null;
/** 圆形的柔光贴图，给发光点用。 */
function glowTexture() {
  if (glow) return glow;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const g = canvas.getContext("2d")!;
  const gradient = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.22, "rgba(255,255,255,0.5)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gradient;
  g.fillRect(0, 0, 64, 64);
  glow = new THREE.CanvasTexture(canvas);
  return glow;
}

/** 一颗示意卫星：本体加两片太阳翼。 */
function satellite(scale: number, body = 0xd9d9de) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), new THREE.MeshStandardMaterial({ color: body, metalness: 0.6, roughness: 0.35 })));
  const panel = new THREE.MeshStandardMaterial({ color: 0x1c2a40, metalness: 0.4, roughness: 0.35, emissive: 0x05080f });
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.004, 0.04), panel);
    wing.position.x = side * 0.08;
    group.add(wing);
  }
  group.scale.setScalar(scale);
  return group;
}

/** 一节桁架梁：三根弦杆围成三角截面，之间是斜腹杆，上面铺一条走道。沿 X 方向，长度为 SEGMENT，合成一个几何体。 */
function trussBeam() {
  const parts: THREE.BufferGeometry[] = [];
  const rod = (from: THREE.Vector3, to: THREE.Vector3, radius: number) => {
    const geometry = new THREE.CylinderGeometry(radius, radius, from.distanceTo(to), 6);
    geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize()));
    geometry.translate((from.x + to.x) / 2, (from.y + to.y) / 2, (from.z + to.z) / 2);
    parts.push(geometry);
  };
  const half = SEGMENT / 2;
  const width = 0.02;
  const chords: [number, number][] = [[TUBE, width], [TUBE, -width], [-TUBE, 0]];
  chords.forEach(([y, z]) => rod(new THREE.Vector3(-half, y, z), new THREE.Vector3(half, y, z), 0.0035));
  // 腹杆只分四格、不加横档：格子再多，近看就是密密一片
  const bays = 4;
  for (let bay = 0; bay < bays; bay++) {
    const [x0, x1] = [-half + (bay / bays) * SEGMENT, -half + ((bay + 1) / bays) * SEGMENT];
    const [low, high] = bay % 2 ? [x1, x0] : [x0, x1];
    for (const z of [width, -width]) rod(new THREE.Vector3(low, -TUBE, 0), new THREE.Vector3(high, TUBE, z), 0.002);
  }
  const walkway = new THREE.BoxGeometry(SEGMENT, 0.003, width * 2);
  walkway.translate(0, TUBE - 0.0015, 0);
  parts.push(walkway);
  return merged(parts);
}

/** 把几个几何体并成一个（只取位置与法线），一节梁只占一次绘制。 */
function merged(parts: THREE.BufferGeometry[]) {
  const flat = parts.map((part) => (part.index ? part.toNonIndexed() : part));
  const count = flat.reduce((sum, part) => sum + part.getAttribute("position").count, 0);
  const position = new Float32Array(count * 3);
  const normal = new Float32Array(count * 3);
  let offset = 0;
  for (const part of flat) {
    position.set(part.getAttribute("position").array, offset);
    normal.set(part.getAttribute("normal").array, offset);
    offset += part.getAttribute("position").count * 3;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  parts.forEach((part) => part.dispose());
  return geometry;
}

/** 梁上一条示意的机械臂：两端的底座与拱起的两节臂杆，沿 X 方向站在梁的上表面。 */
function worker(material: THREE.Material) {
  const group = new THREE.Group();
  const reach = SEGMENT * 0.3;
  const top = new THREE.Vector3(0, reach * 0.8, 0);
  for (const side of [-1, 1]) {
    const foot = new THREE.Vector3(side * reach, 0.012, 0);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.024, 12), material);
    base.position.copy(foot);
    const link = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, foot.distanceTo(top), 8), material);
    link.position.copy(foot).add(top).multiplyScalar(0.5);
    link.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(foot).normalize());
    group.add(base, link);
  }
  const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 8), material);
  elbow.position.copy(top);
  group.add(elbow);
  return group;
}

/**
 * 星坞平台：蜂窝状的桁架。每条边是一节桁架梁，三个蜂窝格共用的交点上是节点核心舱，其余交点是接头；
 * 外沿留着几节伸出去的梁，表示平台还在往外拼；另有几条机械臂分散在梁上。两侧伸出太阳翼。
 * 蜂窝躺在 XZ 平面上，朝向观者（+Z）的一节梁居中。
 */
function dockyard() {
  const group = new THREE.Group();
  // 桁架压暗一档：近看时白色的机械臂跳出来，身后的格子退到后面
  const metal = new THREE.MeshStandardMaterial({ color: 0x7c7f88, metalness: 0.85, roughness: 0.38 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x3a3d44, metalness: 0.6, roughness: 0.5 });
  const shell = new THREE.MeshStandardMaterial({ color: 0xe6e8ec, metalness: 0.5, roughness: 0.4 });
  const front = Math.max(...CELLS.map(([, row]) => row)) * HALF + HALF;
  const key = (x: number, z: number) => `${Math.round(x * 1000)},${Math.round(z * 1000)}`;
  const nodes = new Map<string, { at: THREE.Vector3; beams: number; cells: number }>();
  const edges = new Map<string, [THREE.Vector3, THREE.Vector3]>();
  const node = (at: THREE.Vector3) => {
    const id = key(at.x, at.z);
    if (!nodes.has(id)) nodes.set(id, { at, beams: 0, cells: 0 });
    return nodes.get(id)!;
  };
  const edge = (from: THREE.Vector3, to: THREE.Vector3) => {
    const id = [key(from.x, from.z), key(to.x, to.z)].sort().join("|");
    if (edges.has(id)) return;
    edges.set(id, [from, to]);
    node(from).beams++;
    node(to).beams++;
  };
  for (const [column, row] of CELLS) {
    const centre = new THREE.Vector3(column * 1.5 * SEGMENT, 0, row * HALF + APOTHEM - front);
    const corner = (k: number) => centre.clone().add(new THREE.Vector3(SEGMENT * Math.cos((k * Math.PI) / 3), 0, SEGMENT * Math.sin((k * Math.PI) / 3)));
    for (let k = 0; k < 6; k++) {
      edge(corner(k), corner(k + 1));
      node(corner(k)).cells++;
    }
  }
  // 外沿伸出去的几节梁：从只接了两节梁的交点沿第三个方向再接一节，不接在最靠前的那一节两端
  const middle = [...nodes.values()].reduce((sum, { at }) => sum.add(at), new THREE.Vector3()).divideScalar(nodes.size);
  [...nodes.values()]
    .filter(({ at, beams }) => beams === 2 && at.z < APOTHEM - HALF * 0.5)
    .filter((_, n) => n % 3 === 0)
    .forEach(({ at }) => {
      const joined = [...edges.values()].filter(([from, to]) => from.distanceTo(at) < 1e-3 || to.distanceTo(at) < 1e-3);
      const out = joined.reduce((sum, [from, to]) => sum.add(at.clone().sub(from.distanceTo(at) < 1e-3 ? to : from)), new THREE.Vector3()).normalize();
      if (out.dot(at.clone().sub(middle)) > 0) edge(at, at.clone().addScaledVector(out, SEGMENT));
    });

  const beam = trussBeam();
  const along = new THREE.Vector3(1, 0, 0);
  const arms = [...edges.values()].filter(([from, to]) => Math.abs(from.z + to.z) / 2 < APOTHEM - HALF * 0.5);
  [...edges.values()].forEach(([from, to]) => {
    const mesh = new THREE.Mesh(beam, metal);
    mesh.position.copy(from).add(to).multiplyScalar(0.5);
    mesh.rotation.y = -Math.atan2(to.z - from.z, to.x - from.x);
    group.add(mesh);
  });
  arms
    .filter((_, n) => n % 7 === 3)
    .forEach(([from, to]) => {
      const figure = worker(shell);
      figure.position.copy(from).add(to).multiplyScalar(0.5).setY(TUBE);
      figure.quaternion.setFromUnitVectors(along, to.clone().sub(from).normalize());
      group.add(figure);
    });
  for (const { at, beams, cells } of nodes.values()) {
    if (cells >= 3) {
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.07, 24), shell);
      core.position.copy(at);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0295, 0.0295, 0.014, 24), dark);
      band.position.copy(at);
      group.add(core, band);
    } else if (beams >= 2) {
      const joint = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, TUBE * 2, 6), dark);
      joint.position.copy(at);
      group.add(joint);
    }
  }
  const panel = new THREE.MeshStandardMaterial({ color: 0x1c2a40, metalness: 0.4, roughness: 0.35, emissive: 0x05080f });
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.006, 0.16), panel);
    wing.position.set(side * (RING + 0.36), 0, APOTHEM - front);
    group.add(wing);
  }
  return group;
}

/** 一组物体的淡入：记下每种材质原本的不透明度，按进度缩放。 */
class Fade {
  private readonly materials: [THREE.Material, number][] = [];
  add(...objects: THREE.Object3D[]) {
    objects.forEach((object) =>
      object.traverse((node) => {
        const material = (node as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(material) ? material : material ? [material] : []).forEach((m) => {
          m.transparent = true;
          this.materials.push([m, m.opacity]);
        });
      }),
    );
    return this;
  }
  set(level: number) {
    this.materials.forEach(([m, base]) => {
      m.opacity = base * level;
      const uniforms = (m as THREE.ShaderMaterial).uniforms;
      if (uniforms?.opacity) uniforms.opacity.value = base * level;
      m.visible = level > 0.002;
    });
  }
}

/**
 * 星坞生态全景。这一段只占一屏，不占滚动行程：大半进了视口时，镜头自己从平台的中景拉远，放一遍（平台近景只在巡览里出现），
 * 近地轨道的星座舰队、地球同步轨道的高价值单星、碎片与远方的月球轨道星坞依次出现，组成全景；
 * 全景成形后，点选右侧的一项服务，镜头飞到那条航迹上，再点一次回到全景。画面不接拖拽和滚轮。
 * 全景完整展开之后就留在那里，滚走再回来不重放。
 * 「巡览」不进全屏，从平台近景开始把这一段完整走一遍：拉远成全景，依次聚焦每一项，再回到全景，用于演示与录屏；
 * 入口在全景成形后的导语下面。
 * 地址带 `?tour=ecosystem` 时进页面就开始（不进全屏）。巡览每一帧按当前的布局定位，中途切换全屏、改窗口大小都不走偏；
 * 在这一段里点按、滚动或按翻页键会中止巡览，点页头的全屏按钮不会。
 * 进度在绘制循环里按时间推，叠在画面上的文字也在循环里直接改写样式，滚动时不重绘组件。
 */
export function Ecosystem() {
  const box = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(() => new URLSearchParams(window.location.search).get("tour") === "ecosystem");
  useEffect(() => {
    const element = box.current;
    if (armed || !element) return;
    // 建画面要占主线程一百多毫秒：放在首屏载完、停在首屏的空当里做，不等滚到跟前——滚动途中建会卡一下。
    // 首屏还没载完就滚到附近的，照旧当场建。地址里要求巡览时直接建
    const watch = new IntersectionObserver(([entry]) => entry?.isIntersecting && setArmed(true), { root: element.closest("[data-scroller]"), rootMargin: "150% 0px 150% 0px" });
    watch.observe(element);
    let wait = 0;
    const arm = () => (wait = window.setTimeout(() => setArmed(true), 1200));
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      watch.disconnect();
      window.clearTimeout(wait);
      window.removeEventListener("load", arm);
    };
  }, [armed]);
  return armed ? <Panorama /> : <section id="ecosystem" ref={box} className="h-dvh bg-black" />;
}

function Panorama() {
  // 巡览时的进度由巡览自己给，不看入场的那一次拉远
  const forced = useRef<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const hud = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [formed, setFormed] = useState(false);
  const [touring, setTouring] = useState(false);
  useEffect(() => {
    if (!formed && !touring) setPicked(null);
  }, [formed, touring]);
  const chosen = useRef<number | null>(null);
  chosen.current = picked;
  // 最后的全景里依次点亮的那条航迹
  const [swept, setSwept] = useState<number | null>(null);
  const sweeping = useRef<number | null>(null);
  // 巡览最后回到全景时，右侧列表已经露出了几项：随航迹逐条点亮一项一项出现，全部点亮后标题才出来。不在这一幕时为空
  const [bared, setBared] = useState<number | null>(null);
  const baring = useRef<number | null>(null);
  // 巡览走到哪一幕；不在巡览时为空。绘制循环读 ref，配文按 state 渲染
  const [act, setAct] = useState<Act | null>(null);
  const acting = useRef<Act | null>(null);
  // 鼠标停在列表的哪一项上：这一项的航迹高亮，其余弱化
  const [hovered, setHovered] = useState<number | null>(null);
  const hovering = useRef<number | null>(null);
  hovering.current = hovered;
  const stopTour = useRef<(() => void) | null>(null);
  const tour = useCallback((fullscreen: boolean) => {
    stopTour.current?.();
    const scroller = document.querySelector<HTMLElement>("[data-scroller]");
    const box = section.current;
    if (!scroller || !box) return;
    // 这一段在滚动容器里的进度对应的滚动位置，每次按当前布局现算
    const place = (progress: number) => {
      forced.current = progress;
      const top = box.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
      const want = top + Math.max(0, box.offsetHeight - window.innerHeight) * progress;
      if (Math.abs(scroller.scrollTop - want) > 0.5) scroller.scrollTop = want;
    };
    const formed = FORMED + 0.04;
    const finale = TOUR.hold + STARTS.at(-1)!;
    const total = finale + TOUR.finale + TOUR.sweep * ECOSYSTEM.length + TOUR.close;
    let start = Infinity;
    let frame = 0;
    let shown: number | null = null;
    let staged: Act | null = null;
    let lit: number | null = null;
    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      const t = now - start;
      if (t >= total) return stop();
      // 开场停一会儿，然后镜头直接飞向第一项；滚动进度同时走到全景成形，各条航迹随之出现
      const pulling = Math.min(1, Math.max(0, (t - TOUR.hold) / TOUR.pull));
      place(formed * (pulling < 0.5 ? 4 * pulling ** 3 : 1 - (-2 * pulling + 2) ** 3 / 2));
      const item = STARTS.findIndex((_, n) => t - TOUR.hold < STARTS[n + 1]!);
      const scene: Act = t < TOUR.hold ? "close" : item >= 0 && item < ECOSYSTEM.length ? ECOSYSTEM[item]!.no : "final";
      const want = typeof scene === "number" ? scene : null;
      if (want !== shown) setPicked((shown = want));
      if (scene !== staged) setAct((acting.current = staged = scene));
      // 全景留到最后：镜头回到全景、列表出现，随后按 1 到 7 的次序把各条航迹依次点亮一下
      const order = Math.floor((t - finale - TOUR.finale) / TOUR.sweep);
      const glow = order >= 0 && order < ECOSYSTEM.length ? ECOSYSTEM[order]!.no : null;
      if (glow !== lit) setSwept((sweeping.current = lit = glow));
      // 露到第几项；最后一条航迹也点亮完、全部亮起之后再加一，标题这时才出来
      const bare = scene === "final" ? Math.min(ECOSYSTEM.length + 1, Math.max(0, order + 1)) : null;
      if (bare !== baring.current) setBared((baring.current = bare));
    };
    const begun = performance.now();
    const onWheel = () => performance.now() - begun > 800 && stop(); // 刚点下时触控板的惯性滚动不算
    const onKey = (event: KeyboardEvent) => SCROLL_KEYS.has(event.key) && stop();
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (target?.closest?.("[data-tour]")) return;
      if (target?.closest?.("#ecosystem, [data-navigator]")) stop();
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      scroller.style.cursor = "";
      delete document.documentElement.dataset.touring;
      stopTour.current = null;
      acting.current = null;
      forced.current = null;
      sweeping.current = null;
      baring.current = null;
      setBared(null);
      setSwept(null);
      setAct(null);
      setTouring(false);
    };
    stopTour.current = stop;
    setTouring(true);
    setPicked(null);
    setAct((acting.current = "close"));
    scroller.style.cursor = "none"; // 录屏时不拍进指针
    document.documentElement.dataset.touring = ""; // 页头与分段指示器淡出
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    // 先回到开场；要进全屏的，等全屏的过渡结束再起算，全屏迟迟没有反应（被拒或挂起）时照常开始
    place(0);
    frame = requestAnimationFrame(step);
    const go = () => {
      if (stopTour.current === stop && start === Infinity) start = performance.now();
    };
    if (fullscreen && !document.fullscreenElement) {
      document.addEventListener("fullscreenchange", () => window.setTimeout(go, 700), { once: true });
      document.documentElement.requestFullscreen().catch(go);
      window.setTimeout(go, 3000);
    } else go();
  }, []);
  useEffect(() => () => stopTour.current?.(), []);
  const copy = useCopy(PANORAMA);
  const services = useCopy(ECOSYSTEM);
  // 地址里要求巡览时，等画面载入后开始
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("tour") !== "ecosystem") return;
    const wait = window.setTimeout(() => tour(false), 1500);
    return () => window.clearTimeout(wait);
  }, [tour]);

  useEffect(() => {
    const element = host.current!;
    const box = section.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = room.texture;
    scene.environmentIntensity = 0.3;
    const camera = new THREE.PerspectiveCamera(26, 1, 0.01, 400);
    scene.add(new THREE.AmbientLight(0x8090b0, 0.3));
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.6);
    sunLight.position.copy(SUN).multiplyScalar(10);
    scene.add(sunLight);

    // 银河星图作背景
    // 三张大图（各 4096×2048）在后台线程解码，到了再交给显卡：不在滚动途中占着主线程解码。
    // 交给显卡每张也要五十毫秒上下，一张一张隔开送，不连着卡三帧
    let gone = false;
    let warmed = false;
    let sending = Promise.resolve();
    const send = (map: THREE.Texture) =>
      (sending = sending.then(
        () =>
          new Promise<void>((done) =>
            window.setTimeout(() => {
              if (!gone) renderer.initTexture(map);
              warmed = false; // 贴图到了再画一帧：星图转成立方体贴图之类的活也在这时做掉
              done();
            }, 150),
          ),
      ));
    const bitmaps = new THREE.ImageBitmapLoader();
    bitmaps.setOptions({ imageOrientation: "flipY" });
    const picture = (url: string) => {
      const map = new THREE.Texture();
      map.flipY = false; // 位图解码时已经翻过
      bitmaps.load(url, (bitmap) => {
        if (gone) return bitmap.close();
        map.image = bitmap;
        map.needsUpdate = true;
        void send(map);
      });
      return map;
    };
    const sky = picture(asset("/media/star-map.jpg"));
    sky.mapping = THREE.EquirectangularReflectionMapping;
    sky.colorSpace = THREE.SRGBColorSpace;
    scene.background = sky;
    scene.backgroundIntensity = 0.42;
    scene.backgroundRotation.set(0.5, 2.1, 0.35);

    // 画面里的太阳：放得很远，镜头怎么走它都在同一个方向上
    const sunMap = sunTexture();
    const sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunMap, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    sunDisc.scale.setScalar(180 * 0.14);
    sunDisc.renderOrder = -1;
    scene.add(sunDisc);

    // 地球与大气
    const [day, night] = ["/media/earth-day.jpg", "/media/earth-night.jpg"].map((url) => {
      const map = picture(asset(url));
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 8;
      return map;
    }) as [THREE.Texture, THREE.Texture];
    const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 160, 80), new THREE.ShaderMaterial({ uniforms: { day: { value: day }, night: { value: night }, sun: { value: SUN } }, vertexShader: earthVertex, fragmentShader: earthFragment }));
    earth.rotation.set(0.5, 0, 0.41);
    scene.add(earth);
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.035, 128, 64), new THREE.ShaderMaterial({ uniforms: { sun: { value: SUN } }, vertexShader: glowVertex, fragmentShader: glowFragment, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })));

    // 轨道平面
    const plane = new THREE.Group();
    plane.rotation.copy(TILT);
    scene.add(plane);
    const rings = new Fade();
    for (const [radius, opacity, dashed] of [
      [LEO, 0.32, true],
      [MID, 0.2, false],
      [GEO, 0.26, true],
    ] as const) {
      const points = Array.from({ length: 361 }, (_, i) => at(radius, i));
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), dashed ? new THREE.LineDashedMaterial({ color: WHITE, dashSize: 0.12, gapSize: 0.09, transparent: true, opacity }) : new THREE.LineBasicMaterial({ color: WHITE, transparent: true, opacity }));
      line.computeLineDistances();
      plane.add(line);
      rings.add(line);
    }

    // 星坞平台；蜂窝朝向观者的那一节梁上再站一条示意的机械臂
    const dock = dockyard();
    dock.position.copy(DOCK);
    dock.rotation.y = 0.2;
    plane.add(dock);
    const front = worker(new THREE.MeshStandardMaterial({ color: 0xe6e8ec, metalness: 0.5, roughness: 0.4 }));
    front.position.set(0, TUBE, APOTHEM);
    dock.add(front);
    const lamp = new THREE.PointLight(0xffffff, 1.2, 1.6, 1.6);
    lamp.position.set(0.2, 0.35, RING + 0.4);
    dock.add(lamp);

    // 近地轨道的星座舰队：沿轨道自左向右连续运行，进出画面时渐显渐隐
    const fleet = Array.from({ length: 16 }, () => {
      const sat = satellite(1.6);
      plane.add(sat);
      return { sat, fade: new Fade().add(sat) };
    });
    const broken = satellite(1.8, 0x8d6d66);
    broken.position.copy(BROKEN);
    plane.add(broken);
    const brokenFade = new Fade().add(broken);

    // 地球同步轨道上的高价值单星与碎片
    const singles = [SINGLE, RESCUE].map((where) => {
      const sat = satellite(5, 0xe4e4e8);
      sat.position.copy(where);
      sat.lookAt(0, 0, 0);
      plane.add(sat);
      return sat;
    });
    const singleFade = new Fade().add(...singles);
    const debris = Array.from({ length: 11 }, () => {
      const bit = new THREE.Mesh(new THREE.TetrahedronGeometry(0.05 + Math.random() * 0.07), new THREE.MeshStandardMaterial({ color: 0x8d8b88, roughness: 0.8 }));
      bit.position.copy(DEBRIS).add(new THREE.Vector3().randomDirection().multiplyScalar(0.12 + Math.random() * 0.38));
      plane.add(bit);
      return bit;
    });
    const debrisFade = new Fade().add(...debris);
    const rescuer = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), new THREE.MeshStandardMaterial({ color: 0xe6e6ea, metalness: 0.7, roughness: 0.25 }));
    plane.add(rescuer);
    const rocket = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0xe0e0e0, metalness: 0.4, roughness: 0.4 }));
    plane.add(rocket);
    const rescueFade = new Fade().add(rescuer);
    const launchFade = new Fade().add(rocket);

    // 六条航迹：细虚线加三个流动的光点
    const flows = ECOSYSTEM.map((service) => {
      const curve = new THREE.CatmullRomCurve3(ROUTES[service.no]!, service.no === 2);
      const material = new THREE.LineDashedMaterial({ color: WHITE.clone(), dashSize: 0.1, gapSize: 0.07, transparent: true, opacity: 0 });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(160)), material);
      line.computeLineDistances();
      plane.add(line);
      const dots = [0, 1, 2].map(() => {
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: WHITE.clone(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
        sprite.scale.setScalar(0.13);
        plane.add(sprite);
        return sprite;
      });
      return { service, curve, material, dots, badge: curve.getPoint(service.no === 2 ? 0.3 : 0.55), lit: 0 };
    });

    // 远方：月球与月球轨道星坞
    // 月面的贴图是现画的（两千像素宽、九百个陨坑），要几十毫秒：月球在拉远的后半段才出现，等主线程空下来再画
    let moonMap: THREE.Texture | null = null;
    const paint = () => {
      moonMap = moonTexture();
      moon.material.uniforms.map!.value = moonMap;
      void send(moonMap);
    };
    const idle = typeof window.requestIdleCallback === "function";
    const painting = idle ? window.requestIdleCallback(paint, { timeout: 1500 }) : window.setTimeout(paint, 400);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.8, 96, 48), new THREE.ShaderMaterial({ uniforms: { map: { value: null as THREE.Texture | null }, light: { value: MOONLIGHT }, opacity: { value: 1 } }, vertexShader: moonVertex, fragmentShader: moonFragment, transparent: true }));
    moon.position.copy(MOON);
    moon.rotation.y = -0.25;
    scene.add(moon);
    // 月面上的基地：受光一侧靠近明暗交界处的一点灯光
    const outpost = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xfff1dc, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    outpost.position.copy(MOON).addScaledVector(new THREE.Vector3(-0.25, 0.05, 1).normalize(), 0.81);
    outpost.scale.setScalar(0.06);
    scene.add(outpost);
    const lunarDock = dockyard();
    lunarDock.scale.setScalar(0.45);
    lunarDock.position.copy(LUNAR_DOCK);
    scene.add(lunarDock);
    const far = new Fade().add(moon, lunarDock, outpost);

    const fit = () => {
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(element);
    let near = false;
    // 各种材质的着色器先在后台编译好再开始画：头一帧不必停下来等编译
    // 编好之后不管在不在视口里都先画一帧，把几何体和贴图送进显卡：真正滚到时头一帧不再补这些
    let ready = false;
    const begin = () => (ready = true);
    renderer.compileAsync(scene, camera).then(begin, begin);
    const visible = new IntersectionObserver(([entry]) => (near = !!entry?.isIntersecting), { root: box.closest("[data-scroller]"), rootMargin: "20% 0px 20% 0px" });
    visible.observe(box);

    // 机位：开场的平台近景与全景，按进度插值；点选一项服务时飞向它的航迹。
    // 视场角取得窄、机位放得远，画面边缘的地球与轨道不被透视拉歪。
    scene.updateMatrixWorld(true);
    // 开场的机位在平台斜上方，往平台里面看：带一点俯视，蜂窝格、节点核心舱和梁上的机械臂都在画面里
    const closeTarget = dock.localToWorld(new THREE.Vector3(0.05, 0.02, -0.12));
    const closeEye = closeTarget.clone().add(new THREE.Vector3(0.62, 0.74, 1.62));
    const [wideEye, backward] = [WIDE_EYE, BACK];
    const wideTarget = new THREE.Vector3();
    let unveiled = 1; // 全景标题露出的程度：平时是 1，巡览最后一幕先压到 0
    let shelf = 0; // 列表显示的程度，镜头据此在两种全景取景之间过渡
    // 镜头换目标时从哪里出发、何时出发、走多久；目标是聚焦的那一项，或全景
    let goal: number | null = null;
    const fromEye = new THREE.Vector3();
    const fromLook = new THREE.Vector3();
    let fromFov = 30;
    let changed = -Infinity;
    let travel = 1;
    const sunward = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const eye = closeEye.clone();
    const look = closeTarget.clone();
    const wantEye = new THREE.Vector3();
    const wantLook = new THREE.Vector3();
    const world = new THREE.Vector3();
    const ray = new THREE.Vector3();
    const behind = (point: THREE.Vector3) => {
      ray.copy(point).sub(camera.position);
      const t = -camera.position.dot(ray) / ray.lengthSq();
      return t > 0 && t < 1 && camera.position.clone().addScaledVector(ray, t).length() < R;
    };
    const style = (node: HTMLElement | null, opacity: number, lift = 0) => {
      if (!node) return;
      node.style.opacity = String(opacity);
      if (lift) node.style.transform = `translate3d(0, ${lift}px, 0)`;
    };
    let wasFormed = false;
    let settled = false;
    // 入场的拉远走了多久，秒；这一段大半进了视口才起算
    let entered = -1;
    let last = performance.now();
    const started = last;
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!ready || (!near && warmed)) return;
      warmed = true;
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const time = (now - started) / 1000;
      const rect = box.getBoundingClientRect();
      // 这一段只占一屏，不占滚动行程：大半进了视口，就自己从中景拉远成全景，放一遍
      if (entered < 0 && rect.top < window.innerHeight * 0.45 && rect.bottom > window.innerHeight * 0.55) entered = 0;
      else if (entered >= 0) entered += dt;
      const entering = entered < 0 ? 0 : Math.min(1, entered / ENTRY.pull);
      const travelled = ENTRY.from + (SETTLED + 0.01 - ENTRY.from) * entering * entering * (3 - 2 * entering);
      const scrolled = acting.current != null && forced.current != null ? forced.current : travelled;
      // 全景完整展开之后就留在那里：再往回滚也不退回开场的近景（巡览自己控制进度，不受此限）
      if (scrolled >= SETTLED) settled = true;
      const progress = settled && acting.current == null ? Math.max(scrolled, SETTLED) : scrolled;
      const picked = chosen.current;
      if (progress > FORMED !== wasFormed) {
        wasFormed = progress > FORMED;
        setFormed(wasFormed);
      }

      const pull = span(progress, 0.03, FORMED);
      const ease = pull < 0.5 ? 4 * pull ** 3 : 1 - (-2 * pull + 2) ** 3 / 2;
      const midTour = acting.current != null && acting.current !== "final";
      const listed = midTour ? 0 : span(progress, 0.55, 0.62);
      // 竖屏时列表排在画面底部，画面不必向左让
      const narrow = camera.aspect < 1;
      shelf += ((narrow ? 0 : listed) - shelf) * (1 - Math.exp(-dt * 3));
      wideTarget.lerpVectors(WIDE_TARGET, SHELF_TARGET, shelf);
      sunDisc.position.copy(WIDE_EYE).addScaledVector(sunward.lerpVectors(SUN_FULL, SUN_SHELF, shelf).normalize(), 180);
      wantEye.lerpVectors(closeEye, wideEye, ease);
      wantEye.y += Math.sin(Math.PI * ease) * 1.6; // 拉远时略向上抬，走一条弧线
      wantLook.lerpVectors(closeTarget, wideTarget, ease);
      const flow = picked == null ? null : flows.find((f) => f.service.no === picked);
      if (flow?.service.no === 7) {
        // 月球轨道与月面：对着月球与月轨星坞
        wantLook.copy(MOON).lerp(LUNAR_DOCK, 0.45).addScaledVector(RIGHT, 1.2).addScaledVector(UPWARD, 0.5);
        wantEye.copy(wantLook).addScaledVector(backward, 8.4 * NEAR).add(new THREE.Vector3(-0.6, -0.5, 0));
      } else if (flow) {
        plane.localToWorld(wantLook.copy(flow.curve.getPoint(flow.service.no === 2 ? 0 : 0.5)));
        wantEye.copy(wantLook).addScaledVector(backward, (flow.service.no === 2 ? 3.4 : 6.2) * NEAR).add(new THREE.Vector3(0.6, 0.5, 0));
      }
      const key = flow ? flow.service.no : null;
      if (key !== goal) {
        goal = key;
        fromEye.copy(camera.position);
        fromLook.copy(look);
        fromFov = camera.fov;
        changed = now;
        travel = acting.current != null ? THREE.MathUtils.clamp(1300 + 80 * fromEye.distanceTo(wantEye), ...TOUR_TRAVEL_MS) : THREE.MathUtils.clamp(2400 + 140 * fromEye.distanceTo(wantEye), ...TRAVEL_MS);
      }
      if (flow) {
        // 到了之后继续缓慢推近，镜头不停住
        const drift = Math.min(1, (now - changed) / DRIFT.ms);
        wantEye.sub(wantLook).multiplyScalar(1 - DRIFT.share * drift * (2 - drift)).add(wantLook);
        // 列表显示时，聚焦的内容也让到列表左边
        const aside = RIGHT.clone().multiplyScalar(SHELF_SHIFT * wantEye.distanceTo(wantLook) * shelf);
        wantEye.add(aside);
        wantLook.add(aside);
      }
      wantEye.sub(wantLook).applyAxisAngle(up, Math.sin(time * 0.07) * 0.027 * ease).add(wantLook);
      // 换目标时按时间走一条缓进缓出的曲线；到了之后紧跟目标（滚动时略带平滑），快慢按真实时间算
      const wantFov = framed(THREE.MathUtils.lerp(30, THREE.MathUtils.lerp(WIDE_FOV, SHELF_FOV, shelf), ease), camera.aspect);
      const going = Math.min(1, (now - changed) / travel);
      if (going < 1) {
        const glide = going * going * going * (going * (going * 6 - 15) + 10);
        eye.lerpVectors(fromEye, wantEye, glide);
        look.lerpVectors(fromLook, wantLook, glide);
        camera.fov = THREE.MathUtils.lerp(fromFov, wantFov, glide);
      } else {
        const rate = 1 - Math.exp(-dt * (flow || progress > FORMED + 0.02 ? 6 : 12));
        eye.lerp(wantEye, rate);
        look.lerp(wantLook, rate);
        camera.fov = wantFov;
      }
      camera.position.copy(eye);
      camera.updateProjectionMatrix();
      camera.lookAt(look);

      earth.rotateY(dt * 0.02);
      lunarDock.rotation.y = time * 0.3;
      const fleetLevel = span(progress, 0.2, 0.3);
      fleet.forEach(({ sat, fade }, i) => {
        const t = (time * 0.018 + i / fleet.length) % 1;
        sat.position.copy(at(LEO + (i % 3) * 0.05, THREE.MathUtils.lerp(FLEET_FROM, FLEET_TO, t), (i % 2 ? 1 : -1) * 0.06));
        sat.lookAt(0, 0, 0);
        fade.set(fleetLevel * Math.min(1, Math.sin(Math.PI * t) * 2.2));
      });
      brokenFade.set(fleetLevel);
      debris.forEach((bit, i) => bit.rotation.set(time * 0.3 + i, time * 0.2, 0));

      rings.set(span(progress, 0.12, 0.24));
      singleFade.set(span(progress, 0.32, 0.42));
      debrisFade.set(span(progress, 0.38, 0.48));
      far.set(span(progress, 0.44, 0.54));
      const lit = picked ?? hovering.current ?? sweeping.current;
      // 依次点亮时其余航迹只稍稍压暗，全景照样看得清
      const dim = picked ?? hovering.current ? 0.1 : 0.32;
      flows.forEach((f) => {
        const [from, to] = APPEAR[f.service.no]!;
        const focus = lit == null || lit === f.service.no ? 1 : dim;
        f.lit = THREE.MathUtils.lerp(f.lit, span(progress, from, to) * focus, 1 - Math.exp(-dt * 6));
        const on = lit === f.service.no;
        f.material.opacity = 0.85 * f.lit;
        f.material.color.copy(on ? SAGE : WHITE);
        f.dots.forEach((dot, k) => {
          const t = (time * (f.service.no === 2 ? 0.12 : 0.18) + k / 3) % 1;
          dot.position.copy(f.curve.getPoint(t));
          dot.material.opacity = f.lit * Math.sin(Math.PI * (f.service.no === 2 ? 0.5 : t));
          dot.material.color.copy(on ? SAGE : WHITE);
          dot.scale.setScalar(on ? 0.22 : 0.13);
        });
        if (f.service.no === 3) {
          rescuer.position.copy(f.curve.getPoint((time * 0.06) % 1));
          rescueFade.set(f.lit);
        }
        if (f.service.no === 5) {
          const t = (time * 0.09) % 1;
          rocket.position.copy(f.curve.getPoint(t));
          rocket.lookAt(plane.localToWorld(f.curve.getPoint(Math.min(1, t + 0.02))));
          rocket.rotateX(Math.PI / 2);
          launchFade.set(f.lit);
        }
      });

      renderer.render(scene, camera);

      // 叠在画面上的文字
      // 巡览离开开场就收起开场的说明，不和第一项的配文叠在一起
      const opening = acting.current != null && acting.current !== "close" ? 0 : 1 - span(progress, 0.05, 0.16);
      style(hud.current, opening);
      if (hud.current) hud.current.style.visibility = opening < 0.05 ? "hidden" : "visible"; // 淡出之后上面的巡览按钮不再接点按
      const heading = span(progress, 0.48, FORMED);
      // 巡览最后一幕：列表逐项露完之前标题先不出来
      // 巡览途中也压着：不然从最后一项回到全景的那一下，标题会先闪出来再收回去
      const held = acting.current != null && (midTour || baring.current == null || baring.current <= ECOSYSTEM.length);
      unveiled = held ? 0 : unveiled + (1 - unveiled) * (1 - Math.exp(-dt * 2.5));
      style(title.current, midTour ? 0 : heading * unveiled, (1 - heading * unveiled) * 30);
      style(list.current, listed);
      style(scrim.current, listed);
      const { clientWidth: width, clientHeight: height } = element;
      // 窄屏上地名会伸出画面、压住编号：把它收回画面以内，再上下挪开已经放好的编号与地名（宽屏不动）
      const tight = width < 768;
      const taken: [left: number, top: number, right: number, bottom: number][] = [];
      const put = (index: number, local: THREE.Vector3, inPlane: boolean, level: number, text = false) => {
        const label = labels.current[index];
        if (!label) return;
        world.copy(local);
        if (inPlane) world.applyEuler(TILT);
        const hidden = behind(world);
        world.project(camera);
        const shown = !(hidden || world.z > 1) && level > 0.02;
        let x = ((world.x + 1) / 2) * width;
        let y = ((1 - world.y) / 2) * height;
        if (tight) {
          const w = label.offsetWidth / 2;
          const h = label.offsetHeight / 2;
          if (text) {
            x = Math.min(Math.max(x, w + 12), width - w - 12);
            const clear = (at: number) => taken.every(([l, t, r, b]) => x + w + 4 < l || x - w - 4 > r || at + h + 2 < t || at - h - 2 > b);
            const shift = [0, 16, -16, 28, -28, 40, -40].find((d) => clear(y + d));
            y += shift ?? 0;
          }
          if (shown) taken.push([x - w, y - h, x + w, y + h]);
        }
        label.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        label.style.opacity = hidden || world.z > 1 ? "0" : String(level);
      };
      flows.forEach((f, i) => put(i, f.badge, true, f.lit));
      PLACES.forEach(([where, from, to], i) => put(flows.length + i, where, true, span(progress, from, to) * (lit == null ? 1 : 0.35), true));
      put(flows.length + PLACES.length, MOON.clone().add(new THREE.Vector3(0, -1.25, 0)), false, span(progress, 0.44, 0.54) * (lit == null ? 1 : 0.35), true);
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      visible.disconnect();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else material?.dispose();
      });
      gone = true;
      if (idle) window.cancelIdleCallback(painting);
      else window.clearTimeout(painting);
      [day, night, sky, sunMap, moonMap].forEach((map) => map?.dispose());
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <section id="ecosystem" ref={section} className="relative h-dvh bg-black">
      <div className="sticky top-0 h-dvh overflow-hidden">
        <div ref={host} className="absolute inset-0" />
        <div className="pointer-events-none absolute inset-0">
          {services.map((service, i) => (
            <div key={service.no} ref={(el) => void (labels.current[i] = el)} className="mono absolute top-0 left-0 flex size-7 items-center justify-center rounded-full border text-[10.5px] text-fg max-md:size-5 max-md:text-[8.5px]" style={{ opacity: 0, borderColor: picked === service.no || hovered === service.no || swept === service.no ? "var(--accent)" : "rgb(255 255 255 / 0.7)", background: "rgb(0 0 0 / 0.55)" }}>
              {String(service.no).padStart(2, "0")}
            </div>
          ))}
          {copy.places.map((name, i) => (
            <div key={i} ref={(el) => void (labels.current[ECOSYSTEM.length + i] = el)} className="mono absolute top-0 left-0 text-[11.5px] tracking-[0.2em] whitespace-nowrap text-white/75 [text-shadow:0_1px_6px_rgb(0_0_0)] max-md:text-[9.5px] max-md:tracking-[0.08em]" style={{ opacity: 0 }}>
              {name}
            </div>
          ))}
          <div ref={(el) => void (labels.current[ECOSYSTEM.length + PLACES.length] = el)} className="mono absolute top-0 left-0 text-[11.5px] tracking-[0.2em] whitespace-nowrap text-white/60 max-md:text-[9.5px] max-md:tracking-[0.08em]" style={{ opacity: 0 }}>
            {copy.lunar}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/80 to-transparent" />

        {/* 开场的说明 */}
        <div ref={hud} className="pointer-events-none absolute inset-x-0 top-28 transition-opacity duration-500 max-md:top-20">
          {/* 俯视时平台的远端升到画面上方，标题压在桁架上：开场时给上面垫一层暗色，随说明一起淡出 */}
          <div className="absolute inset-x-0 -top-28 h-[440px] bg-gradient-to-b from-black via-black/70 to-transparent" />
          <div className="relative mx-auto max-w-[1320px] px-12 max-md:px-5">
            <div className="mono text-[11px] tracking-[0.3em] text-fg/50 uppercase">{copy.openingKicker}</div>
            <div className="epic mt-4 text-[44px] leading-[1.2] max-md:text-[26px] max-md:leading-[1.3] en:max-md:text-[22px]">
              <Rich text={copy.opening} />
            </div>
          </div>
        </div>

        {/* 巡览时每一幕的配文：与开场的说明同一种样式，一幕换一句；旧的先淡出，新的稍后再浮现，不叠在一起 */}
        {Object.entries(copy.captions).map(([key, caption]) => {
          const shown = act != null && String(act) === key;
          return (
            <div key={key} aria-hidden={!shown} className="pointer-events-none absolute inset-x-0 top-28 transition-[opacity,transform] duration-700 ease-out max-md:top-20" style={{ opacity: shown ? 1 : 0, transform: `translate3d(0, ${shown ? 0 : 18}px, 0)`, transitionDelay: shown ? "550ms" : "0ms" }}>
              <div className="mx-auto max-w-[1320px] px-12 max-md:px-5">
                <div className="mono text-[11px] tracking-[0.3em] text-fg/50 uppercase max-md:text-[10px] max-md:tracking-[0.12em]">{caption.kicker}</div>
                <div className="epic mt-4 text-[44px] leading-[1.2] [text-shadow:0_2px_18px_rgb(0_0_0/0.6)] max-md:text-[26px] max-md:leading-[1.3] en:max-md:text-[22px]">
                  <Rich text={caption.line} />
                </div>
              </div>
            </div>
          );
        })}

        {/* 全景成形后的标题 */}
        <div ref={title} className="pointer-events-none absolute inset-x-0 top-28 max-md:top-20" style={{ opacity: 0 }}>
          <div className="mx-auto max-w-[1320px] px-12 max-md:px-5">
            <Kicker>{copy.kicker}</Kicker>
            <h2 className="epic mt-6 text-[60px] leading-[1.12] max-md:mt-4 max-md:text-[32px]">
              <Rich text={copy.title} />
            </h2>
            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.95] text-fg/70 max-md:mt-3 max-md:text-[13px] max-md:leading-[1.8]">{copy.body}</p>
            {/* 自动巡览的入口：跟在导语下面，全景成形后才接点按 */}
            <button data-tour onClick={() => (touring ? stopTour.current?.() : tour(false))} className="mono mt-8 inline-flex items-center gap-3 py-2 text-[13px] tracking-[0.2em] whitespace-nowrap text-fg transition-[color,filter] duration-300 hover:text-fg hover:brightness-125 max-md:mt-4 max-md:text-[11.5px]" style={{ pointerEvents: formed ? "auto" : "none", filter: "drop-shadow(0 0 3px rgb(255 255 255 / 1)) drop-shadow(0 0 10px rgb(255 255 255 / 0.9)) drop-shadow(0 0 26px rgb(255 255 255 / 0.7))" }}>
              {touring ? <Pause className="size-4" strokeWidth={1.6} /> : <Play className="size-4" strokeWidth={1.6} />}
              {touring ? copy.stop : copy.tour}
            </button>
          </div>
        </div>

        {/* 右侧的服务列表：悬停时高亮这一项的航迹、弱化其余，点选后镜头聚焦。全景铺满全屏，列表下垫一层暗色 */}
        <div ref={scrim} className="pointer-events-none absolute inset-y-0 right-0 w-[560px] bg-gradient-to-l from-black/80 via-black/45 to-transparent max-md:inset-x-0 max-md:top-auto max-md:bottom-0 max-md:h-52 max-md:w-auto max-md:bg-gradient-to-t" style={{ opacity: 0 }} />
        <div ref={list} className="absolute top-1/2 right-24 w-[260px] -translate-y-1/2 max-md:top-auto max-md:right-0 max-md:bottom-5 max-md:left-0 max-md:w-auto max-md:translate-y-0 en:w-[290px] en:max-md:w-auto" style={{ opacity: 0, pointerEvents: formed && (act == null || act === "final") ? "auto" : "none" }} onMouseLeave={() => setHovered(null)}>
          <div className="mono mb-4 text-[10.5px] tracking-[0.24em] text-fg/45 uppercase max-md:mb-3 max-md:px-5">{copy.services}</div>
          <div className="max-md:flex max-md:gap-2 max-md:overflow-x-auto max-md:px-5 max-md:[scrollbar-width:none]">
          {services.map((service, index) => {
            const on = picked === service.no;
            // 巡览时各项一直藏着，最后一幕轮到哪一项才露哪一项：等回到全景再藏就晚了，整列会先亮一下再淡掉
            const veiled = touring && (bared == null || index >= bared);
            const lit = hovered ?? picked ?? swept;
            const muted = lit != null && lit !== service.no;
            return (
              <button key={service.no} onClick={() => setPicked(on ? null : service.no)} onMouseEnter={() => setHovered(service.no)} onFocus={() => setHovered(service.no)} onBlur={() => setHovered(null)} style={veiled ? { opacity: 0, transform: "translate3d(14px, 0, 0)" } : undefined} className={`block w-full border-t py-4 pl-4 text-left transition-all duration-500 max-md:w-auto max-md:shrink-0 max-md:border max-md:px-3 max-md:py-2 en:py-3 en:max-md:py-2 ${on ? "border-accent bg-white/[0.05]" : hovered === service.no || swept === service.no ? "border-white/45 bg-white/[0.04]" : "border-white/12"} ${muted ? "opacity-40" : "opacity-100"}`}>
                <div className="flex items-baseline gap-3">
                  <span className={`mono text-[11px] ${on ? "text-accent" : "text-fg/40"}`}>{String(service.no).padStart(2, "0")}</span>
                  <span className="text-[17px] tracking-[0.06em] max-md:text-[13.5px] max-md:whitespace-nowrap en:text-[16px] en:tracking-[0.02em] en:max-md:text-[13.5px]">{service.name}</span>
                </div>
                <p className={`mt-1.5 pl-7 text-[12.5px] leading-[1.7] transition-colors max-md:hidden ${on ? "text-fg/80" : "text-fg/45"}`}>{service.about}</p>
              </button>
            );
          })}
          </div>
          <div className="mt-5 flex items-center justify-between max-md:mt-3 max-md:px-5">
            <button onClick={() => setPicked(null)} className={`mono text-[11px] tracking-[0.2em] whitespace-nowrap transition-opacity ${picked == null ? "pointer-events-none opacity-0" : "text-fg/60 opacity-100 hover:text-fg"}`}>
              {copy.back}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
