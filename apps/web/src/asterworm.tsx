import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AsterWorm } from "./pages/AsterWorm";
import "./styles.css";

// 站点的二级页面之一（asterworm/index.html）。纯静态站没有路由，一页一个入口
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AsterWorm />
  </StrictMode>,
);
