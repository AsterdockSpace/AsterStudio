import { asset } from "@/lib/asset";
import { ABILITIES, CHALLENGES, CRAFT, DOCKYARD, FRONTIER, PAYLOAD, ROBOT, SENSING } from "@/lib/company";
import { useCopy } from "@/lib/i18n";
import { Parallax, Reveal } from "@/ui/motion";
import { Clip, Kicker, Rich } from "./kit";

/**
 * 太空船坞：星坞这个名字的由来，与维护、建造、转运三项能力（各配一张在轨实拍的场景照片）。
 * 背景是一段仿真录像：二代机在 TESS 星体表面行走（公开发布的航天器模型，锚点为示意布设）。
 */
export function Dockyard() {
  const dock = useCopy(DOCKYARD);
  const craft = useCopy(CRAFT);
  return (
    <section id="dock" className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[112vh] min-h-[780px]">
        <Clip src="/media/sim-tess.mp4" className="absolute inset-y-0 right-[-6%] left-[24%] animate-[fade-in_1.6s_ease-out] max-md:right-0 max-md:left-0" />
        <div className="pointer-events-none absolute inset-0 bg-black/60 md:hidden" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-black from-40% to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
      </div>
      <div className="relative mx-auto max-w-[1320px] px-12 pt-44 pb-32 max-md:px-5 max-md:pt-28 max-md:pb-20">
        <div className="max-w-[600px]">
          <Reveal>
            <Kicker>{dock.kicker}</Kicker>
            <h2 className="epic mt-7 text-[68px] leading-[1.16] max-md:text-[36px] max-md:leading-[1.22] en:text-[46px] en:max-md:text-[30px]">
              <Rich text={dock.title} />
            </h2>
          </Reveal>
          <div className="mt-11 space-y-6 text-[16.5px] leading-[2.05] text-fg/80 max-md:mt-8 max-md:space-y-5 max-md:text-[14.5px] max-md:leading-[1.9]">
            {dock.lines.map((line, n) => (
              <Reveal key={line} delay={150 + n * 140}>
                <p className={n === 0 ? "border-l border-white/60 pl-5 text-[19px] text-fg max-md:pl-4 max-md:text-[16px]" : ""}>{line}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-32 grid grid-cols-3 gap-6 max-md:mt-16 max-md:grid-cols-1 max-md:gap-4">
          {craft.map((craft, n) => (
            <Reveal key={craft.name} delay={n * 160} className={["", "md:mt-14", "md:mt-28"][n]}>
              <article className="group relative overflow-hidden border border-white/10 bg-black/80 transition-all duration-700 hover:-translate-y-2 hover:border-white/35">
                <div className="relative h-[270px] overflow-hidden max-md:h-[200px]">
                  <Parallax src={asset(craft.image)} alt={craft.name} className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" position={craft.position} />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent" />
                </div>
                <div className="relative px-8 pt-5 pb-9 max-md:px-6 max-md:pb-7">
                  <div className="mono text-[10.5px] tracking-[0.26em] text-fg/40 uppercase">
                    0{n + 1} · {craft.tag}
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <span className="h-px w-8 bg-white/60 transition-all duration-700 group-hover:w-14" />
                    <span className="text-[22px] tracking-[0.08em]">{craft.name}</span>
                  </div>
                  <p className="mt-4 text-[14px] leading-[1.9] text-fg/60">{craft.about}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 为什么是机器人：轨道与月面上，人无法久留。左边是五个难处，右边一幅出舱的照片，照片按原图尺寸收着放。 */
export function Frontier() {
  const frontier = useCopy(FRONTIER);
  const challenges = useCopy(CHALLENGES);
  return (
    <section id="frontier" className="relative overflow-hidden">
      <Parallax src={asset("/media/bg-earth-limb.jpg")} className="absolute inset-0 opacity-40" position="50% 30%" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
      <div className="relative mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-20 px-12 py-40 max-md:grid-cols-1 max-md:gap-12 max-md:px-5 max-md:py-24">
        <div>
          <Reveal>
            <Kicker>{frontier.kicker}</Kicker>
            <h2 className="epic mt-7 text-[64px] leading-[1.16] max-md:text-[32px] max-md:leading-[1.25] en:text-[50px] en:max-md:text-[30px]">
              <Rich text={frontier.title} />
            </h2>
            <p className="mt-8 max-w-[560px] text-[16px] leading-[2] text-fg/70 max-md:mt-6 max-md:text-[14.5px] max-md:leading-[1.9]">{frontier.body}</p>
          </Reveal>
          <ol className="mt-14 max-md:mt-10">
            {challenges.map((item, n) => (
              <li key={item.name}>
                <Reveal delay={n * 100} className="group grid grid-cols-[64px_minmax(0,1fr)] items-baseline border-t border-white/12 py-6 max-md:grid-cols-[38px_minmax(0,1fr)] max-md:py-5 transition-colors hover:border-white/50">
                  <span className="mono text-[13px] text-fg/35 transition-colors group-hover:text-fg">0{n + 1}</span>
                  <div>
                    <div className="text-[19px] tracking-[0.05em] max-md:text-[16.5px]">{item.name}</div>
                    <p className="mt-2 text-[14px] leading-[1.9] text-fg/60">{item.about}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal delay={200} className="self-center">
          <figure className="relative ml-auto max-w-[520px]">
            <img src={asset("/media/challenge-eva.jpg")} alt={frontier.photo} className="w-full border border-white/10 opacity-90" loading="lazy" />
            <figcaption className="mono mt-4 text-[11px] tracking-[0.18em] text-fg/40 uppercase">{frontier.caption}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/** 机器人产品：锚点一号的整幅画面与指标，随后是它已学会的作业，配一段二代机在卫星表面行走的仿真录像。 */
export function Robot() {
  const robot = useCopy(ROBOT);
  const payload = useCopy(PAYLOAD);
  const abilities = useCopy(ABILITIES);
  const sensing = useCopy(SENSING);
  return (
    <section id="robot">
      <div className="relative h-dvh min-h-[820px] overflow-hidden max-md:min-h-[680px]">
        <Parallax src={asset("/media/anchor-one.jpg")} alt={robot.photo} className="absolute inset-0" position="50% 45%" shift={0.08} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black via-black/75 to-transparent" />
        {/* 手机上标题与说明压在机械臂的亮面上：上半幅再垫一层暗色 */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-black/85 via-black/65 to-transparent md:hidden" />
        <div className="relative mx-auto flex h-full max-w-[1320px] flex-col justify-between px-12 pt-36 pb-16 max-md:px-5 max-md:pt-24 max-md:pb-10">
          <Reveal>
            <Kicker>{robot.kicker}</Kicker>
            <h2 className="epic mt-6 text-[136px] leading-[1.04] tracking-[0.02em] max-md:text-[64px] en:max-md:text-[54px]">
              <Rich text={robot.title} />
            </h2>
            <p className="mt-7 max-w-[500px] text-[17px] leading-[2] text-fg/85 max-md:mt-5 max-md:text-[14.5px] max-md:leading-[1.9]">{robot.body}</p>
          </Reveal>
          <div>
            <div className="grid grid-cols-[1fr_1fr_1.2fr_1.2fr_1.6fr] gap-6 max-md:grid-cols-2 max-md:gap-x-5 max-md:gap-y-4">
              {payload.map(([label, value], n) => (
                <Reveal key={label} delay={n * 90} className={`border-t border-white/25 pt-5 max-md:pt-3 ${n === 4 ? "max-md:col-span-2" : ""}`}>
                  <div className="num text-[27px] leading-none font-light whitespace-nowrap max-md:text-[20px]">{value}</div>
                  <div className="mt-3 text-[12.5px] tracking-[0.08em] text-fg/55 max-md:mt-2 max-md:text-[11.5px]">{label}</div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={500}>
              <p className="mono mt-8 text-[12px] tracking-[0.16em] text-fg/50 max-md:mt-5 max-md:text-[10.5px] max-md:leading-[1.8] max-md:tracking-[0.08em]">{robot.sensing} · {sensing}</p>
            </Reveal>
          </div>
        </div>
      </div>

      <div data-stop className="relative overflow-hidden">
        <Parallax src={asset("/media/bg-earth-dusk.jpg")} className="absolute inset-0 opacity-70" position="50% 70%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black" />
        <div className="relative mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-20 px-12 py-36 max-md:grid-cols-1 max-md:gap-12 max-md:px-5 max-md:py-24">
          <div>
            <Reveal>
              <Kicker>{robot.skillsKicker}</Kicker>
              <h3 className="epic mt-6 text-[48px] leading-[1.22] max-md:text-[32px]">
                <Rich text={robot.skillsTitle} />
              </h3>
            </Reveal>
            <ol className="mt-12 max-md:mt-8">
              {abilities.map((ability, n) => (
                <li key={ability}>
                  <Reveal delay={n * 100} className="group flex items-baseline gap-7 border-t border-white/12 py-5 max-md:gap-5 max-md:py-4 transition-colors hover:border-white/50">
                    <span className="mono text-[13px] text-fg/35">0{n + 1}</span>
                    <span className="text-[21px] font-light tracking-[0.05em] transition-transform duration-500 group-hover:translate-x-2 max-md:text-[16.5px]">{ability}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <Reveal delay={150}>
            <figure>
              <Clip src="/media/sim-landsat.mp4" className="aspect-[16/10] border border-white/12" />
              <figcaption className="mono mt-4 text-[11px] tracking-[0.16em] text-fg/40 uppercase max-md:text-[10px] max-md:leading-[1.8] max-md:tracking-[0.08em]">{robot.caption}</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
