import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AsterLab } from "./pages/AsterWorm";
import "./styles.css";

// 站点的二级页面之一（asterlab/index.html）。纯静态站没有路由，一页一个入口
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AsterLab />
  </StrictMode>,
);
