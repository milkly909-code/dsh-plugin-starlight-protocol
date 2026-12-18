# Starlight Protocol & Sidebar Groups

> **星轨协议 2077 × 侧栏分组** —— 两套外观子系统已合并为一个插件。
> 侧栏面板收纳、工作区折叠、「更多」拖拽重排、深空天体背景、赛博朋克 HUD 主题与开机冷启动序列，各模块可独立启闭。

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-00f0ff.svg?style=flat-square)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-DeepSeek%20Harness-fce300.svg?style=flat-square)](https://github.com/milkly909-code/dsh-plugin-starlight-protocol)

<p align="center">
  <strong>DeepSeek Harness 外观与交互增强套件</strong><br>
  深空动态天体背景 × 赛博朋克 2077 HUD 主题 × 特工冷启动鉴权序列 × 侧栏分组与精简
</p>

</div>

---

## 📸 界面预览 (Interface Previews)

### 1. 应用主界面 (Application UI)

星轨协议重构了 DeepSeek Harness 视觉系统。在窗口底层注入无缝深空流动天体星幕，界面组件采用高对比度赛博朋克夜之城配色（霓虹青 × 战术金）；侧栏折叠交还宿主原生按钮。

#### 侧边栏展开状态 (Full Workspace View)
展示完整侧边栏导航、搜索卡片、中央对话台与右下角 HUD 状态读数：

<div align="center">
  <img src="assets/app-expanded.png" alt="DeepSeek Harness 侧边栏展开状态" width="95%" />
</div>

<br>

#### 侧边栏折叠状态 (Immersive Focused View)
点击左上角宿主自带的折叠按钮一键隐藏侧栏，进入宽屏沉浸模式：

<div align="center">
  <img src="assets/app-folded.png" alt="DeepSeek Harness 侧边栏折叠状态" width="95%" />
</div>

---

### 2. 开机冷启动序列 (Startup Sequence)

应用启动时自动触发独立的特工鉴权动效，由黑幕序幕平滑过渡至特工身份确认。

| 序幕阶段 (Blackout & Reticle) | 鉴权阶段 (Identity & Authorization) |
| :---: | :---: |
| <img src="assets/startup-intro.png" alt="开机黑幕与瞄准准星" width="100%" /> | <img src="assets/startup-auth.png" alt="特工档案卡片与授权按键" width="100%" /> |
| 官方矢量鲸鱼标识准星瞄准扫描 | 机密特工档案卡、动态进度条与授权按钮 |

---

## ⚡ 核心功能 (Features)

### 🧩 0. 侧栏分组与精简 (Sidebar Groups)

与星轨协议共用同一 client bundle，独立词法作用域，互不干扰：

| 区域 | 行为 | 说明 |
|---|---|---|
| **面板区域** | 顶部固定不滚动 | 常驻保留「插件」「插件市场」「上下文洞察」与「更多」，其余项自动转入「更多」下拉菜单 |
| **「更多」菜单** | 自由拖拽排序 | Pointer Events + HTML5 DnD 双引擎，顺序持久化至 `localStorage` |
| **工作区分组** | 点击段头箭头或「工作区」整行 | 会话列表收起；搜索框与「添加工作区」仍可用，输入时自动临时展开 |
| **滚动手感** | 原生硬件加速 | 绕过宿主 `scroll-handoff` 抢占，还原 Chromium 合成线程平滑滚动 |

- 折叠状态存 `localStorage`（`dsh-sidebar-groups/v1`），刷新与重启后保持。
- 侧栏收起为 56px 图标条时，折叠规则自动降级，图标条照常可用。
- 新会话（Logo 行品牌按钮与 New Session 行）沿用宿主原生设计与行为，不做替换。


### 🌌 1. 全域深空动态天体引擎 (Deep Space Engine)
* **无缝流动星幕**：整周期正弦银河带算法，自动偏航巡航漂移与鼠标阻尼视差。
* **3D 星座网络**：动态随机生成的星座骨架网络与多阶亮度恒星光斑。
* **三档天体航速 (SPD)**：
  * `0.12x`（巡航档）
  * `0.25x`（动力档）
  * `0.96x`（折跃档）

### ⚡ 2. 赛博朋克 2077 战术 HUD 终端 (HUD Theme)
* **高对比度视觉重构**：霓虹青（`#00f0ff`）× 战术金黄（`#fce300`）× 深空玄黑底层。
* **机能切角轮廓**：组件战术切角（`clip-path`）、CRT 扫描线与边角细节。
* **音频反馈**：HUD 交互音效基于 Web Audio API 合成。
* **彩蛋模式**：内置彩蛋交互。

### 🎛️ 3. 侧栏折叠 (Sidebar Collapse)
* **回归宿主原生**：折叠由 DSH 自带的左上角按钮驱动，位置、图标与快捷键均由官方维护。
* **不再注入悬浮按钮**：v2.0.0 移除了曾覆盖原生按钮的战术悬浮按钮——两者定位本完全重叠（均 28×28 / top 6 / left 10），且它会强制隐藏原生按钮，一旦 `layout` 服务缺失就彻底无法折叠。
* **多级容错**：`SidebarToggleManager` 的定义与音效逻辑保留，若将来内核再次丢失折叠按钮，取消一行注释即可恢复。### 🚀 4. 特工冷启动鉴权序列 (Startup Screen)
* **特工档案卡**：开机加载特工身份卡片（代号、权限等级与数字流）。
* **交互式接入**：支持回车、空格或鼠标点击「授予访问权限」切入工作台。
* **可配置**：支持在设置中配置身份名称与播报选项。

---

## 📦 安装与启用 (Installation)

### 环境要求

- **DSH 版本**：`>=0.2.1-rc.3 <0.3.0-0 || ^0.3.0-rc.1`
  （`package.json` 的 `engines.dsh`，与 `dsh.engines.dsh` 保持一致）。
  `0.2.1-rc.3`、`0.2.1-rc.5` 上实机验证；`0.3.0-rc.1` 已对照内核源码核对
  （主题注册、槽位、侧栏原生标记、路由授权），并用其结构跑通全部测试。
  注意：SemVer 的预发布规则下，单写 `<0.4.0-0` 并不接纳 `0.3.0-rc.1`，
  range 里必须显式出现 `^0.3.0-rc.1`（或 `>=0.3.0-rc.1`）这样的预发布比较器。
- **平台**：Web 客户端（`dsh.client.platform = "web"`），桌面端与浏览器端均适用。
- **重启**：新增 bundle 必须重启 DSH 才能加载（运行中的进程无法采纳新的模块解析）。

> 关于 `0.2.1-rc.5`：该版本起内核的 `theme.register()` 在主题 id 已存在时会抛错。
> 插件已对此做兼容——重复注册被识别为「已存在」而非失败，随后仍会调用
> `setTheme()`，因此热重载或重复启用时主题照常生效。

### 方式一：DSH 插件管理器一键接入 (推荐)

```bash
dsh plugin --profile desktop add dsh-plugin-starlight-protocol
```

### 方式二：Cordis 配置挂载

在 DeepSeek Harness 的 `cordis.patch.yml` 中追加：

```yaml
- insert:
    - id: dsh-plugin-starlight-protocol
      name: dsh-plugin-starlight-protocol
```

保存后重启 DeepSeek Harness 生效。

### 故障排查

**如果启用后 DSH 无法打开**，用以下任一方式禁用插件：

```bash
# 方式一：命令行移除
dsh plugin --profile desktop remove dsh-plugin-starlight-protocol

# 方式二：手动注释 cordis.patch.yml 里对应的 insert 块
```

DSH 启动失败时会弹出恢复对话框，选择「禁用第三方插件」也能进入界面。

**已知边界**：插件的 `apply()` 已做全路径异常兜底，任何服务缺失或槽位冲突都只降级对应功能、不会中断启动。若仍遇到启动问题，请附上 DSH 版本与 `cordis.patch.yml` 内容开 issue。

---

## ⚙️ 模块设置 (Settings)

安装后，DeepSeek Harness「设置 (Settings)」面板将自动注册专属的 **「星轨协议」** 控制分区：

* **深空天体引擎**：启闭开关
* **赛博朋克 HUD**：启闭开关、强调色与故障色
* **开机动画序列**：启闭控制、播放频次、身份信息与播报选项

设置通过插件自带的配置接口保存，修改后即时生效。

---

## 🛡️ 数据与网络 (Data & Network)

* **本地处理**：不收集、不上传个人文件、工作区路径、代码或聊天内容。
* **网络请求**：界面字体（MiSans）通过 jsDelivr CDN 加载；无网络时回落至系统字体。
  其余样式、矢量图标与动效逻辑均随插件打包，不产生其他外部请求。
* **动效偏好**：遵循系统 `prefers-reduced-motion` 设置。

---

## 📁 项目结构 (Structure)

```
dsh-plugin-starlight-protocol/
├── assets/                  # 官方实机演示截图
│   ├── app-expanded.png     # 侧边栏展开状态实机图
│   ├── app-folded.png       # 侧边栏折叠状态实机图
│   ├── startup-intro.png    # 开机冷启动序幕图
│   └── startup-auth.png     # 特工档案与鉴权交互图
├── cordis.patch.yml         # DSH 核心服务注册编排文件
├── package.json             # 插件元数据与入口配置
├── README.md                # 插件文档
├── SKILL.md                 # 智能体规范定义
├── LICENSE                  # MIT 开源许可
├── NOTICE                   # 第三方版权声明
├── test/
│   ├── manifest.mjs         # 清单与文件解析校验
│   └── boot-safety.mjs      # apply() 异常兜底测试
├── .github/workflows/
│   └── check.yml            # CI
└── lib/
    ├── client.js            # 前端综合 Bundle (深空引擎 + HUD 主题 + 折叠按钮 + 设置面板)
    ├── index.js             # 后端配置服务与 API 路由
    ├── splash.js            # 开机冷启动动效逻辑
    └── splash.css           # 开机界面样式
```

---

## 🔧 开发与测试 (Development)

```bash
npm run check        # 语法检查
npm test             # 清单校验 + 离线引擎断言（31 + 51 + 16 项，无需浏览器）
npm run test:boot    # apply() 异常兜底（14 项断言，需 playwright）
npm run test:compat  # 内核兼容性（11 项断言，需 playwright）
```

`boot-safety` 覆盖了 7 种 ctx 形态：正常、缺 `slots`、`slots` 无 `inject`、
`inject` 抛错（槽位未声明）、`register` 抛错（重复注册）、`ctx` 为 `null`、空 `ctx`。
断言的是同一件事：**`apply()` 在任何情况下都不向外抛异常**。

这条约束不是形式主义。DSH 在 boot 期收集所有插件的装载失败，只要有一个抛错就
抛 `ClientPackageCompositionError` → `process.exit(1)` → 用户看到「DSH 打不开」。
所以插件读到的服务都不应假设存在，每个外部调用点都单独兜住。

`compat` 针对内核升级后的行为变化：`theme.register()` 在 id 已注册时抛错
（热重载必现）、`layout.toggleSidebar()` 仍是公开无参接口、`settings.section`
与 `shell.overlay` 槽位仍在。这三条都是版本升级后最容易静默失效的地方。

`0.2.1-rc.5` 与 `0.3.0-rc.1` 的主题注册行为一致（重复注册抛 `already registered`，
插件已识别并继续 `setTheme`）。`0.3.0-rc.1` 另有两点需要留意：

- 宿主原生侧栏折叠入口是 `[data-sidebar-toggle]` / `[data-sidebar-opener]`；
  v2.0.0 起插件不再注入会覆盖它的战术悬浮按钮。
- `webServer.register(route)` 默认要求认证（`auth` 缺省为 `required`），
  插件路由由宿主的 `webserver/authorize` 把关；旧 `connection.requestRejection`
  在 0.3.0 已不存在，`rejected()` 已有能力探测，缺失时返回 `false` 不报错。

---

## 🙏 致谢与上游开源项目 (Acknowledgements & Upstream)

星轨协议 2077（Starlight Protocol）在以下开源项目基础上做了定制与整合：

- **[dsh-theme-cyberpunk2077](https://github.com/Tommy00748/dsh-theme-cyberpunk2077)** (by [@Tommy00748](https://github.com/Tommy00748)) — 赛博朋克 2077 夜之城 HUD 终端视觉体系与配色基底。
- **[dsh-startup-screen](https://github.com/6shenhonghong9/dsh-startup-screen)** (by [@6shenhonghong9](https://github.com/6shenhonghong9)) — 特工冷启动序列与鉴权动效框架。

深空天体引擎来自本项目作者早期的独立项目 `dsh-space-background`，已并入本仓库，不再单独维护。

本项目在遵循 MIT 开源许可证的前提下，对上述模块进行了重构、视觉统一与配置整合，并补充了统一设置分区与侧栏分组（面板收纳、工作区折叠、更多菜单拖拽重排）。

---

## 📜 开源协议 (License)

本项目基于 [MIT License](LICENSE) 开源发布。第三方版权声明参见 [NOTICE](NOTICE) 文件。
