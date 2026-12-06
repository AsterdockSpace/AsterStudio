import { asset } from "@/lib/asset";
import { PAGES, SITE_TITLE, WORM, type PageId } from "@/lib/company";
import { useCopy, useDocumentLocale, type Text } from "@/lib/i18n";
import { Parallax, Reveal } from "@/ui/motion";
import { Kicker, Rich } from "./home/kit";
import { Model } from "./home/Model";
import { OpenSource } from "./home/OpenSource";
import { ProductIntro } from "./home/Products";
import { Subpage } from "./home/Subpage";

/** 二级页面的标签页标题：页面名在前，站名在后 */
const TITLES = Object.fromEntries(PAGES.map((page) => [page.id, { zh: `${page.name.zh} · ${SITE_TITLE.zh}`, en: `${page.name.en} · ${SITE_TITLE.en}` }])) as Record<PageId, Text>;

/**
 * AsterWorm 页：模型家族的题头，下面是模型的报告——为什么难、分层架构图、无辅助闭环评测、版本路线（home/Model）。
 */
export function AsterWorm() {
  useDocumentLocale(TITLES.asterworm);
  const worm = useCopy(WORM);
  return (
    <Subpage current="asterworm" top={worm.top} sections={[["models", worm.report]]}>
      <section id="top" className="relative h-dvh min-h-[640px] overflow-hidden">
        <Parallax src={asset("/media/bg-earth-limb.jpg")} className="absolute inset-0 opacity-60" position="50% 30%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black" />
        <div className="relative mx-auto flex h-full max-w-[1320px] flex-col justify-end px-12 pb-24 max-md:px-5 max-md:pb-14">
          <Reveal>
            <Kicker>{worm.kicker}</Kicker>
            <h1 className="display mt-7 text-[148px] leading-none tracking-[0.03em] max-md:mt-5 max-md:text-[60px]">AsterWorm</h1>
            <div className="epic mt-8 text-[36px] leading-[1.3] max-md:mt-5 max-md:text-[21px]">
              <Rich text={worm.motto} />
            </div>
          </Reveal>
        </div>
      </section>
      <Model />
    </Subpage>
  );
}

/** AsterStudio 页：训练、评测与星地运控平台的产品介绍，照仓库的 README 写。 */
export function AsterStudio() {
  useDocumentLocale(TITLES.asterstudio);
  return (
    <Subpage current="asterstudio">
      <ProductIntro id="asterstudio" />
    </Subpage>
  );
}

/** AsterLab 页：仿真、分层控制与数据引擎的产品介绍，照仓库的 README 写。 */
export function AsterLab() {
  useDocumentLocale(TITLES.asterlab);
  return (
    <Subpage current="asterlab">
      <ProductIntro id="asterlab" />
    </Subpage>
  );
}

/** 开源计划页：为什么开源、三条做法、两个项目与界面截图。 */
export function OpenSourcePage() {
  useDocumentLocale(TITLES.opensource);
  return (
    <Subpage current="opensource">
      <div id="top">
        <OpenSource />
      </div>
    </Subpage>
  );
}
