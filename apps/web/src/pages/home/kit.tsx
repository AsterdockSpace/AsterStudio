import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { LANGUAGES, LOCALES, setLocale, useLocale } from "@/lib/i18n";
import { Reveal, useNear, useScrollStyle } from "@/ui/motion";

/**
 * 滑到页内的某一段。途中会有图片开始加载、生态全景这样滚到附近才建的段落换掉占位的元素，目标的位置跟着变，
 * 所以滚动停下后按 id 重新找一次，没对齐就补一次；访客自己动了滚轮或手指就不再管。
 */
export function jump(id: string) {
  const find = () => document.getElementById(id);
  const scroller = find()?.closest<HTMLElement>("[data-scroller]");
  if (!scroller) return;
  find()?.scrollIntoView({ behavior: "smooth" });
  let last = NaN;
  let retries = 3;
  const stop = () => {
    clearInterval(timer);
    scroller.removeEventListener("wheel", stop);
    scroller.removeEventListener("touchstart", stop);
  };
  const timer = window.setInterval(() => {
    const at = scroller.scrollTop;
    if (at !== last) return void (last = at);
    const node = find();
    if (!node) return stop();
    const off = node.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    const room = scroller.scrollHeight - scroller.clientHeight - at;
    if (Math.abs(off) < 2 || (off > 0 && room < 2) || retries-- <= 0) return stop();
    last = NaN;
    node.scrollIntoView({ behavior: "smooth" });
  }, 160);
  scroller.addEventListener("wheel", stop, { passive: true });
  scroller.addEventListener("touchstart", stop, { passive: true });
}

/**
 * 文案里带标记的一段字（标记的写法见 lib/company.ts 开头）：`\n` 换行，`|` 只在宽屏换行（手机上接着排），`{…}` 空心字，`[…]` 高光字，`*…*` 加粗。
 * 两种语言断行、强调的位置不同，所以写在文案里，不写在版式里。`hollow` 换掉空心字的类名（比如手机上让它另起一行）。
 * 英文版里有意留着的中文（品牌名、公司全称、大字下面的原句）标上 `lang="zh-CN"`：字体按中文挑，读屏换中文念。
 */
export function Rich({ text, hollow = "hollow" }: { text: string; hollow?: string }) {
  const foreign = useLocale() !== "zh";
  const plain = (part: string, n: number) => (foreign ? part.split(/([\p{Script=Han}（）]+)/u).map((run, k) => (k % 2 ? <span key={`${n}.${k}`} lang={LANGUAGES.zh.tag}>{run}</span> : run)) : part);
  return text.split(/(\n|\||\{[^}]*\}|\[[^\]]*\]|\*[^*]*\*)/).map((part, n) => {
    if (part === "\n") return <br key={n} />;
    if (part === "|")
      return (
        <Fragment key={n}>
          {" "}
          <br className="max-md:hidden" />
        </Fragment>
      );
    const [open, inner] = [part[0], part.slice(1, -1)];
    if (open === "{" && part.endsWith("}")) return <span key={n} className={hollow}>{inner}</span>;
    if (open === "[" && part.endsWith("]")) return <span key={n} className="shine">{inner}</span>;
    if (open === "*" && part.endsWith("*") && part.length > 1) return <b key={n} className="font-medium text-fg">{inner}</b>;
    return <Fragment key={n}>{plain(part, n)}</Fragment>;
  });
}

/** 顶栏与手机菜单里的语言切换：「中 / EN」，当前的一种亮着。读屏念出语言的全名。 */
export function LanguageSwitch({ label, className = "" }: { label: string; className?: string }) {
  const locale = useLocale();
  return (
    <div role="group" aria-label={label} className={`mono flex shrink-0 items-center gap-1.5 text-[12px] tracking-[0.14em] whitespace-nowrap ${className}`}>
      {LOCALES.map((code, n) => (
        <Fragment key={code}>
          {n > 0 && <span className="text-fg/25">/</span>}
          <button lang={LANGUAGES[code].tag} aria-label={LANGUAGES[code].name} aria-pressed={locale === code} onClick={() => setLocale(code)} className={`transition-colors ${locale === code ? "text-fg" : "text-fg/45 hover:text-fg"}`}>
            {LANGUAGES[code].mark}
          </button>
        </Fragment>
      ))}
    </div>
  );
}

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
      <video ref={video} src={near ? asset(src) : undefined} poster={near ? asset(src.replace(/\.mp4$/, ".jpg")) : undefined} muted loop playsInline preload="none" className="size-full object-cover" style={{ objectPosition: position }} />
    </div>
  );
}

/**
 * 段与段之间的空心大字：一句话，下面可以有一行小字。字大，整句比屏幕还宽——下滑时它横着滑过去，
 * 从句首靠左一直滑到句尾靠右（`reverse` 反过来，从句尾滑到句首），整句都从眼前经过；比屏幕窄的句子就在两侧之间平移。
 * 下面那行小字写另一种语言：中文版是英文，英文版是中文原句。
 */
export function Drift({ text, sub, reverse = false }: { text: string; sub?: string; reverse?: boolean }) {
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
        <div className="epic hollow text-[16vw] leading-none whitespace-nowrap opacity-[0.28] en:text-[12vw]">{text}</div>
        {sub && (
          <div className="mono mt-5 text-[11px] tracking-[0.42em] whitespace-nowrap text-fg/35 uppercase">
            <Rich text={sub} />
          </div>
        )}
      </div>
    </div>
  );
}
