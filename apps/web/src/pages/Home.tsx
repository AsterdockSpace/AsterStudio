import { Maximize, Menu, Minimize, X } from "lucide-react";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { CHROME, CONTACT, DRIFTS, GITHUB, NAV, PAGES, SITE_TITLE } from "@/lib/company";
import { useCopy, useDocumentLocale } from "@/lib/i18n";
import { Closing, Footer } from "./home/Closing";
import { Ecosystem } from "./home/Ecosystem";
import { Bgm } from "./home/Bgm";
import { Drift, jump, LanguageSwitch } from "./home/kit";
import { Navigator } from "./home/Navigator";
import { Hero, Prologue } from "./home/Opening";
import { PageLink } from "./home/PageLink";
import { OpenSource } from "./home/OpenSource";
import { Simulation } from "./home/Sim";
import { Strategy } from "./home/Strategy";
import { PageNav } from "./home/Subpage";
import { Dockyard, Frontier, Robot } from "./home/Story";

/** 页内各段，右侧的分段指示器、手机菜单与页脚按这个次序列出；段名见 lib/company.ts 的 NAV */
const SECTIONS = ["dream", "dock", "ecosystem", "robot", "simulation", "strategy", "opensource"] as const;

/** 全屏展示的开关：演示与录屏用。 */
function FullscreenButton() {
  const chrome = useCopy(CHROME);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const read = () => setOn(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", read);
    return () => document.removeEventListener("fullscreenchange", read);
  }, []);
  const toggle = () => void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => undefined);
  return (
    <button onClick={toggle} aria-label={on ? chrome.exit : chrome.enter} title={on ? chrome.exitTip : chrome.enter} className="grid size-8 shrink-0 place-items-center text-fg/60 transition-colors hover:text-fg max-md:hidden">
      {on ? <Minimize className="size-3.5" /> : <Maximize className="size-3.5" />}
    </button>
  );
}

/**
 * 星坞空间的官网（开源版）。自上而下：首屏、序章（横向展开的七十年）、太空船坞、生态全景（下滑运镜）、无人之境、锚点一号、仿真、
 * 作业疆域与预研、开源计划与结语。顶栏里列的是四个二级页面（AsterWorm 模型的报告、AsterStudio 与 AsterLab 两个产品的介绍、开源计划，
 * 各有一个入口，见 pages/AsterWorm.tsx）；首页各段在右侧的分段指示器里。
 * 顶栏右侧有背景音乐开关，默认不出声。各段的文字在 lib/company.ts 与 lib/opensource.ts。
 * 页面是纯静态的：原先实时渲染的仿真画面在这里是录像（public/media/sim-*.mp4）。中英两版，顶栏右侧（手机上在菜单按钮旁与菜单里）切换（lib/i18n.ts）。
 */
export function Home() {
  useDocumentLocale(SITE_TITLE);
  const nav = useCopy(NAV);
  const chrome = useCopy(CHROME);
  const drifts = useCopy(DRIFTS);
  const pages = useCopy(PAGES);
  const sections = SECTIONS.map((id): [string, string] => [id, nav[id]]);
  // 手机上的导航菜单：整屏展开，点一项滑到那一段并收起
  const [menu, setMenu] = useState(false);
  const toBottom = () => {
    const scroller = document.querySelector<HTMLElement>("[data-scroller]");
    scroller?.scrollTo({ top: scroller.scrollHeight, behavior: "smooth" });
  };
  const go = (id: string) => {
    setMenu(false);
    jump(id);
  };
  return (
    <div data-scroller className="h-dvh overflow-x-hidden overflow-y-auto bg-black text-fg">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-20 mx-auto grid max-w-[1320px] grid-cols-4 px-12 max-md:px-5">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className={`border-l border-white/[0.045] ${n === 3 ? "border-r" : ""}`} />
        ))}
      </div>
      <header className="fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-black/80 to-transparent transition-opacity duration-700 in-data-touring:pointer-events-none in-data-touring:opacity-0">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center gap-12 px-12 max-md:h-14 max-md:gap-4 max-md:px-5 en:gap-7 en:max-md:gap-4">
          <button onClick={() => jump("top")} aria-label={chrome.home} className="shrink-0">
            <img src={asset("/brand/asterdock-light.png")} alt="ASTERDOCK" className="h-7 max-md:h-[22px]" />
          </button>
          <PageNav />
          <a href={`${GITHUB}/AsterStudio`} target="_blank" rel="noreferrer" className="mono ml-auto flex shrink-0 items-center gap-2 text-[12px] tracking-[0.14em] whitespace-nowrap text-fg/60 transition-colors hover:text-fg max-md:hidden">
            GitHub
            <span className="border border-white/25 px-1.5 py-px text-[10px] tracking-[0.1em] text-fg/45">{chrome.open}</span>
          </a>
          {/* 不用 mailto：没配邮件客户端的机器上点了没反应。滑到页面最底下，联系方式在结语与页脚里 */}
          <button onClick={toBottom} className="mono shrink-0 text-[12px] tracking-[0.14em] whitespace-nowrap text-fg/60 transition-colors hover:text-fg max-md:hidden">
            {chrome.contact}
          </button>
          <LanguageSwitch label={chrome.language} className="max-md:ml-auto" />
          <Bgm labels={chrome} />
          <FullscreenButton />
          <button onClick={() => setMenu(true)} aria-label={chrome.openMenu} className="-mr-2 grid size-10 place-items-center text-fg/80 md:hidden">
            <Menu className="size-5" strokeWidth={1.4} />
          </button>
        </div>
      </header>

      {menu && (
        <div role="dialog" aria-label={chrome.menu} className="fixed inset-0 z-50 flex animate-[fade-in_.25s_ease-out] flex-col bg-black/96 md:hidden">
          <div className="flex h-14 shrink-0 items-center justify-between px-5">
            <img src={asset("/brand/asterdock-light.png")} alt="ASTERDOCK" className="h-[22px]" />
            <div className="flex items-center gap-4">
              <LanguageSwitch label={chrome.language} />
              <button onClick={() => setMenu(false)} aria-label={chrome.closeMenu} className="-mr-2 grid size-10 place-items-center text-fg/80">
                <X className="size-5" strokeWidth={1.4} />
              </button>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-x-6 gap-y-2 px-5 pt-2">
            {pages.map((page) => (
              <PageLink key={page.id} to={page.id} className="display text-[17px] tracking-[0.06em] text-fg/85">
                {page.name}
              </PageLink>
            ))}
          </div>
          <nav className="flex flex-1 flex-col justify-center px-5">
            {sections.map(([id, name], n) => (
              <button key={id} onClick={() => go(id)} className="flex items-baseline gap-5 border-t border-white/10 py-4 text-left last:border-b">
                <span className="mono text-[11px] text-fg/35">0{n + 1}</span>
                <span className="epic text-[26px] tracking-[0.08em]">{name}</span>
              </button>
            ))}
          </nav>
          <div className="mono flex shrink-0 items-center justify-between px-5 pb-8 text-[12px] tracking-[0.12em] text-fg/60">
            <a href={`${GITHUB}/AsterStudio`} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
          </div>
        </div>
      )}

      <Navigator sections={sections} top={nav.top} labels={chrome} />
      <Hero />
      <Prologue />
      <Dockyard />
      <Drift {...drifts.foothold} />
      <Ecosystem />
      <Frontier />
      <Robot />
      <Simulation />
      <Drift {...drifts.moon} reverse />
      <Strategy />
      <Drift {...drifts.together} />
      <OpenSource />
      <Closing />
      <Footer sections={sections} jump={jump} />
    </div>
  );
}
