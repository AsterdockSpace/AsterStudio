import { useEffect, useRef } from "react";
import * as THREE from "three";
import { asset } from "@/lib/asset";

/**
 * 在轨环境的天空：按 NASA 影像和大气散射算出的地球、太阳与星空，烘成六个面（public/sky/face-0 至 face-5）。
 * 六个面的朝向见下表，不按 three 立方体贴图的默认次序。视线朝向的三个面是 2048 px，背后的三个面是 512 px。
 */
const FACES: [looks: number[], right: number[], down: number[]][] = [
  [[1, 0, 0], [0, 1, 0], [0, 0, -1]],
  [[-1, 0, 0], [0, -1, 0], [0, 0, -1]],
  [[0, 0, 1], [1, 0, 0], [0, -1, 0]],
  [[0, 0, -1], [1, 0, 0], [0, 1, 0]],
  [[0, -1, 0], [1, 0, 0], [0, 0, -1]],
  [[0, 1, 0], [-1, 0, 0], [0, 0, -1]],
];
/** 太阳所在的方向（烘焙天空时定下的） */
const SUN = new THREE.Vector3(-0.255, 0.963, -0.089).normalize();
const UP = new THREE.Vector3(0, 0, 1);

/** 视线：从太阳方向向左偏、略向下压，太阳落在画面右上；`sway` 是左右摆动的角度（度）。 */
const sight = (sway: number) => {
  const level = new THREE.Vector3().crossVectors(SUN, UP).normalize(); // 太阳的右手方向
  return SUN.clone().applyAxisAngle(UP, THREE.MathUtils.degToRad(17 + sway)).applyAxisAngle(level, THREE.MathUtils.degToRad(-9));
};

/**
 * 首屏与结语的背景：朝着地球边缘上的太阳看过去，太阳在画面右上，地球夜面的灯火在右下，左侧留给标题。
 * 视线极慢地左右摆动。只在画面进入视口时逐帧绘制，滚走之后停下；图片在后台线程解码，
 * 全部到齐后整幅淡入，避免首屏加载时一面一面地跳出来。
 */
export function Sky() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.domElement.style.opacity = "0";
    renderer.domElement.style.transition = "opacity 1.6s ease-out";
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 10);
    camera.up.copy(UP);
    const loader = new THREE.ImageBitmapLoader();
    loader.setOptions({ imageOrientation: "flipY" });
    let pending = FACES.length;
    const maps: THREE.Texture[] = [];
    FACES.forEach(([looks, right, down], n) => {
      const [l, r, d] = [looks, right, down].map((v) => new THREE.Vector3().fromArray(v)) as [THREE.Vector3, THREE.Vector3, THREE.Vector3];
      const corner = (u: number, v: number) => l.clone().addScaledVector(r, u * 1.002).addScaledVector(d, v * 1.002);
      const shape = new THREE.BufferGeometry().setFromPoints([corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)]);
      shape.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2));
      shape.setIndex([0, 1, 2, 0, 2, 3]);
      const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, depthTest: false, color: 0x000000 });
      scene.add(new THREE.Mesh(shape, material));
      loader.load(asset(`sky/face-${n}.jpg`), (bitmap) => {
        const map = new THREE.Texture(bitmap as unknown as HTMLImageElement);
        map.colorSpace = THREE.SRGBColorSpace;
        map.needsUpdate = true;
        renderer.initTexture(map);
        maps.push(map);
        material.map = map;
        material.color.set(0xffffff);
        material.needsUpdate = true;
        if (--pending === 0) renderer.domElement.style.opacity = "1";
      }, undefined, () => {
        if (--pending === 0) renderer.domElement.style.opacity = "1";
      });
    });

    const fit = () => {
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resize = new ResizeObserver(fit);
    resize.observe(element);
    fit();

    let visible = false;
    const watch = new IntersectionObserver(([entry]) => (visible = !!entry?.isIntersecting));
    watch.observe(element);
    const started = performance.now();
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!visible || pending === FACES.length) return;
      camera.lookAt(sight(1.6 * Math.sin((performance.now() - started) / 9000)));
      renderer.render(scene, camera);
    };
    tick();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      maps.forEach((map) => {
        (map.image as ImageBitmap | undefined)?.close?.();
        map.dispose();
      });
      scene.traverse((node) => {
        const mesh = node as THREE.Mesh;
        mesh.geometry?.dispose();
        (mesh.material as THREE.Material | undefined)?.dispose?.();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div ref={host} className="size-full" />;
}
