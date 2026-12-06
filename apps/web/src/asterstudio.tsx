import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AsterStudio } from "./pages/AsterWorm";
import "./styles.css";

// 站点的二级页面之一（asterstudio/index.html）。纯静态站没有路由，一页一个入口
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AsterStudio />
  </StrictMode>,
);
