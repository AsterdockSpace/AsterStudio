<p align="right"><a href="README.md">English</a> | 简体中文</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/web/public/brand/asterdock-light.png">
    <img src="apps/web/public/brand/asterdock-dark.png" alt="ASTERDOCK" width="340">
  </picture>
</p>

<h1 align="center">AsterStudio</h1>

<p align="center"><b>让机器在太空学会工作，让人类去往更远的深空。</b></p>

<p align="center">
  ASTERDOCK SPACE 开源计划 · 面向具身智能的空间机器人仿真、控制与训练平台<br>
  <a href="https://github.com/AsterdockSpace/AsterStudio">AsterStudio</a> 训练、评测与星地运控 ·
  <a href="https://github.com/AsterdockSpace/AsterLab">AsterLab</a> 仿真、分层控制与数据
</p>

![二代机在轨托举标识牌](apps/web/public/shots/orbit-billboard.jpg)

太空具身智能今天是一片**黑暗森林**：工业级航天仿真闭源且受管制，公开的飞控中间件对策略训练并不友好，每支团队都要花几个月重搭同一套环境——成果互不可见，也无从比较。

封闭的工具不构成壁垒，持续进化的模型和迭代速度才是。与其各自造轮子，**不如由我们先点起一把火**。

## 一个引擎，一个平台

![系统架构](docs/images/architecture-cn.svg)

**AsterLab** 把航天器导入、数据合成、训练、评测、运行收敛成五组命令行契约，人和 AI Agent 用的是同一套。**AsterStudio** 只读它带版本号的产物，把这些环节串成一个看得见的飞轮。

---

## 看得见的每一个动作

![回放：关节力矩环、对接通道与末端相机](apps/web/public/shots/view-closeup.jpg)

三维数字孪生、末端相机与逐帧读数共用一条时间轴。每个关节上一道随力矩变化的圆环，要去的锚点上方立着对接通道，进入角与偏离轴线的距离实时标出。

| | |
| :-: | :-: |
| ![换支撑的瞬间](apps/web/public/shots/view-transfer.jpg) | ![六层架构立体页](apps/web/public/shots/studio-architecture.jpg) |
| 换支撑：夹紧、承载确认、释放，三步都在画面里 | 六块层板悬在一次真实运行上方，层间流动的是那一刻的数据 |

## 在轨，与月面

![Landsat 8 星体表面，晨昏线上的对接](apps/web/public/shots/orbit-sunrise.jpg)

