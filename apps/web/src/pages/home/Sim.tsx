import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { STAGE } from "@/lib/company";
import { useCopy } from "@/lib/i18n";
import stage from "@/lib/stage.json";
import { useNear } from "@/ui/motion";
import { Kicker, Rich } from "./kit";

/**
 * 录像对应的逐帧读数（lib/stage.json）：与录像同一次仿真运行、同时记下的，每 0.1 秒一条——
 * 任务时间、控制器阶段、支撑端锁紧扭矩、关节力矩峰值，以及已经走过几个阶段。
 */
const TRACK = stage.track as [time: string, phase: string, clamp: string, torque: string, lit: number][];
const PHASES = stage.phases as [width: number, color: string][];
const TOTAL = PHASES.reduce((sum, [width]) => sum + width, 0);

/**
 * AsterLab 仿真：一段录下的仿真运行铺满一屏——二代机在平板式小卫星顶面对接并换支撑（演示用的占位航天器）。
 * 下面的四个读数与阶段条跟着录像的播放位置走，取的是这次运行里那一刻的真实数值。滚远了暂停。
 */
export function Simulation() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const near = useNear(section);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (!near) return player.pause();
    void player.play().catch(() => undefined);
    let id = 0;
    const tick = () => {
      id = requestAnimationFrame(tick);
      setIndex(Math.min(TRACK.length - 1, Math.max(0, Math.round(player.currentTime * 10) - 1)));
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [near]);
  const [time, phase, clamp, torque, lit] = TRACK[index]!;
  const copy = useCopy(STAGE);
  const readings: [string, string, string?][] = [
    [copy.readings.time, time, "s"],
    [copy.readings.phase, phase],
    [copy.readings.clamp, clamp, "N·m"],
    [copy.readings.torque, torque, "N·m"],
  ];
  return (
    <section id="simulation" ref={section} className="relative h-dvh min-h-[640px] overflow-hidden bg-black">
      <video ref={video} src={near ? asset("/media/sim-stage.mp4") : undefined} poster={near ? asset("/media/sim-stage.jpg") : undefined} muted loop playsInline preload="none" className="absolute inset-0 size-full object-cover" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/85 to-transparent" />
      {/* 左半边垫一层暗色：卫星的太阳翼和夜景灯光都比黑底亮，字压在上面要读得清 */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[58%] bg-gradient-to-r from-black/85 via-black/45 to-transparent max-md:w-full max-md:bg-gradient-to-b max-md:from-black/80 max-md:via-black/20" />
      <div className="pointer-events-none absolute inset-x-0 top-28 max-md:top-24">
        <div className="mx-auto max-w-[1320px] px-12 max-md:px-5">
          <Kicker>{copy.kicker}</Kicker>
          <h2 className="epic mt-6 text-[56px] leading-[1.15] max-md:text-[34px]">
            <Rich text={copy.title} />
          </h2>
          <p className="mt-6 max-w-[500px] text-[15.5px] leading-[1.95] text-fg/70 max-md:mt-4 max-md:text-[14px]">{copy.body}</p>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-10 max-md:bottom-6">
        <div className="mx-auto max-w-[1320px] px-12 max-md:px-5">
          <div className="grid max-w-[900px] grid-cols-4 gap-8 max-md:grid-cols-2 max-md:gap-x-5 max-md:gap-y-5">
            {readings.map(([label, value, unit]) => (
              <div key={label} className="border-l border-white/25 pl-5 max-md:pl-3">
                <div className="mono text-[11px] tracking-[0.18em] text-fg/45">{label}</div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="num text-[40px] leading-none font-light max-md:text-[24px]">{value}</span>
                  {unit && <span className="mono text-[11px] text-fg/45">{unit}</span>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex h-[2px] overflow-hidden bg-white/10 max-md:mt-6">
            {PHASES.map(([width, color], n) => (
              <div key={n} style={{ width: `${(width / TOTAL) * 100}%`, background: color, opacity: n < lit ? 0.95 : 0.25 }} />
            ))}
          </div>
          <div className="mono mt-4 text-[10.5px] tracking-[0.16em] text-fg/35 uppercase max-md:text-[9.5px] max-md:leading-[1.8] max-md:tracking-[0.06em]">{copy.caption}</div>
        </div>
      </div>
    </section>
  );
}
