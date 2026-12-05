import { asset } from "@/lib/asset";
import { LINES, RESERVES, STRATEGY } from "@/lib/company";
import { useCopy } from "@/lib/i18n";
import { Parallax, Reveal } from "@/ui/motion";
import { Heading, Kicker, Rich } from "./kit";

/** 战略：作业的疆域、月面的协同规划与更远处的预研。 */
export function Strategy() {
  const strategy = useCopy(STRATEGY);
  const lines = useCopy(LINES);
  const reserves = useCopy(RESERVES);
  return (
    <section id="strategy" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-12 pt-40 pb-36 max-md:px-5 max-md:pt-24 max-md:pb-24">
        <Heading kicker={strategy.domainsKicker} title={<Rich text={strategy.domainsTitle} hollow="hollow max-md:block" />} wide>
          {strategy.domainsBody}
        </Heading>
        <div className="mt-14 grid grid-cols-3 gap-3 max-md:mt-10 max-md:grid-cols-1">
          {lines.map((line, n) => (
            <Reveal key={line.name} delay={n * 150} className={n === 1 ? "md:mt-16" : ""}>
              <article className="group relative h-[520px] overflow-hidden border border-white/10 max-md:h-[400px]">
                <Parallax src={asset(line.image)} alt={line.name} className="absolute inset-0 transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]" position={line.position} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/5" />
                <div className="absolute inset-x-0 bottom-0 p-9 max-md:p-6">
                  <div className="mono text-[11px] tracking-[0.2em] text-fg/55 uppercase">{line.tag}</div>
                  <div className="epic mt-4 text-[30px] leading-[1.25] max-md:mt-3 max-md:text-[24px] en:text-[26px] en:max-md:text-[22px]">{line.name}</div>
                  <p className="mt-4 text-[14px] leading-[1.9] text-fg/75">{line.about}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal stop className="relative mt-32 overflow-hidden border border-white/10 max-md:mt-20">
          <Parallax src={asset("/media/bg-moon-surface.jpg")} alt="" className="absolute inset-0" shift={0.1} position="50% 60%" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
          <div className="relative max-w-[680px] px-12 py-24 max-md:px-6 max-md:py-14">
            <Kicker>Fly Me to the Moon</Kicker>
            <h3 className="epic mt-6 text-[46px] leading-[1.25] max-md:text-[28px] en:max-md:text-[22px]">
              <Rich text={strategy.moonTitle} />
            </h3>
            <p className="mt-6 text-[15.5px] leading-[2] text-fg/75 max-md:text-[14px] max-md:leading-[1.9]">{strategy.moonBody}</p>
          </div>
        </Reveal>

        <div data-stop className="mt-32 max-md:mt-20">
          <Heading kicker={strategy.reserveKicker} title={<Rich text={strategy.reserveTitle} />} wide>
            {strategy.reserveBody}
          </Heading>
          <div className="mt-14 grid grid-cols-3 gap-x-6 gap-y-12 max-md:mt-10 max-md:grid-cols-1 max-md:gap-y-7">
            {reserves.map((item, n) => (
              <Reveal key={item.name} delay={(n % 3) * 120}>
                <article className="group grid grid-cols-[150px_minmax(0,1fr)] gap-5 max-md:grid-cols-[112px_minmax(0,1fr)] max-md:gap-4">
                  <div className="h-[100px] overflow-hidden border border-white/10 max-md:h-[78px]">
                    <img src={asset(item.image)} alt={item.name} loading="lazy" className="size-full object-cover opacity-75 transition-all duration-[1200ms] ease-out group-hover:scale-[1.06] group-hover:opacity-100" />
                  </div>
                  <div>
                    <div className="text-[15.5px] leading-[1.5] tracking-[0.03em]">{item.name}</div>
                    <p className="mt-2 text-[12.5px] leading-[1.85] text-fg/55">{item.about}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
