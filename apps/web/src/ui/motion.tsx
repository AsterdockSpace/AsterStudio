import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

/** 所在的滚动容器：页面自己滚动（带 data-scroller）。 */
const scroller = (element: Element) => element.closest("[data-scroller]");

/** 元素是否已经进入视口；进入过一次就一直算进入。 */
export function useSeen<T extends HTMLElement>(margin = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setSeen(true);
        watch.disconnect();
      },
      { root: scroller(element), rootMargin: margin },
    );
    watch.observe(element);
    return () => watch.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

/** 元素此刻是否在视口附近（上下各放宽半屏）。用来在滚远之后停掉视频。 */
export function useNear(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const watch = new IntersectionObserver(([entry]) => setNear(!!entry?.isIntersecting), { root: scroller(element), rootMargin: "50% 0px 50% 0px" });
    watch.observe(element);
    return () => watch.disconnect();
  }, [ref]);
  return near;
}

/** 滚到时自下而上浮现。`stop` 为真时这里是右侧上下箭头的一个停靠点。`delay` 是毫秒，同一组里逐个加大就是依次出现。系统设了减少动效时直接显示。 */
export function Reveal({ children, delay = 0, className = "", style, stop = false }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties; stop?: boolean }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} data-stop={stop || undefined} className={`reveal ${seen ? "reveal-in" : ""} ${className}`} style={{ ...style, transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/**
 * 跟着滚动逐帧改写元素的样式，不经过 React 的状态，滚动时不重绘组件。
 * `apply` 收到元素穿过视口的进度（刚从下方露头是 0，完全从上方离开是 1）；元素不在视口附近时不调用。
 */
export function useScrollStyle<T extends HTMLElement>(apply: (progress: number, element: T) => void) {
  const ref = useRef<T>(null);
  const latest = useRef(apply);
  latest.current = apply;
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root = scroller(element) ?? window;
    let pending = 0;
    let near = true;
    const read = () => {
      pending = 0;
      const box = element.getBoundingClientRect();
      const height = window.innerHeight;
      latest.current(Math.min(1, Math.max(0, (height - box.top) / (height + box.height))), element);
    };
    const onScroll = () => {
      if (near) pending ||= requestAnimationFrame(read);
    };
    const watch = new IntersectionObserver(
      ([entry]) => {
        near = !!entry?.isIntersecting;
        if (near) onScroll();
      },
      { root: scroller(element), rootMargin: "50% 0px 50% 0px" },
    );
    watch.observe(element);
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    read();
    return () => {
      watch.disconnect();
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(pending);
    };
  }, []);
  return ref;
}

/**
 * 一张随滚动缓慢错位的配图：图片比框高出一截，框滚过视口时图片在框里慢慢上移，同时极慢地推近。
 * `shift` 是错位占框高的比例。
 */
export function Parallax({ src, alt = "", className = "", shift = 0.12, position = "50% 50%" }: { src: string; alt?: string; className?: string; shift?: number; position?: string }) {
  const frame = useScrollStyle<HTMLDivElement>((progress, element) => {
    const image = element.firstElementChild as HTMLElement | null;
    if (image) image.style.transform = `translate3d(0, ${(0.5 - progress) * shift * 100}%, 0) scale(${1 + shift * 2 + progress * 0.06})`;
  });
  return (
    <div ref={frame} className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="size-full object-cover will-change-transform" style={{ objectPosition: position, transform: `translate3d(0, ${shift * 50}%, 0) scale(${1 + shift * 2})` }} />
    </div>
  );
}

/**
 * 钉住的长段落里滚过的进度：段落顶边到达视口顶边时是 0，段落底边到达视口底边时是 1。
 * 用在比一屏高、内部用 sticky 钉住画面的段落上；`leave` 为真时改为按段落离开视口顶边的比例算（首屏用）。
 */
export function usePin(ref: RefObject<HTMLElement | null>, leave = false) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root = scroller(element) ?? window;
    let pending = 0;
    const read = () => {
      pending = 0;
      const box = element.getBoundingClientRect();
      const span = leave ? box.height : Math.max(1, box.height - window.innerHeight);
      const value = Math.min(1, Math.max(0, -box.top / span));
      setProgress((old) => (Math.abs(old - value) < 0.001 ? old : value));
    };
    const onScroll = () => (pending ||= requestAnimationFrame(read));
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    read();
    return () => {
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(pending);
    };
  }, [ref, leave]);
  return progress;
}

/** 0 到 1 之间按 [from, to] 截取并归一，再做平滑。 */
export const span = (value: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
