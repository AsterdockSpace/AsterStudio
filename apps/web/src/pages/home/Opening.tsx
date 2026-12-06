import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { BRANDS, CHROME, HERO, MILESTONES, PROLOGUE } from "@/lib/company";
import { useCopy, type Text } from "@/lib/i18n";
import { usePin } from "@/ui/motion";
import { Sky } from "@/ui/Sky";
import { BgmInvite } from "./Bgm";
import { jump, Kicker, Rich } from "./kit";

/**
 * 首屏：在轨天空作底，标题与副标题，副标题下面一枚请访客打开背景音乐的按钮（打开后消失）。页面往下滚时，天空缓缓推近，标题向上退出画面，像从这里起飞。
 */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const leave = usePin(section, true);
  const hero = useCopy(HERO);
  const chrome = useCopy(CHROME);
  const brands = useCopy(BRANDS);
  return (
    <section id="top" ref={section} className="relative h-dvh min-h-[720px] overflow-hidden">
      <div className="absolute inset-0 will-change-transform" style={{ transform: `scale(${1 + leave * 0.28})` }}>
        <Sky />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black via-black/70 to-transparent" />
      <div className="relative mx-auto flex h-full max-w-[1320px] flex-col justify-center px-12 max-md:px-5 max-md:pb-28 will-change-transform" style={{ transform: `translate3d(0, ${-leave * 22}vh, 0)`, opacity: 1 - leave * 1.6 }}>
        <Kicker className="animate-[rise_1.4s_cubic-bezier(.2,.7,.2,1)_both]">
          <span>
            <Rich text={hero.kicker} />
          </span>
        </Kicker>
        <h1 className="epic mt-8 text-[96px] leading-[1.06] tracking-[0.01em] max-md:mt-6 max-md:text-[42px] max-md:leading-[1.14] en:text-[76px] en:max-md:text-[34px]">
          <span className="block animate-[rise_1.4s_.15s_cubic-bezier(.2,.7,.2,1)_both]">{hero.title[0]}</span>{" "}
          <span className="block animate-[rise_1.4s_.3s_cubic-bezier(.2,.7,.2,1)_both]">
            <span className="shine">{hero.title[1]}</span>
          </span>
        </h1>
        <p className="mt-10 max-w-[600px] animate-[rise_1.4s_.45s_cubic-bezier(.2,.7,.2,1)_both] text-[18px] leading-[1.9] tracking-[0.04em] text-fg/85 max-md:mt-6 max-md:text-[14.5px] max-md:leading-[1.8]">{hero.subtitle}</p>
        <BgmInvite label={chrome.invite} className="mt-9 self-start animate-[rise_1.4s_.6s_cubic-bezier(.2,.7,.2,1)_both] max-md:mt-6" />
      </div>
      <div className="absolute inset-x-0 bottom-12 max-md:bottom-8" style={{ opacity: 1 - leave * 2.4 }}>
        <div className="mx-auto grid max-w-[1320px] grid-cols-3 gap-10 px-12 max-md:grid-cols-1 max-md:gap-2.5 max-md:px-5">
          {brands.map((brand, n) => (
            <button key={brand.mark} onClick={() => jump(brand.id)} className="group animate-[rise_1.4s_cubic-bezier(.2,.7,.2,1)_both] border-l border-white/20 pl-5 text-left transition-colors hover:border-white/70 max-md:flex max-md:items-baseline max-md:gap-3 max-md:pl-3" style={{ animationDelay: `${0.7 + n * 0.12}s` }}>
              <div className="display text-[20px] tracking-[0.24em] max-md:text-[14px]">{brand.mark}</div>
              <div className="mono mt-1.5 text-[11px] tracking-[0.18em] text-fg/45 max-md:mt-0 max-md:text-[10.5px] max-md:tracking-[0.1em] en:max-md:tracking-[0.04em]">{brand.role}</div>
              <p className="mt-2.5 max-w-[320px] text-[13px] leading-relaxed text-fg/60 transition-colors group-hover:text-fg/90 max-md:hidden">{brand.about}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * 序章：七十年的出发。这一段钉在屏幕上，往下滚时内容横向移过——从导语，经过几个年份，到我们的愿景。
 * 背景是月面的地平线，随进度缓缓上升。
 */
/** 时间线横向滑动的提示与两个箭头的读屏名称 */
const RAIL: Text<{ label: string; back: string; forward: string }> = {
  zh: { label: "左右滑动", back: "往前", forward: "往后" },
  en: { label: "Swipe sideways", back: "Earlier", forward: "Later" },
};

export function Prologue() {
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  // 这一段滚过视口的路程，按屏高计：顶边刚从屏幕底下露出来是 0，铺满屏幕（顶边到达视口顶边）是 1，完全从上方离开是 2。
  // 时间线从露出来起就跟着横向移动；它两头各留了一格（一个年份那么宽）的空，铺满屏幕时正好移过左边那一格，最左边的文字对齐版心。不钉住页面
  const [passed, setPassed] = useState(0);
  useEffect(() => {
    const element = section.current;
    const root = element?.closest("[data-scroller]");
    if (!element || !root) return;
    let pending = 0;
    const read = () => {
      pending = 0;
      const value = Math.min(2, Math.max(0, 1 - element.getBoundingClientRect().top / window.innerHeight));
      setPassed((old) => (Math.abs(old - value) < 0.002 ? old : value));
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
  }, []);
  const progress = passed / 2;
  const prologue = useCopy(PROLOGUE);
  const milestones = useCopy(MILESTONES);
  const hint = useCopy(RAIL);
  const rail = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  // 两头留的那一格有多宽
  const gap = useRef<HTMLDivElement>(null);
  const [pad, setPad] = useState(0);
  // 横向走到了哪里（0 到 1），底部的进度线照它画
  const [along, setAlong] = useState(0);
  useEffect(() => {
    const measure = () => {
      setTravel(Math.max(0, (strip.current?.scrollWidth ?? 0) - window.innerWidth));
      setPad(gap.current?.offsetWidth ?? 0);
    };
    measure();
    const watch = new ResizeObserver(measure);
    if (strip.current) watch.observe(strip.current);
    window.addEventListener("resize", measure);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  // 页面照常滚过这一段，不停留：滚动时时间线只跟着左右移动两格那么远（进屏一格、出屏一格），其余由访客自己横向滑动
  const nudged = useRef(0);
  useEffect(() => {
    const box = rail.current;
    if (!box) return;
    const want = passed * pad;
    box.scrollLeft += want - nudged.current;
    nudged.current = want;
  }, [passed, pad]);
  const step = (direction: 1 | -1) => rail.current?.scrollBy({ left: direction * window.innerWidth * 0.7, behavior: "smooth" });
  // 鼠标按住拖动（触屏与触控板本来就能横向滑）
  const drag = useRef<{ x: number; left: number } | null>(null);
  return (
    <section id="dream" ref={section} className="relative h-dvh min-h-[640px] border-t border-line">
      <div className="relative h-full overflow-hidden">
        <img src={asset("/media/bg-moon-rim.jpg")} alt="" className="absolute inset-x-0 bottom-0 w-full object-cover will-change-transform" style={{ transform: `translate3d(0, ${(1 - progress) * 18}%, 0) scale(${1.05 + progress * 0.1})` }} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black/30" />
        <div
          ref={rail}
          className="absolute inset-0 cursor-grab overflow-x-auto overflow-y-hidden [scrollbar-width:none] active:cursor-grabbing"
          onScroll={(event) => setAlong(travel ? Math.min(1, event.currentTarget.scrollLeft / travel) : 0)}
          onPointerDown={(event) => {
            if (event.pointerType === "mouse") drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
          }}
          onPointerMove={(event) => {
            if (drag.current) event.currentTarget.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
          onDragStart={(event) => event.preventDefault()}
        >
        <div ref={strip} className="relative flex h-full w-max items-center select-none">
          <div ref={gap} aria-hidden className="w-[34vw] max-w-[520px] min-w-[400px] shrink-0 max-md:w-[78vw] max-md:min-w-0" />
          <div className="w-[52vw] shrink-0 pr-[6vw] pl-[max(48px,calc((100vw-1320px)/2+48px))] max-md:w-[100vw] max-md:pr-8 max-md:pl-5">
            <Kicker>{prologue.kicker}</Kicker>
            <h2 className="epic mt-7 text-[76px] leading-[1.12] max-md:text-[40px] en:text-[52px] en:max-md:text-[30px]">
              <Rich text={prologue.title} />
            </h2>
            <p className="mt-10 max-w-[620px] text-[19px] leading-[2.1] tracking-[0.03em] text-fg/85 max-md:mt-6 max-md:text-[14.5px] max-md:leading-[1.9]">{prologue.body}</p>
          </div>

          <div className="relative flex shrink-0">
            <div className="absolute top-[134px] right-0 left-0 h-px max-md:top-[88px] bg-gradient-to-r from-white/10 via-white/50 to-accent/80" />
            {milestones.map((stone) => (
              <article key={stone.year} className="relative w-[34vw] max-w-[520px] min-w-[400px] shrink-0 pr-16 max-md:w-[78vw] max-md:min-w-0 max-md:pr-8">
                <div className={`num h-[118px] text-[104px] leading-none font-extralight max-md:h-[72px] max-md:text-[60px] ${stone.ours ? "hollow" : ""}`}>{stone.year}</div>
                <div className={`relative mt-[11px] size-[11px] rounded-full ${stone.ours ? "bg-accent shadow-[0_0_20px_5px_rgb(143_191_172/0.5)]" : "bg-fg shadow-[0_0_14px_3px_rgb(255_255_255/0.35)]"}`} />
                <figure className="mt-9 h-[180px] w-[260px] overflow-hidden max-md:mt-7 max-md:h-[150px] max-md:w-[220px] border border-white/12 bg-black">
                  <img src={asset(stone.image)} alt={stone.name} loading="lazy" draggable={false} className="size-full object-cover opacity-85 grayscale-[35%]" />
                </figure>
                <div className="mt-7 text-[19px] tracking-[0.06em] max-md:mt-5 max-md:text-[17px]">{stone.name}</div>
                <p className="mt-3 max-w-[340px] text-[14px] leading-[1.9] text-fg/65">{stone.about}</p>
              </article>
            ))}
          </div>

          <div className="w-[62vw] shrink-0 pr-[10vw] pl-[4vw] max-md:w-[100vw] max-md:px-5">
            <div className="mono text-[11.5px] tracking-[0.3em] text-fg/50 uppercase">{prologue.visionKicker}</div>
            <p className="epic mt-8 text-[46px] leading-[1.5] max-md:text-[24px] max-md:leading-[1.6] en:text-[36px] en:leading-[1.6] en:max-md:text-[24px]">
              <Rich text={prologue.vision} />
            </p>
            <p className="sr-only">{prologue.visionSpoken}</p>
          </div>
          <div aria-hidden className="w-[34vw] max-w-[520px] min-w-[400px] shrink-0 max-md:w-[78vw] max-md:min-w-0" />
        </div>
        </div>
        <div className="absolute inset-x-0 bottom-10 mx-auto max-w-[1320px] px-12 max-md:bottom-6 max-md:px-5">
          <div className="h-px bg-white/12">
            <div className="h-px bg-white/70" style={{ width: `${along * 100}%` }} />
          </div>
          <div className="mono mt-3 flex items-center justify-between text-[11px] tracking-[0.2em] text-fg/40">
            <span>1957</span>
            <span className="flex items-center gap-3">
              <button onClick={() => step(-1)} aria-label={hint.back} disabled={along < 0.01} className="grid size-7 place-items-center border border-white/20 text-fg/70 transition-colors hover:border-white/60 hover:text-fg disabled:opacity-30">
                <ChevronLeft className="size-3.5" strokeWidth={1.4} />
              </button>
              <span className="tracking-[0.16em] text-fg/55 max-md:tracking-[0.06em]">{hint.label}</span>
              <button onClick={() => step(1)} aria-label={hint.forward} disabled={along > 0.99} className="grid size-7 place-items-center border border-white/20 text-fg/70 transition-colors hover:border-white/60 hover:text-fg disabled:opacity-30">
                <ChevronRight className="size-3.5" strokeWidth={1.4} />
              </button>
            </span>
            <span>2035+</span>
          </div>
        </div>
      </div>
    </section>
  );
}
