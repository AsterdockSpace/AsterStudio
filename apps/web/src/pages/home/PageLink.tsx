import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import type { PageId } from "@/lib/company";

/** 去官网的某个二级页面，`to` 不给就是回首页。纯静态站没有路由：每个页面一个入口（<id>/index.html），这里是普通链接。 */
export function PageLink({ to, className, children, label }: { to?: PageId; className?: string; children: ReactNode; label?: string }) {
  return (
    <a href={asset(to ? `/${to}/` : "/")} aria-label={label} className={className}>
      {children}
    </a>
  );
}
