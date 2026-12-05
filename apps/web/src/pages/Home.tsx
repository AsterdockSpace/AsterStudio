import { Maximize, Menu, Minimize, X } from "lucide-react";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { CONTACT, GITHUB } from "@/lib/company";
import { Closing, Footer } from "./home/Closing";
import { Ecosystem } from "./home/Ecosystem";
import { Drift } from "./home/kit";
import { Model } from "./home/Model";
import { Navigator } from "./home/Navigator";
import { Hero, Prologue } from "./home/Opening";
import { OpenSource } from "./home/OpenSource";
import { Simulation } from "./home/Sim";
import { Strategy } from "./home/Strategy";
import { Dockyard, Frontier, Robot } from "./home/Story";

/** 页内各段，顶栏与页脚按这个次序列出 */
const SECTIONS: [id: string, name: string][] = [
  ["dream", "愿景"],
  ["dock", "星坞"],
  ["robot", "产品"],
  ["simulation", "仿真"],
  ["models", "模型"],
  ["strategy", "战略"],
  ["ecosystem", "生态"],
  ["opensource", "开源"],
];

const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/** 全屏展示的开关：演示与录屏用。 */
function FullscreenButton() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const read = () => setOn(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", read);
    return () => document.removeEventListener("fullscreenchange", read);
  }, []);
  const toggle = () => void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => undefined);
  return (
    <button onClick={toggle} aria-label={on ? "退出全屏" : "全屏展示"} title={on ? "退出全屏（Esc）" : "全屏展示"} className="grid size-8 shrink-0 place-items-center text-fg/60 transition-colors hover:text-fg max-md:hidden">
      {on ? <Minimize className="size-3.5" /> : <Maximize className="size-3.5" />}
    </button>
  );
}

/**
 * 星坞空间的官网（开源版）。自上而下：首屏、序章（横向展开的七十年）、太空船坞、无人之境、锚点一号、仿真、
 * 物理 AI（报告版式）、作业疆域与预研、生态全景（下滑运镜）、开源计划与结语。各段的文字在 lib/company.ts 与 lib/opensource.ts。
 * 页面是纯静态的：原先实时渲染的仿真画面在这里是录像（public/media/sim-*.mp4）。
 */
export function Home() {
  // 手机上的导航菜单：整屏展开，点一项滑到那一段并收起
  const [menu, setMenu] = useState(false);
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
        <div className="mx-auto flex h-16 max-w-[1320px] items-center gap-12 px-12 max-md:h-14 max-md:gap-4 max-md:px-5">
          <button onClick={() => jump("top")} aria-label="星坞空间 ASTERDOCK" className="shrink-0">
            <img src={asset("/brand/asterdock-light.png")} alt="ASTERDOCK" className="h-7 max-md:h-[22px]" />
          </button>
          <nav className="flex gap-8 max-md:hidden">
            {SECTIONS.map(([id, name]) => (
              <button key={id} onClick={() => jump(id)} className="text-[13px] tracking-[0.16em] whitespace-nowrap text-fg/65 transition-colors hover:text-fg">
                {name}
              </button>
            ))}
          </nav>
          <a href={`${GITHUB}/AsterStudio`} target="_blank" rel="noreferrer" className="mono ml-auto flex shrink-0 items-center gap-2 text-[12px] tracking-[0.14em] whitespace-nowrap text-fg/60 transition-colors hover:text-fg max-md:hidden">
            GitHub
            <span className="border border-white/25 px-1.5 py-px text-[10px] tracking-[0.1em] text-fg/45">开源</span>
          </a>
          <a href={`mailto:${CONTACT}`} className="mono shrink-0 text-[12px] tracking-[0.14em] whitespace-nowrap text-fg/60 transition-colors hover:text-fg max-md:hidden">
            联系我们
          </a>
          <FullscreenButton />
          <button onClick={() => setMenu(true)} aria-label="打开导航" className="-mr-2 ml-auto grid size-10 place-items-center text-fg/80 md:hidden">
            <Menu className="size-5" strokeWidth={1.4} />
          </button>
        </div>
      </header>

      {menu && (
        <div role="dialog" aria-label="导航" className="fixed inset-0 z-50 flex animate-[fade-in_.25s_ease-out] flex-col bg-black/96 md:hidden">
          <div className="flex h-14 shrink-0 items-center justify-between px-5">
            <img src={asset("/brand/asterdock-light.png")} alt="ASTERDOCK" className="h-[22px]" />
            <button onClick={() => setMenu(false)} aria-label="关闭导航" className="-mr-2 grid size-10 place-items-center text-fg/80">
              <X className="size-5" strokeWidth={1.4} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center px-5">
            {SECTIONS.map(([id, name], n) => (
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

      <Navigator sections={SECTIONS} />
      <Hero />
      <Prologue />
      <Dockyard />
      <Drift text="立足于无垠之处" en="A foothold in the boundless" />
      <Frontier />
      <Robot />
      <Simulation />
      <Model />
      <Drift text="Fly Me to the Moon" reverse />
      <Strategy />
      <Ecosystem />
      <Drift text="星海辽阔，我们并非独行" en="Not alone among the stars" />
      <OpenSource />
      <Closing />
      <Footer sections={SECTIONS} jump={jump} />
    </div>
  );
}
