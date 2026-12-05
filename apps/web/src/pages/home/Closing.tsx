import { asset } from "@/lib/asset";
import { BRANDS, CONTACT, LEGAL_NAME, STUDIO, TITLE } from "@/lib/company";
import { Parallax, Reveal } from "@/ui/motion";

/**
 * 结语：共赴星海之约，下面是联系方式。底图是晨昏线上的地球与一座空间站；文字靠左，把画面中间的空间站让出来。
 */
export function Closing() {
  return (
    <section className="relative overflow-hidden">
      <Parallax src={asset("/media/bg-earth-red.jpg")} alt="" className="absolute inset-0" position="55% 50%" shift={0.08} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
      <div className="relative mx-auto max-w-[1320px] px-12 py-56 max-md:px-5 max-md:py-32">
        <Reveal>
          <div className="mono text-[11.5px] tracking-[0.36em] text-fg/60 max-md:text-[10.5px] max-md:tracking-[0.2em]">{TITLE.join("")}</div>
          <h2 className="epic mt-8 text-[104px] leading-[1.08] tracking-[0.02em] max-md:mt-6 max-md:text-[54px]">
            共赴
            <br />
            <span className="shine">星海之约</span>
          </h2>
          <p className="mt-9 text-[18px] leading-[1.9] tracking-[0.08em] text-fg/85 max-md:mt-6 max-md:text-[15px] max-md:tracking-[0.04em]">人类的星际文明时代，从今日启程。</p>
          <a href={`mailto:${CONTACT}`} className="mono mt-14 inline-flex h-14 items-center border border-white/50 px-10 text-[15px] tracking-[0.16em] max-md:mt-10 max-md:h-12 max-md:px-5 max-md:text-[13px] max-md:tracking-[0.1em] transition-colors hover:bg-fg hover:text-bg">
            {CONTACT}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/** 页脚：品牌、几个名称各指什么、联系方式与页内导航。 */
export function Footer({ sections, jump }: { sections: [string, string][]; jump: (id: string) => void }) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      <img src={asset("/media/bg-moon-surface.jpg")} alt="" className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] w-full object-cover object-top opacity-25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/75 to-transparent" />
      <div className="relative mx-auto max-w-[1320px] px-12 pt-20 pb-10 max-md:px-5 max-md:pt-14 max-md:pb-8">
        <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-16 max-md:grid-cols-1 max-md:gap-10">
          <div>
            <img src={asset("/brand/asterdock-light.png")} alt="ASTERDOCK" className="h-11 max-md:h-8" />
            <p className="mt-6 max-w-[340px] text-[13.5px] leading-[1.8] text-fg/55">{TITLE.join("")}。</p>
            <a href={`mailto:${CONTACT}`} className="mono mt-6 inline-block border-b border-white/30 pb-1 text-[15px] tracking-[0.08em] transition-colors hover:border-fg">
              {CONTACT}
            </a>
          </div>
          <dl className="space-y-4 text-[13px]">
            {[...BRANDS, STUDIO].map((brand) => (
              <div key={brand.mark}>
                <dt className="display text-[15px] tracking-[0.2em]">{brand.mark}</dt>
                <dd className="mt-1 text-fg/50">
                  {brand.name} · {brand.role}
                </dd>
              </div>
            ))}
          </dl>
          <nav className="grid grid-cols-2 content-start gap-x-8 gap-y-3 text-[13px] text-fg/60">
            {sections.map(([id, name]) => (
              <button key={id} onClick={() => jump(id)} className="text-left transition-colors hover:text-fg">
                {name}
              </button>
            ))}
          </nav>
        </div>
        <div className="mono mt-20 flex items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] tracking-[0.1em] text-fg/40 max-md:mt-12 max-md:text-[10px] max-md:tracking-[0.04em]">
          <span>© 2026 {LEGAL_NAME}</span>
          <span>北京 · 华南</span>
        </div>
      </div>
    </footer>
  );
}
