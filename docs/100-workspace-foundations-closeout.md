# 100 · 工作台基础配方与回归收口

适用版本：**DS 18.0.0-rc.0**（manifest基线；本工作树增补尚未发布）。

2026-12-15，FW62 / R06。FW复用DS布局，不在业务页复制标题、卡面和控件排布。

- `PanelCard` 增加语义 `level`（默认3）与 `appearance`（默认brand）。标题始终使用title/default及md图标，不因h2/h3变化而放大；正文子项统一gap-md。
- `ContentWidthProvider` 默认保持纯受控/内存模式；新增显式 `bootstrap` 仅供宿主在首次绘制前提供 `--vx-content-width-boot`。`CONTENT_WIDTH_LIMITS` 抽为纯常量并从 `/server` 安全导出，共享1200/1440/1920净宽，避免宿主抄数值。
- `ShellSidebarFrame` 小屏禁用宽度过渡，避免媒体切换时正文被暂时挤窄；桌面保留过渡。
- `ShellProductTitle` 两个产品名称均使用品牌heading/default；没有自行叠加字重。
- `ShellPanelRow` 禁用的静态行明确报aria-disabled。
- 图标注册表保留统一名称和SSR实现，按198个实际图标子路径导入，避免整个Phosphor SSR入口的开发编译开销。RSC入口再次检查通过。
- 品牌和首页配方移除硬编码尺寸回退，使用既有border/spacing及workspace语义token；动效时长和缓动使用token。
- 默认头像从源SVG引用语义白色回退，重新生成React数据，未直接修生成物。
- 守卫对@container/@media的条件允许必要字面量断点，仍检查条件后同一行的CSS声明，不增加尺度预算、不跳过整个文件。

原样式守卫5错误已修复，`lint:design`通过；token生成一致性及44个工具类样例通过；两包react-server入口error0/skipped0；13条守卫变异自测全部检出，逐文件确认还原。

回归首次system40/UI3失败保留。多数是先前用户已确认的API/外观变化未同步到测试：Launcher由radio改导航、搜索由inline改modal、双箭头只提示不可点、品牌标题、语义读数、头像SVG源、工具按钮状态等。核对现行契约后更新为行为与语义断言，不把组件改回旧设计。搜索包含打开/聚焦/结果/输入/Escape/快捷键及禁用项测试，不只镜像class。

最终完整结果：design-system 18文件355测试，design-ui 50文件737测试通过；PanelCard与布局追加43测试通过。历史未提交改动与所有失败日志保留，不据此宣称已发布。FW62同名JSON绑定FW775b0d7/DS6e234b0基线上的实际文件hash、候选七tarball、工程和浏览器证据。

注意：`test:guardrails` 会临时修改真实源码后还原，必须与源码预览/浏览器矩阵串行。不能在热更新期间采集“最终无错误”证据。
