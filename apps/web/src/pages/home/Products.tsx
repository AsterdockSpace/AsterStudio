import { ArrowUpRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { useCopy, type Localized } from "@/lib/i18n";
import { PRODUCTS, type Chapter as ChapterData, type Picture as PictureData, type Product as Data } from "@/lib/products";
import { Reveal } from "@/ui/motion";
import { Kicker, Rich } from "./kit";

type Product = Localized<Data>;
type Chapter = Localized<ChapterData>;
type Picture = Localized<PictureData>;

/**
 * 一个产品的介绍页的内容（AsterLab 或 AsterStudio）：一幅整屏的题图压着名称与一句主张，下面是仓库 README 的全文，一节一节往下排——
 * 每节一个标题、大图、正文、并排的小图、表格与命令行。文字与配图见 lib/products.ts。
 */
export function ProductIntro({ id }: { id: Data["id"] }) {
  const product = useCopy(PRODUCTS).find((entry) => entry.id === id);
  return product ? <Section product={product} /> : null;
}

function Section({ product }: { product: Product }) {
  let numbered = 0;
  return (
    <>
      <section id="top" className="relative h-dvh min-h-[640px] overflow-hidden bg-black">
        <img src={asset(product.cover)} alt={product.mark} className="absolute inset-0 size-full object-cover opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <Reveal className="mx-auto max-w-[1320px] px-12 pb-16 max-md:px-5 max-md:pb-10">
            <Kicker>{product.role}</Kicker>
            <h1 className="display mt-6 text-[132px] leading-none tracking-[0.03em] max-md:mt-4 max-md:text-[56px]">{product.mark}</h1>
            <div className="epic mt-6 text-[34px] leading-[1.3] max-md:mt-4 max-md:text-[21px]">
              <Rich text={product.motto} />
            </div>
            <a href={product.repo} target="_blank" rel="noreferrer" className="mono mt-9 inline-flex h-11 items-center gap-3 border border-white/45 px-5 text-[12.5px] tracking-[0.1em] transition-colors hover:bg-fg hover:text-bg max-md:mt-6 max-md:h-10 max-md:px-4 max-md:text-[11px]">
              {product.repo.replace("https://", "")}
              <ArrowUpRight className="size-4" strokeWidth={1.4} />
            </a>
          </Reveal>
        </div>
      </section>
      <div className="bg-black pb-24 max-md:pb-14">
        {product.chapters.map((chapter, n) => (
          <Block key={n} chapter={chapter} no={chapter.title ? ++numbered : 0} />
        ))}
      </div>
    </>
  );
}

/** README 的一节。带标题的是一段新的开头（也是右侧上下箭头的一个停靠点），不带标题的接着上一节往下排。 */
function Block({ chapter, no }: { chapter: Chapter; no: number }) {
  return (
    <section className={`mx-auto max-w-[1320px] px-12 max-md:px-5 ${chapter.title ? "pt-28 max-md:pt-16" : "pt-14 max-md:pt-9"}`}>
      {chapter.title && (
        <Reveal stop className="mb-10 flex items-baseline gap-5 border-t border-white/20 pt-6 max-md:mb-7 max-md:gap-3.5">
          <span className="mono text-[12px] text-fg/35">{String(no).padStart(2, "0")}</span>
          <h2 className="epic text-[40px] leading-[1.2] max-md:text-[25px]">{chapter.title}</h2>
        </Reveal>
      )}
      {chapter.figure && <Shot picture={chapter.figure} wide />}
      {chapter.body && <Prose lines={chapter.body} lead={!chapter.title} className={chapter.figure ? "mt-9 max-md:mt-6" : ""} />}
      {chapter.code && (
        <Reveal className="mt-9 space-y-6 max-md:mt-6">
          {chapter.code.map((block, n) => (
            <div key={n}>
              {block.label && <div className="mb-2.5 text-[14px] leading-[1.8] text-fg/75 max-md:text-[13px]">{block.label}</div>}
              <pre className="mono overflow-x-auto border border-white/12 bg-white/[0.03] px-5 py-4 text-[12.5px] leading-[1.9] text-fg/85 max-md:px-3.5 max-md:text-[11px]">{block.text}</pre>
            </div>
          ))}
        </Reveal>
      )}
      {chapter.table && (
        <Reveal className="mt-9 overflow-x-auto max-md:mt-6">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-y border-white/25">
                {chapter.table.head.map((cell) => (
                  <th key={cell} className="mono py-3 pr-6 text-[11px] font-normal tracking-[0.16em] text-fg/50">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chapter.table.rows.map((row, n) => (
                <tr key={n} className="border-b border-white/10 align-top">
                  {row.map((cell, k) => (
                    <td key={k} className={`py-3.5 pr-6 text-[13.5px] leading-[1.85] max-md:text-[12.5px] ${k === 0 ? "whitespace-nowrap text-fg max-md:whitespace-normal" : "text-fg/65"} ${k === 0 && row.length > 2 ? "mono" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      )}
      {chapter.gallery && (
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 max-md:mt-7 max-md:grid-cols-1 max-md:gap-y-7">
          {chapter.gallery.map((picture, n) => (
            <Shot key={n} picture={picture} delay={(n % 2) * 120} />
          ))}
        </div>
      )}
      {chapter.closing && <div className="mt-10 max-md:mt-7"><Shot picture={chapter.closing} wide /></div>}
      {chapter.after && <Prose lines={chapter.after} className="mt-9 max-md:mt-6" />}
    </section>
  );
}

/** 正文：收在窄栏里。`lead` 是页首的那一段，字大一号、左边一条线。 */
function Prose({ lines, lead = false, className = "" }: { lines: string[]; lead?: boolean; className?: string }) {
  return (
    <Reveal className={`max-w-[900px] space-y-5 ${lead ? "border-l border-white/60 pl-6 text-[17px] leading-[2.05] text-fg/85 max-md:pl-4 max-md:text-[14.5px] max-md:leading-[1.9]" : "text-[15.5px] leading-[2.05] text-fg/72 max-md:text-[14px] max-md:leading-[1.9]"} ${className}`}>
      {lines.map((line) => (
        <p key={line}>
          <Rich text={line} />
        </p>
      ))}
    </Reveal>
  );
}

/** 一张图与它下面的说明。示意图（svg、png）按原样放全，截图与照片裁成统一的比例。 */
function Shot({ picture, wide = false, delay = 0 }: { picture: Picture; wide?: boolean; delay?: number }) {
  const drawn = /\.(svg|png|gif)$/.test(picture.image);
  return (
    <Reveal delay={delay}>
      <figure>
        <img src={asset(picture.image)} alt={picture.alt} loading="lazy" decoding="async" className={`w-full border border-white/12 ${drawn ? "" : wide ? "aspect-[16/8] object-cover" : "aspect-[16/10] object-cover object-top"} ${drawn && wide ? "mx-auto max-w-[1040px]" : ""}`} />
        {picture.caption && <figcaption className="mono mt-3.5 text-[11.5px] leading-[1.8] tracking-[0.08em] text-fg/50">{picture.caption}</figcaption>}
      </figure>
    </Reveal>
  );
}
