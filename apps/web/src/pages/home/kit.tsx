import { useEffect, useRef, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { Reveal, useNear, useScrollStyle } from "@/ui/motion";

/** 段落的小标：等宽、全大写、拉开字距，前面一条短线。 */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mono flex items-center gap-3 text-[11.5px] tracking-[0.28em] text-fg/55 uppercase max-md:text-[10.5px] max-md:tracking-[0.16em] ${className}`}>
      <span className="h-px w-8 shrink-0 bg-fg/40 max-md:w-5" />
      {children}
    </div>
  );
}

/** 一段的标题区：小标、标题、一段说明，标题里可以夹空心字。 */
export function Heading({ kicker, title, children, wide = false }: { kicker: string; title: ReactNode; children?: ReactNode; wide?: boolean }) {
  return (
    <Reveal className={wide ? "grid grid-cols-[auto_minmax(0,1fr)] items-end gap-20 max-md:block" : ""}>
      <div>
        <Kicker>{kicker}</Kicker>
        <h2 className={`epic mt-6 text-[56px] leading-[1.15] max-md:text-[32px] max-md:leading-[1.25] ${wide ? "whitespace-nowrap max-md:whitespace-normal" : ""}`}>{title}</h2>
      </div>
      {children && <p className={`text-[16px] leading-[2] text-fg/70 max-md:text-[14.5px] max-md:leading-[1.9] ${wide ? "pb-2 max-md:mt-5" : "mt-7 max-w-[620px]"}`}>{children}</p>}
    </Reveal>
  );
}

/**
 * 一段仿真录像：静音循环，滚到附近才加载和播放，滚远了暂停；没加载时先放同名的静帧（.jpg）。
 * `src` 是 public/ 下的 mp4。录像取自 AsterLab 的仿真运行，画面与原先页面里的实时三维画面一致。
 */
export function Clip({ src, className = "", position = "50% 50%" }: { src: string; className?: string; position?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const near = useNear(box);
  useEffect(() => {
    if (near) void video.current?.play().catch(() => undefined);
    else video.current?.pause();
  }, [near]);
  return (
    <div ref={box} className={`overflow-hidden bg-black ${className}`}>
      <video ref={video} src={near ? asset(src) : undefined} poster={asset(src.replace(/\.mp4$/, ".jpg"))} muted loop playsInline preload="none" className="size-full object-cover" style={{ objectPosition: position }} />
    </div>
  );
}

/**
 * 段与段之间的空心大字：一句话，下面可以有一行小字。字大，整句比屏幕还宽——下滑时它横着滑过去，
 * 从句首靠左一直滑到句尾靠右（`reverse` 反过来，从句尾滑到句首），整句都从眼前经过；比屏幕窄的句子就在两侧之间平移。
 */
export function Drift({ text, en, reverse = false }: { text: string; en?: string; reverse?: boolean }) {
  const band = useScrollStyle<HTMLDivElement>((progress, element) => {
    const line = element.firstElementChild as HTMLElement | null;
    if (!line) return;
    const view = element.clientWidth;
    // 句首贴左边距时的位置，与句尾贴右边距时的位置；句子比屏幕宽时后者在前者左边
    const [head, tail] = [view * 0.06, view * 0.94 - line.offsetWidth];
    const t = Math.min(1, Math.max(0, (progress - 0.12) / 0.7));
    const eased = t * t * (3 - 2 * t);
    const wide = tail < head;
    const [from, to] = wide !== reverse ? [head, tail] : [tail, head];
    line.style.transform = `translate3d(${from + (to - from) * eased}px, 0, 0)`;
  });
  return (
    <div ref={band} aria-hidden className="pointer-events-none relative overflow-hidden py-12">
      <div className="inline-block will-change-transform">
        <div className="epic hollow text-[16vw] leading-none whitespace-nowrap opacity-[0.28]">{text}</div>
        {en && <div className="mono mt-5 text-[11px] tracking-[0.42em] whitespace-nowrap text-fg/35 uppercase">{en}</div>}
      </div>
    </div>
  );
}