自由漂浮基座的多体动力学、晨昏线上的极端光比、月面六分之一重力——同一条机械臂、同一套控制，换的只是环境。仿真引擎本身的画面见 [AsterLab](https://github.com/AsterdockSpace/AsterLab)。

## 先在地面走完全程

![运控：预演通过的剧本与幽灵臂](apps/web/public/shots/mission-preview.jpg)

七轴逆解取姿态代价最小的解，无碰撞路径把活动端送到目标前 80 mm，再沿轴线直线对接。发往星上的每一份剧本先在地面预演：最小间隙、基座扰动、功耗、日光夹角四项逐一判越限，**通过才能签发**；幽灵臂把预演走过的位姿叠在实测上。

<p align="center"><img src="docs/images/sim-stage.gif" alt="对接、锁紧、换支撑" width="720"></p>

## 任何航天器都是场景

![Landsat 8 星体表面的星地运控](apps/web/public/shots/mission-landsat.jpg)

外部的 STEP / GLB 模型导入即成场景，锚点自动排布，对接通道逐个校核；导入之后，回放、运控、遥操作各页直接可用。隔着时延与测控盲区指挥时，地面所见始终标明落后星上多少。

## 数据从操作中来

| | |
| :-: | :-: |
| ![6D 鼠标遥操作与录制](apps/web/public/shots/studio-teleop.jpg) | ![带误差实验台上的锚点标定](apps/web/public/shots/studio-calibration.jpg) |
| 6D 空间鼠标、键盘或三维手柄带动活动端，一键录制示范 | 锚点偏离图纸的实验台：手动走一圈，解算出实际位置 |

浏览器直接读六轴空间鼠标，每个输入照常经过安全检查。录下的示范与规划器批量生成的片段一起校验、划分，导出成 LeRobot 数据集。

---

## 把神经网络装进安全壳

米级的转移交给确定性的几何规划，**最后 120 毫米**的接触对准交给融合视觉、深度与力觉的策略——两者受同一层安全包络约束。

![六层控制栈与 120 mm 捕获漏斗](docs/images/fig-layered-control-cn.png)

三件事不让步：神经网络没有绕过 L1 的通道；任何情况下不释放唯一的支撑端；急停是刹停并保持，不是松开。

模型怎么训、训得怎样，在训练台上一局一局地看：

| | |
| :-: | :-: |
| ![训练监控](apps/web/public/shots/studio-training.jpg) | ![逐种子闭环评测](apps/web/public/shots/studio-evaluation.jpg) |
| 训练曲线与诊断 | 一格一局的种子矩阵，失败按方式着色 |
| ![难点与失败池](apps/web/public/shots/studio-failure-pool.jpg) | ![错题回流](apps/web/public/shots/studio-mining.jpg) |
| 各模型共同失败的布置 | 失败的尝试回流成纠偏示范 |

![AsterWorm 0.0.3 无辅助闭环通过率](docs/images/fig-benchmark-cn.png)

AsterWorm 0.0.3 是内部里程碑：四款模型，三类未见布置各 200 局，关闭对接辅助。全部是仿真里的结果；垂直舱壁一类的布置有已知缺陷，成绩偏高，修复后重测。

---

## 我们为什么这样做

![目标、做法与生态](docs/images/philosophy-cn.svg)

工具开放，口径开放，失败也开放。我们要的不是一个仓库的星标，而是一个公共的基准：任何人都能导入自己的航天器，在同一套口径上检验自己的策略，把失败案例变成所有人的训练数据。

**星海辽阔，我们并非独行。** 导入你最棘手的航天器构型，提出最挑剔的工程意见——<contact@asterdock.com>

---

## 本地部署与运行

本仓库现在放的是官网（`apps/web`），纯静态，不依赖任何后端；平台各页分批开放，上面的画面取自内部版本。

**环境**：Node.js 22 或更新的版本，以及 pnpm（没有的话 `corepack enable`，或 `npm install -g pnpm`）。

**本地运行**

```bash
git clone https://github.com/AsterdockSpace/AsterStudio.git
cd AsterStudio/apps/web
pnpm install
pnpm dev          # 打开 http://localhost:5190，改动即时生效
```

页面按浏览器语言显示中文或英文，顶栏可以切换，也可以在地址后加 `?lang=zh` 或 `?lang=en` 指定。

**构建与部署**

```bash
pnpm build        # 类型检查后输出到 apps/web/dist
pnpm preview      # 在 http://localhost:5191 预览构建结果
```

`dist/` 里是一套静态文件，放到 Nginx、对象存储、GitHub Pages 等任何静态托管上即可。站点不在域名根路径时，构建时用 `BASE` 指明子路径，例如 `BASE=/AsterStudio/ pnpm build`。

**要跑仿真与控制**，请到 [AsterLab](https://github.com/AsterdockSpace/AsterLab)：安装、启动与命令行见它的 [README](https://github.com/AsterdockSpace/AsterLab/blob/main/README-cn.md)，界面用法见 [操作手册](https://github.com/AsterdockSpace/AsterLab/blob/main/docs/操作手册.md)。

---

<sub>

代码以 [Apache-2.0](LICENSE) 开源；品牌标识与图片视频不在许可之内，出处见 [SOURCES.md](apps/web/public/SOURCES.md)。© 2026 星坞空间（北京）科技有限公司

</sub>
