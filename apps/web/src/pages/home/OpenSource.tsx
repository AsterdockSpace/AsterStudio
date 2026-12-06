import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { asset } from "@/lib/asset";
import { useCopy, type Localized } from "@/lib/i18n";
import { MANIFESTO, OPEN, PLEDGES, PROJECTS, type Project as Data, type Shot as ShotData } from "@/lib/opensource";
import { Parallax, Reveal } from "@/ui/motion";
import { Kicker, Rich } from "./kit";

type Project = Localized<Data>;
type Shot = Localized<ShotData>;
type Copy = Localized<typeof OPEN>;

/**
 * ASTERDOCK SPACE 开源计划：为什么开源、三条做法，然后是 AsterStudio 与 AsterLab 两个项目——
 * 各自是什么、开放到哪一步、仓库在哪，以及几张界面截图（还没有开源的部分先以截图示人）。点截图放大。
 * `shots` 为假时不放截图（AsterWorm 页上，前面两个产品的介绍里已经有了）。
 */
export function OpenSource({ shots = true }: { shots?: boolean }) {
  const [open, setOpen] = useState<Shot | null>(null);
  const copy = useCopy(OPEN);
  const manifesto = useCopy(MANIFESTO);
  const pledges = useCopy(PLEDGES);
  const projects = useCopy(PROJECTS);
  return (
    <section id="opensource" className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[980px]">
        <Parallax src={asset("/media/bg-earth-limb.jpg")} className="absolute inset-0 opacity-45" position="50% 35%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/55 to-black" />
      </div>
      <div className="relative mx-auto max-w-[1320px] px-12 pt-40 pb-36 max-md:px-5 max-md:pt-24 max-md:pb-24">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-20 max-md:grid-cols-1 max-md:gap-8">
          <Reveal>
            <Kicker>{copy.kicker}</Kicker>
            <h2 className="epic mt-7 text-[64px] leading-[1.16] max-md:text-[32px] max-md:leading-[1.25] en:text-[52px] en:max-md:text-[30px]">
              <Rich text={copy.title} />
            </h2>
          </Reveal>
          <div className="space-y-6 self-end text-[16.5px] leading-[2.05] text-fg/75 max-md:space-y-5 max-md:text-[14.5px] max-md:leading-[1.9]">
            {manifesto.map((line, n) => (
              <Reveal key={line} delay={150 + n * 140}>
                <p className={n === 1 ? "border-l border-white/60 pl-5 text-fg" : ""}>{line}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-3 gap-10 max-md:mt-14 max-md:grid-cols-1 max-md:gap-8">
          {pledges.map((pledge, n) => (
            <Reveal key={pledge.name} delay={n * 120} className="border-t border-white/25 pt-6">
              <div className="mono text-[12px] text-fg/35">0{n + 1}</div>
              <div className="mt-3 text-[21px] tracking-[0.06em] max-md:text-[18px]">{pledge.name}</div>
              <p className="mt-3 text-[14px] leading-[1.95] text-fg/60">{pledge.about}</p>
            </Reveal>
          ))}
        </div>

        {projects.map((project) => (
          <Repo key={project.mark} project={shots ? project : { ...project, shots: [] }} copy={copy} onOpen={setOpen} />
        ))}

        <Reveal className="mt-20">
          <p className="mono text-[11px] leading-[1.9] tracking-[0.12em] text-fg/35">{copy.footnote}</p>
        </Reveal>
      </div>
      {open && <Lightbox shot={open} close={copy.close} onClose={() => setOpen(null)} />}
    </section>
  );
}

/** 一个项目：名称、定位与开放状态，仓库入口，能力清单，下面是界面截图。 */
function Repo({ project, copy, onOpen }: { project: Project; copy: Copy; onOpen: (shot: Shot) => void }) {
  return (
    <div data-stop className="mt-32 scroll-mt-24 max-md:mt-20">
      <Reveal className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-end gap-20 border-b border-white/15 pb-10 max-md:grid-cols-1 max-md:gap-7 max-md:pb-8">
        <div>
          <div className="mono flex items-center gap-3 text-[11px] tracking-[0.24em] text-fg/50 uppercase">
            <span className={`size-1.5 rounded-full ${project.repo ? "bg-accent" : "bg-fg/40"}`} />
            {project.status}
          </div>
          <h3 className="display mt-5 text-[72px] leading-none tracking-[0.04em] max-md:text-[46px]">{project.mark}</h3>
          <div className="mt-4 text-[17px] tracking-[0.08em] text-fg/70 max-md:mt-3 max-md:text-[15px]">{project.role}</div>
        </div>
        <div>
          <p className="text-[15px] leading-[2] text-fg/70 max-md:text-[14px] max-md:leading-[1.9]">{project.about}</p>
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noreferrer" className="mono mt-7 inline-flex h-12 items-center gap-3 border border-white/50 px-6 text-[13px] tracking-[0.1em] max-md:mt-5 max-md:h-11 max-md:gap-2 max-md:px-4 max-md:text-[11px] max-md:tracking-[0.04em] transition-colors hover:bg-fg hover:text-bg">
              {project.repo.replace("https://", "")}
              <ArrowUpRight className="size-4" strokeWidth={1.4} />
            </a>
          ) : (
            <div className="mono mt-7 inline-flex h-12 items-center border border-white/15 px-6 text-[13px] tracking-[0.1em] text-fg/45">{copy.pending}</div>
          )}
        </div>
      </Reveal>
      <Reveal delay={120} className="mt-7 flex flex-wrap gap-x-7 gap-y-2 max-md:gap-x-5">
        {project.features.map((feature) => (
          <span key={feature} className="mono text-[11.5px] tracking-[0.14em] text-fg/50">
            <span className="mr-2 text-fg/25">/</span>
            {feature}
          </span>
        ))}
      </Reveal>
      <div className={`mt-12 grid gap-x-4 ${project.shots.length ? "" : "hidden"} gap-y-10 max-md:mt-9 max-md:grid-cols-1 max-md:gap-y-8 ${project.shots.length % 3 === 0 ? "grid-cols-3" : "grid-cols-2"}`}>
        {project.shots.map((shot, n) => (
          <Reveal key={shot.image} delay={(n % 3) * 110}>
            <figure>
              <button onClick={() => onOpen(shot)} aria-label={copy.enlarge(shot.name)} className="group relative block w-full overflow-hidden border border-white/12 transition-colors hover:border-white/45">
                <img src={asset(shot.image)} alt={`${project.mark} · ${shot.name}`} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top opacity-90 transition-all duration-[1200ms] ease-out group-hover:scale-[1.03] group-hover:opacity-100" />
                <span className="mono absolute top-3 right-3 border border-white/25 bg-black/70 px-2 py-0.5 text-[10px] tracking-[0.14em] text-fg/65">{copy.soon}</span>
              </button>
              <figcaption className="mt-4">
                <div className="flex items-baseline gap-3">
                  <span className="mono text-[11px] text-fg/35">0{n + 1}</span>
                  <span className="text-[16.5px] tracking-[0.05em]">{shot.name}</span>
                </div>
                <p className="mt-2 pl-7 text-[12.5px] leading-[1.85] text-fg/55">{shot.about}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/** 放大看一张截图：点任意处或按 Esc 关闭。 */
function Lightbox({ shot, close, onClose }: { shot: Shot; close: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return createPortal(
    <div role="dialog" aria-label={shot.name} onClick={onClose} className="fixed inset-0 z-50 flex animate-[fade-in_.3s_ease-out] cursor-zoom-out flex-col items-center justify-center bg-black/92 p-10 max-md:p-3">
      <img src={asset(shot.image)} alt={shot.name} className="max-h-[84vh] max-w-full border border-white/15 object-contain" />
      <div className="mt-5 flex items-baseline gap-4 max-md:flex-col max-md:gap-1 max-md:px-2">
        <span className="text-[16px] tracking-[0.05em]">{shot.name}</span>
        <span className="text-[13px] text-fg/55">{shot.about}</span>
      </div>
      <button aria-label={close} className="absolute top-6 right-7 grid size-9 place-items-center border border-white/25 text-fg/70 transition-colors hover:text-fg">
        <X className="size-4" strokeWidth={1.4} />
      </button>
    </div>,
    document.body,
  );
}
