import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import { CHROME, PAGES, type PageId } from "@/lib/company";
import { useCopy } from "@/lib/i18n";
import { Bgm } from "./Bgm";
import { jump, LanguageSwitch } from "./kit";
import { Navigator } from "./Navigator";
import { PageLink } from "./PageLink";

/** 顶栏里的那一组页面链接：四个二级页面，只有 AsterWorm 用标题的那款加粗窄体字，当前所在的一个亮着。首页与各二级页面的顶栏都用它。 */
export function PageNav({ current, className = "" }: { current?: PageId; className?: string }) {
  const pages = useCopy(PAGES);
  const chrome = useCopy(CHROME);
  return (
    <nav aria-label={chrome.pages} className={`flex gap-9 max-md:hidden en:gap-7 ${className}`}>
      {pages.map((page) => (
        <PageLink key={page.id} to={page.id} className={`whitespace-nowrap transition-colors hover:text-fg ${page.id === "asterworm" ? "display text-[14px] tracking-[0.14em]" : "text-[13px] tracking-[0.12em]"} ${page.id === current ? "text-fg" : page.id === "asterworm" ? "text-fg/85" : "text-fg/65"}`}>
          {page.name}
        </PageLink>
      ))}
    </nav>
  );
}

/**
 * 官网二级页面的外框：与首页同样的底色、竖线与顶栏（标志回首页，四个页面的链接，回首页、语言切换与背景音乐开关），
 * 右侧的分段指示器（`sections` 是这一页里各段的 id 与名字；逗号、句号键换上下一个画面），里面放这一页的内容。
 * 手机上顶栏放不下四个链接，在页首下面另排一行。
 */
export function Subpage({ current, sections = [], top, children }: { current: PageId; sections?: [string, string][]; top?: string; children: ReactNode }) {
  const chrome = useCopy(CHROME);
  const pages = useCopy(PAGES);
  return (
    <div data-scroller className="h-dvh overflow-x-hidden overflow-y-auto bg-black text-fg">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-20 mx-auto grid max-w-[1320px] grid-cols-4 px-12 max-md:px-5">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className={`border-l border-white/[0.045] ${n === 3 ? "border-r" : ""}`} />
        ))}
      </div>
      <header className="fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-black/85 to-transparent">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center gap-12 px-12 max-md:h-14 max-md:gap-4 max-md:px-5 en:gap-9 en:max-md:gap-4">
          <PageLink label={chrome.back} className="shrink-0">
            <img src={asset("/brand/asterdock-light.png")} alt="ASTERDOCK" className="h-7 max-md:h-[22px]" />
          </PageLink>
          <PageNav current={current} />
          <PageLink className="mono ml-auto flex shrink-0 items-center gap-2 text-[12px] tracking-[0.14em] whitespace-nowrap text-fg/60 transition-colors hover:text-fg">
            <ArrowLeft className="size-3.5" strokeWidth={1.4} />
            {chrome.back}
          </PageLink>
          <LanguageSwitch label={chrome.language} />
          <Bgm labels={chrome} />
        </div>
        <nav aria-label={chrome.pages} className="flex gap-5 overflow-x-auto px-5 pb-2 md:hidden">
          {pages.map((page) => (
            <PageLink key={page.id} to={page.id} className={`text-[12.5px] tracking-[0.08em] whitespace-nowrap ${page.id === current ? "text-fg" : "text-fg/55"}`}>
              {page.name}
            </PageLink>
          ))}
        </nav>
      </header>
      <Navigator sections={sections} top={top ?? chrome.top} labels={chrome} />
      {children}
      <footer className="border-t border-white/10 bg-black">
        <div className="mono mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-12 py-8 text-[11px] tracking-[0.1em] text-fg/40 max-md:px-5 max-md:text-[10px]">
          <PageLink className="transition-colors hover:text-fg">{chrome.back}</PageLink>
          <button onClick={() => jump("top")} className="transition-colors hover:text-fg">
            {chrome.top} ↑
          </button>
        </div>
      </footer>
    </div>
  );
}
