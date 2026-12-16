# 预览与侧栏间距收口

适用版本：**DS 18.0.0-rc.0**（manifest基线；本工作树增补尚未发布）。

2026-12-16，FW74。

## 侧栏工具类

侧栏已有 `--shell-sidebar-inner-inset` 密度语义值，但调用方使用的 `px-sidebar-inner`、`py-sidebar-inner` 未注册，导致编译成功而实际无样式。现于 `sidebar.css` 增补两个逻辑方向工具类，分别消费同一语义值。不在产品页面硬编码间距，也不修改密度刻度。

组件类名全量检查在缺失类修复后继续暴露 MetricCard、WorkCard 手写焦点环的问题；现两者使用共享 `interactive` 配方，保留真实链接和原有内容。

## 预览覆盖

新增可查看条目 HeroBanner、WorkCard、StageProgress、HotFire、ShellPanelFrame。ShellBrandIdentity 原已在 ShellChrome 样例真实展示，补充覆盖声明。组件覆盖检查不使用豁免或虚假登记。

- HeroBanner：展示 feature/compact、外部文案、插画、真实锚点导航。
- WorkCard：展示执行中进度、只读已完成对象和真实链接。
- StageProgress：Reset/Advance 控制待执行、运行、完成状态。
- HotFire：共享多倍图素材与无障碍名称。
- ShellPanelFrame：实际打开/关闭、宽窄切换、固定工具栏、单行上下文、草稿保留。
- ShellBrandIdentity：沿用 ShellChrome 的现有真实品牌展示。

全部样例使用 DS 现有结构组件。统计数是预览样本，不代表产品进展。

本批只解决已识别的侧栏工具类、焦点配方和预览覆盖缺口；不能推导正式发布、CJS第三方依赖兼容或实际产品采用已完成。验证与截图记录在 Framework 的 FW74 报告。
