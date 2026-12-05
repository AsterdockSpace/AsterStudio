import { asset } from "@/lib/asset";
import { LINES, RESERVES } from "@/lib/company";
import { Parallax, Reveal } from "@/ui/motion";
import { Heading, Kicker } from "./kit";

/** 战略：作业的疆域、月面的协同规划与更远处的预研。 */
export function Strategy() {
  return (
    <section id="strategy" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-12 pt-40 pb-36 max-md:px-5 max-md:pt-24 max-md:pb-24">
        <Heading kicker="Domains · 作业疆域" title={<>从近地轨道，<span className="hollow max-md:block">到月球南极</span></>} wide>
          机器人要去的地方，正是人去不了、也不该久留的地方。
        </Heading>
        <div className="mt-14 grid grid-cols-3 gap-3 max-md:mt-10 max-md:grid-cols-1">
          {LINES.map((line, n) => (
            <Reveal key={line.name} delay={n * 150} className={n === 1 ? "md:mt-16" : ""}>
              <article className="group relative h-[520px] overflow-hidden border border-white/10 max-md:h-[400px]">
                <Parallax src={asset(line.image)} alt={line.name} className="absolute inset-0 transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]" position={line.position} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/5" />
                <div className="absolute inset-x-0 bottom-0 p-9 max-md:p-6">
                  <div className="mono text-[11px] tracking-[0.2em] text-fg/55 uppercase">{line.tag}</div>
                  <div className="epic mt-4 text-[30px] leading-[1.25] max-md:mt-3 max-md:text-[24px]">{line.name}</div>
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
            <h3 className="epic mt-6 text-[46px] leading-[1.25] max-md:text-[28px]">
              在月球南极，
              <br />
              <span className="hollow">规划第一条路</span>
            </h3>
            <p className="mt-6 text-[15.5px] leading-[2] text-fg/75 max-md:text-[14px] max-md:leading-[1.9]">在月球南极的实测地形上，统一编排月面车、环月卫星与地面站：推算坡度、光照、通信视线与水冰潜势，规划路线与链路窗口，遇到新的障碍即时重规划。星壤的认知与柔顺操控，已在模拟星壤的实物铲挖中得到验证。</p>
          </div>
        </Reveal>

        <div data-stop className="mt-32 max-md:mt-20">
          <Heading kicker="Technology Reserve · 预研" title={<>更远处的<span className="hollow">准备</span></>} wide>
            锚点一号之外的预研已经铺开，为组网、空间站与月面阶段备好工具。
          </Heading>
          <div className="mt-14 grid grid-cols-3 gap-x-6 gap-y-12 max-md:mt-10 max-md:grid-cols-1 max-md:gap-y-7">
            {RESERVES.map((item, n) => (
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
