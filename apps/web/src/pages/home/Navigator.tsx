import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * 钉住的长段落里额外的停靠点（占可滚动长度的比例）：序章横向展开的首、中、尾，生态全景的开场与成形。
 */
const STOPS: Record<string, number[]> = { dream: [0], ecosystem: [0, 0.62] };

/** 用缓动把滚动容器滚到某处；新的一次会打断上一次。不给时长就按距离定。 */
export function glide(scroller: HTMLElement, to: number, previous: { id: number }, length?: number) {
  cancelAnimationFrame(previous.id);
  const from = scroller.scrollTop;
  const distance = to - from;
  const duration = length ?? Math.min(1800, Math.max(900, Math.abs(distance) * 0.35));
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    scroller.scrollTop = from + distance * eased;
    if (t < 1) previous.id = requestAnimationFrame(step);
  };
  previous.id = requestAnimationFrame(step);
}

/**
 * 右侧的分段指示器：每一段一条短横线，当前所在的一段拉长点亮，悬停显示段名，点一下滑到那一段；
 * 下面一对上下箭头按停靠点一步一步切换：每一段、段内标了 data-stop 的画面，以及钉住的长段落里的几个关键画面，方便演示与录屏。
 * 段名与按钮的读屏文字随语言换，由 Home 传进来；别处要找这个指示器时认 `data-navigator`。
 */
export function Navigator({ sections, top, labels }: { sections: [string, string][]; top: string; labels: { sections: string; previous: string; next: string } }) {
  const [active, setActive] = useState(0);
  const motion = useRef({ id: 0 });
  const all: [string, string][] = [["top", top], ...sections];

  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>("[data-scroller]");
    if (!scroller) return;
    let pending = 0;
    // 当前所在的那一段与段内的位置（占段高的比例）。各段的高度按屏高算，切换全屏或改窗口大小后
    // 同一个滚动位置会落到别处，所以按这个比例把位置还原
    let anchor: { node: HTMLElement; ratio: number } | null = null;
    const topOf = (node: HTMLElement) => node.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    const remember = () => {
      const at = scroller.scrollTop;
      const node = [...scroller.querySelectorAll<HTMLElement>("section")].filter((candidate) => topOf(candidate) <= at + 1).pop();
      anchor = node ? { node, ratio: (at - topOf(node)) / Math.max(1, node.offsetHeight) } : null;
    };
    const keep = () => {
      if (anchor) scroller.scrollTop = topOf(anchor.node) + anchor.ratio * anchor.node.offsetHeight;
    };
    const read = () => {
      pending = 0;
      const mark = scroller.scrollTop + window.innerHeight * 0.4;
      let index = 0;
      all.forEach(([id], n) => {
        const node = document.getElementById(id);
        if (node && node.offsetTop <= mark) index = n;
      });
      setActive(index);
    };
    const onScroll = () => {
      remember();
      pending ||= requestAnimationFrame(read);
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", keep);
    remember();
    read();
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", keep);
      cancelAnimationFrame(pending);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- 段落清单是常量

  const scroller = () => document.querySelector<HTMLElement>("[data-scroller]")!;
  // 停靠点：每一段的顶边、段落里标了 data-stop 的画面，以及钉住的长段落里的几个关键位置
  const stops = () => {
    const root = scroller();
    const top = (node: Element) => Math.round(node.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop);
    const list = [...root.querySelectorAll("section, [data-stop]")].map(top);
    Object.entries(STOPS).forEach(([id, fractions]) => {
      const node = document.getElementById(id);
      if (!node) return;
      const travel = Math.max(0, node.offsetHeight - window.innerHeight);
      fractions.forEach((fraction) => list.push(top(node) + Math.round(fraction * travel)));
    });
    return [...new Set(list)];
  };
  const go = (direction: 1 | -1) => {
    const now = scroller().scrollTop;
    const list = stops().sort((a, b) => a - b);
    const target = direction > 0 ? list.find((top) => top > now + 8) : [...list].reverse().find((top) => top < now - 8);
    if (target != null) glide(scroller(), target, motion.current);
  };
  // 逗号、句号键等于上、下箭头（在输入框里打字时不算）
  const act = useRef(go);
  act.current = go;
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest?.("input, textarea, select, [contenteditable='true']")) return;
      if (event.key === "," || event.key === "，") act.current(-1);
      else if (event.key === "." || event.key === "。") act.current(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const jump = (id: string) => {
    const node = document.getElementById(id);
    if (node) glide(scroller(), node.offsetTop, motion.current);
  };

  return (
    <nav data-navigator aria-label={labels.sections} className="fixed top-1/2 right-7 z-40 flex -translate-y-1/2 flex-col items-end gap-1 max-md:hidden transition-opacity duration-700 in-data-touring:pointer-events-none in-data-touring:opacity-0">
      {all.map(([id, name], n) => (
        <button key={id} onClick={() => jump(id)} aria-label={name} className="group flex h-4 items-center gap-3">
          <span className={`mono text-[10.5px] tracking-[0.18em] whitespace-nowrap transition-opacity duration-300 ${n === active ? "text-fg/80 opacity-100" : "text-fg/60 opacity-0 group-hover:opacity-100"}`}>{name}</span>
          <span className={`h-px transition-all duration-500 ${n === active ? "w-9 bg-fg" : "w-4 bg-fg/30 group-hover:w-6 group-hover:bg-fg/70"}`} />
        </button>
      ))}
      <div className="mt-5 flex flex-col border border-white/20 bg-black/40">
        <button onClick={() => go(-1)} aria-label={labels.previous} className="grid size-8 place-items-center text-fg/60 transition-colors hover:bg-white/10 hover:text-fg">
          <ChevronUp className="size-4" strokeWidth={1.4} />
        </button>
        <span className="h-px bg-white/20" />
        <button onClick={() => go(1)} aria-label={labels.next} className="grid size-8 place-items-center text-fg/60 transition-colors hover:bg-white/10 hover:text-fg">
          <ChevronDown className="size-4" strokeWidth={1.4} />
        </button>
      </div>
    </nav>
  );
}
