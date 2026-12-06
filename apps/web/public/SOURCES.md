# 素材出处

本目录下的图片与视频分四类。**代码的开源许可不覆盖这些素材**：品牌标识与自有素材的权利归星坞空间所有；NASA 素材按其媒体使用准则使用；其余标注「待核实」的图片尚未确认原始出处与授权。

> **公开仓库之前**：下表「待核实」的每一张图，都需要确认授权与署名，或者替换成来源明确的素材（如 NASA 图库 images.nasa.gov 的公有领域影像）。

## 一、品牌标识（`brand/`）

| 文件 | 说明 |
| --- | --- |
| `asterdock-light.png`、`asterdock-dark.png` | 星坞空间 ASTERDOCK 单行文字标识，分别用于深色底和浅色底。星坞空间的商标，保留全部权利。 |
| `favicon.png` | 取文字标识最左边的字母 A（连同星芒），垫黑底裁成方形。 |

## 二、自有素材

| 文件 | 说明 |
| --- | --- |
| `media/anchor-one.jpg` | 锚点一号在轨工作构型的渲染图（AsterLab 渲染）。 |
| `media/sim-tess.mp4`、`media/sim-landsat.mp4`、`media/sim-stage.mp4` 及同名 `.jpg` 静帧 | AsterLab 仿真运行的录像，2026-12-05 录制：二代机在 TESS 星体表面、Landsat 8 星体表面、平板式小卫星顶面行走与对接。TESS 与 Landsat 8 是 NASA 公开发布的航天器三维模型，平板式小卫星是演示用的占位航天器；各星体上的锚点为示意布设，不代表真实接口。`src/lib/stage.json` 是 `sim-stage.mp4` 同一次运行里同时记下的读数。 |
| `shots/studio-*.jpg`、`shots/view-*.jpg`、`shots/mission-*.jpg` | AsterStudio（内部名 AsterWorm Studio）各页的界面截图，2026-12-05 截取；训练机的主机名已换成中性写法。数据全部来自仿真。 |
| `shots/lab-*.jpg`、`shots/orbit-*.jpg`、`shots/scene-*.jpg` | AsterLab（内部名 WormLab）的仿真画面与桌面操作台截图。画面里的 Landsat 8、玉兔号是公开发布的航天器模型，锚点为示意布设，不代表真实接口。 |
| `sky/face-0.jpg` 至 `face-5.jpg` | 在轨环境的天空盒六个面：由下述 NASA Blue Marble、Black Marble 与云层影像经球面采样、日夜着色、大气散射与色调映射烘焙而成。处理后的画面不代表 NASA 的实测辐射值。 |

## 三、NASA 素材

按 NASA 媒体使用准则（<https://www.nasa.gov/nasa-brand-center/images-and-media/>）使用；使用不代表 NASA 对星坞空间或本项目的背书。

| 文件 | 来源与署名 |
| --- | --- |
| `media/earth-day.jpg` | NASA Earth Observatory，Blue Marble Next Generation（2004 年 12 月，含地形与海底地形着色），缩至 4096×2048。 |
| `media/earth-night.jpg` | NASA Earth Observatory / Joshua Stevens，Black Marble 2016，使用 Suomi NPP VIIRS 数据（Miguel Román，NASA GSFC），缩至 4096×2048。 |
| `media/star-map.jpg` | NASA/Goddard Space Flight Center Scientific Visualization Studio，Deep Star Maps（SVS 3895），缩至 4096×2048。 |
| `media/craft-service.jpg` | NASA/JSC，iss073e0695491，The Canadarm2 robotic arm with Dextre above the Indian Ocean，2025-09-01。 |
| `media/craft-assembly.jpg` | NASA/JSC，s119e006589，SSRMS S6 Truss Relocation OPS（STS-119），2009-03-18。 |
| `media/craft-transit.jpg` | NASA/JSC，art001e001822，Flight Day 13: Earth, Array, and Moon（Artemis I），2022-11-28。 |

三张 `craft-*` 取自 NASA 图库（images.nasa.gov）的 `~large` 一档，裁掉底边写着编号的白带，缩到 1600 px 宽。

## 四、待核实

以下图片取自公司早期的对外材料，材料里没有记录原始出处，其中可能有第三方图片或生成图像。

| 文件 | 画面 | 用在哪一段 |
| --- | --- | --- |
| `media/dream-1957.jpg`、`dream-1961.jpg`、`dream-1965.jpg`、`dream-1969.jpg`、`dream-2035.jpg` | 斯普特尼克一号、加加林、火星、静海、空间站 | 序章的时间线 |
| `media/challenge-eva.jpg` | 航天员出舱 | 无人之境 |
| `media/domain-orbit.jpg`、`domain-planetary.jpg`、`domain-lunar.jpg` | 空间站灵巧机械臂、火星车、月面基地概念图（材料注明后者为 NASA 概念图） | 作业疆域 |
| `media/reserve-1.png` 至 `reserve-6.jpg` | 技术储备的六张配图（第一张为自有） | 更远处的准备 |
| `media/bg-moon-rim.jpg`、`bg-earth-limb.jpg`、`bg-earth-dusk.jpg`、`bg-moon-surface.jpg`、`bg-earth-red.jpg` | 地球、月面与星空背景 | 序章、无人之境、作业能力、模型、月球南极、开源计划、结语与页脚的底图 |

## 背景音乐

| 文件 | 内容 | 出处与许可 |
| --- | --- | --- |
| `media/bgm.mp3` | 《The Belt of Orion》，Stellardrone，专辑 *Invent the Universe* | 作者在 Bandcamp 上以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 发布（https://stellardrone.bandcamp.com/album/invent-the-universe ，2026-12-06 查）；未作改动，页脚有署名 |

`shots/lab-*.jpg` 取自 AsterLab 仓库的 `docs/images/readme/`，用在 AsterLab 的产品介绍页。
