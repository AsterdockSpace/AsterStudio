import { Volume2, VolumeX } from "lucide-react";
import { useSyncExternalStore } from "react";
import { asset } from "@/lib/asset";

/** 背景音乐：Stellardrone《The Belt of Orion》（专辑 Invent the Universe），以 CC BY 4.0 发布；许可要求署名，页脚里的 BgmCredit 就是署名 */
const TRACK = "/media/bgm.mp3";
const VOLUME = 0.45;
/** 头一次打开时从这里起播，秒：曲子开头十秒很静，等不到声音会以为没开 */
const LEAD_IN_S = 10;

// 整页只有一个播放器：顶栏的开关与首屏的引导按钮看的是同一个状态
let player: HTMLAudioElement | null = null;
let playing = false;
let fading = 0;
const watchers = new Set<() => void>();
const set = (next: boolean) => {
  playing = next;
  watchers.forEach((notify) => notify());
};
/** 音量淡入淡出，不突然响起 */
const ramp = (to: number, then?: () => void) => {
  cancelAnimationFrame(fading);
  const audio = player!;
  const from = audio.volume;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 900);
    audio.volume = from + (to - from) * t;
    if (t < 1) fading = requestAnimationFrame(step);
    else then?.();
  };
  fading = requestAnimationFrame(step);
};
/** 开或关背景音乐。浏览器只许在点按之后出声，所以只在点按里调。 */
function toggle() {
  if (!player) {
    const fresh = (player = Object.assign(new Audio(asset(TRACK)), { loop: true, volume: 0 }));
    // 知道时长之后才能跳：只在头一次打开时跳，循环回来仍从头放
    const skip = () => (fresh.currentTime = LEAD_IN_S);
    if (fresh.readyState >= 1) skip();
    else fresh.addEventListener("loadedmetadata", skip, { once: true });
  }
  const audio = player;
  if (playing) {
    ramp(0, () => audio.pause());
    return set(false);
  }
  void audio.play().then(
    () => {
      ramp(VOLUME);
      set(true);
    },
    () => set(false),
  );
}

/** 背景音乐此刻开着没有，以及开关它的函数。 */
export function useBgm(): [boolean, () => void] {
  const on = useSyncExternalStore(
    (notify) => {
      watchers.add(notify);
      return () => void watchers.delete(notify);
    },
    () => playing,
  );
  return [on, toggle];
}

/**
 * 顶栏右侧的背景音乐开关。默认不出声，也不取音乐文件；点一下开始循环播放，再点一下停。
 */
export function Bgm({ labels }: { labels: { play: string; mute: string } }) {
  const [on, flip] = useBgm();
  return (
    <button onClick={flip} aria-label={on ? labels.mute : labels.play} aria-pressed={on} title={on ? labels.mute : labels.play} className={`grid size-8 shrink-0 place-items-center transition-colors hover:text-fg ${on ? "text-fg" : "text-fg/55"}`}>
      {on ? <Volume2 className="size-4" strokeWidth={1.4} /> : <VolumeX className="size-4" strokeWidth={1.4} />}
    </button>
  );
}

/**
 * 首屏副标题下面的引导：请访客打开背景音乐。打开之后就消失（之后用顶栏的开关）；演示模式里不出现（页面根上标了 data-demo）。
 */
export function BgmInvite({ label, className = "" }: { label: string; className?: string }) {
  const [on, flip] = useBgm();
  if (on) return null;
  return (
    <button onClick={flip} className={`mono inline-flex h-11 items-center gap-3 border border-white/35 px-5 text-[12.5px] tracking-[0.18em] text-fg/85 transition-colors hover:border-white/70 hover:text-fg in-data-demo:hidden max-md:h-10 max-md:px-4 max-md:text-[11.5px] ${className}`}>
      <Volume2 className="size-4" strokeWidth={1.4} />
      {label}
    </button>
  );
}

/**
 * 背景音乐的署名，放在页脚：曲名、作者与许可各带链接（CC BY 4.0 要求的三样）。`label` 是前面的「背景音乐」几个字。
 */
export function BgmCredit({ label, className = "" }: { label: string; className?: string }) {
  const link = "border-b border-white/15 transition-colors hover:border-white/50 hover:text-fg/70";
  return (
    <span className={className}>
      {label}
      <a href="https://stellardrone.bandcamp.com/album/invent-the-universe" target="_blank" rel="noreferrer" className={link}>
        The Belt of Orion
      </a>
      {" · "}
      <a href="https://stellardrone.bandcamp.com" target="_blank" rel="noreferrer" className={link}>
        Stellardrone
      </a>
      {" · "}
      <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className={link}>
        CC BY 4.0
      </a>
    </span>
  );
}
