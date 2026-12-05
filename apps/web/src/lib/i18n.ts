import { useLayoutEffect, useSyncExternalStore } from "react";

/**
 * 官网的中英两版。进页面时的语言：地址里的 `?lang=zh|en` 优先，其次是上次在顶栏切换时记下的选择，再次按浏览器的语言——
 * zh 开头的用中文，其余用英文。只有在顶栏切换时才记下选择；地址里带的语言不记，免得别人分享来的链接改了自己下次的默认。
 * 文案写成 `{ zh, en }` 成对的数据（见 lib/company.ts、lib/opensource.ts、lib/layers.ts、lib/benchmark.ts），组件用 useCopy 取当前语言的那一份。
 * 两种语言排版上的差别（英文的字号、断行）写在样式里：`<html lang>` 跟着语言走，英文时生效的类名前面加 `en:`（见 styles.css）。
 */
export type Locale = "zh" | "en";
export const LOCALES: readonly Locale[] = ["zh", "en"];

/** 一段两种语言的文字（也可以是别的随语言变的值，比如一行字的拼法） */
export type Text<T = string> = Record<Locale, T>;

/** 顶栏切换按钮上的写法、读屏时念的名字，与 `<html lang>` 的值 */
export const LANGUAGES: Record<Locale, { mark: string; name: string; tag: string }> = {
  zh: { mark: "中", name: "中文", tag: "zh-CN" },
  en: { mark: "EN", name: "English", tag: "en" },
};

const KEY = "asterdock.locale";

const parse = (value: string | null | undefined): Locale | null => {
  const code = value?.trim().toLowerCase() ?? "";
  return code.startsWith("zh") ? "zh" : code.startsWith("en") ? "en" : null;
};

function initial(): Locale {
  if (typeof window === "undefined") return "zh";
  const asked = parse(new URLSearchParams(window.location.search).get("lang"));
  if (asked) return asked;
  let stored: Locale | null = null;
  try {
    stored = parse(window.localStorage.getItem(KEY));
  } catch {
    // 隐私模式等读不了本地存储时，按浏览器的语言
  }
  return stored ?? (parse(window.navigator.language) === "zh" ? "zh" : "en");
}

let current: Locale = initial();
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** 切换语言并记下这次选择。地址里带着 `lang` 的一并改掉，刷新后还是这一种。 */
export function setLocale(next: Locale) {
  if (next === current) return;
  current = next;
  try {
    window.localStorage.setItem(KEY, next);
  } catch {
    // 记不下来也照常切换
  }
  const url = new URL(window.location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);
  }
  listeners.forEach((listener) => listener());
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, () => current, () => current);
}

/** 把成对的文案换成其中一种语言之后的类型：`{ zh, en }` 换成里面的值，数组与对象逐项换，函数和别的值原样留着。 */
export type Localized<T> = T extends Text<infer V> ? Localized<V> : T extends (...args: never[]) => unknown ? T : T extends object ? { [K in keyof T]: Localized<T[K]> } : T;

const isText = (value: object): value is Text<unknown> => {
  const keys = Object.keys(value);
  return keys.length === 2 && "zh" in value && "en" in value;
};

/** 取出文案里某一种语言的那一份（只处理普通的对象与数组）。 */
export function localize<T>(data: T, locale: Locale): Localized<T> {
  if (Array.isArray(data)) return data.map((item) => localize(item, locale)) as Localized<T>;
  if (data && typeof data === "object") {
    if (isText(data)) return localize(data[locale], locale) as Localized<T>;
    return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, localize(value, locale)])) as Localized<T>;
  }
  return data as Localized<T>;
}

const cache = new WeakMap<object, Partial<Record<Locale, unknown>>>();

/** 当前语言下的一份文案。同一份数据每种语言只换一次，之后直接取，拿到的对象在语言不变时是同一个。 */
export function useCopy<T extends object>(data: T): Localized<T> {
  const locale = useLocale();
  let entry = cache.get(data);
  if (!entry) cache.set(data, (entry = {}));
  return (entry[locale] ??= localize(data, locale)) as Localized<T>;
}

/**
 * 让 `<html lang>` 与标签页标题跟着语言走：读屏按 lang 念，英文的排版（`en:` 开头的类名）也按它生效，所以在绘制之前就改好。
 * index.html 里写死的标题与描述是中文，给搜索引擎与链接预览看；进了页面再按语言换。
 */
export function useDocumentLocale(title: Text) {
  const locale = useLocale();
  useLayoutEffect(() => {
    document.documentElement.lang = LANGUAGES[locale].tag;
    document.title = title[locale];
  }, [locale, title]);
}
