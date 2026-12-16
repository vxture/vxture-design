# Base UI 全量迁移与 Framework 收敛

适用版本：**DS 18.0.0-rc.0**（已安装基线；本文包含未发布 major 候选）。

日期：2026-12-06。状态：执行中，未发布。用户明确授权全量迁移、破坏性API重构、Framework职责迁移与扁平默认；不再等待各子批次确认。授权不包含自动合并、代替人工review或本地发包。

## 固定目标

- DS交互底座统一 `@base-ui/react`，实际候选版本1.9.0。shadcn Base实现作为可追溯结构参照，视觉映射现有DS token，不混入第二套字体/尺寸系统。
- 删除DS对Radix的直接依赖与直接引用，不用重导出Radix作为“Base适配”。React/DOM基础及专业库按实际必要性保留；cmdk等传递依赖单独统计，不能把“零直接Radix”冒充“整个依赖树零Radix”。
- 每个公共组件只有一个正式实现。已有asChild、data-state、选中/值事件、弹层定位、焦点及门户消费需逐项迁移；临时桥接仅存在于未完成的工作分支，不作为完成状态。
- Base无对应的日历/OTP/分栏等按专业库能力审查，不因追求统一而手写基础引擎。
- Framework拥有页面/账号资源配方、应用状态、路由与持久化策略；DS保留通用表面/行/身份/选择视觉。平台凭证、授权与客户/工作人员平面隔离不变。
- 所有公开删除/改名/不兼容props按050做major候选评审；正式版本由发布准备阶段决定。本轮不冒充已发布18或改变其他产品安装。

## 六个执行子批次

| 批次                | 状态         | 退出要求                                                                                              |
| ------------------- | ------------ | ----------------------------------------------------------------------------------------------------- |
| BM01 基线与影响清单 | 本地验收通过 | 官方源码提交、精确底座版本、24个直接Radix包、所有源引用/公开API/Framework消费清单与唯一owner          |
| BM02 基础交互       | 本地验收通过 | Button/Slot、表单、单选/分段/评分、Avatar/Progress/滚动等迁移，原生表单与受控行为测试                 |
| BM03 浮层与导航     | 本地验收通过 | Dialog/AlertDialog/Sheet、菜单、Popover/Tooltip、Tabs/Accordion/Collapsible的定位/键盘/嵌套与焦点恢复 |
| BM04 组合与API      | 本地验收通过 | 官方Base Combobox/Empty/Pagination结构、表格/过滤/确认/表单/身份/偏好等组合全部迁移，去重复实现       |
| BM05 Framework职责  | 本地验收通过 | 平台提案同步、App页面和固定面板/工具配方迁移、App/AI消费更新，DS不反向依赖Framework，无共用授权       |
| BM06 全量验收与预览 | 本机预览阻断 | 两仓构建/类型/lint/guard/test、真实打包消费者、偏好/窗口/嵌套交互浏览器检查与3060预览；未验逐项记录   |

本轮BM01–05验收通过，BM06远端工程及安全续修通过、仅本机预览恢复阻断，剩余子批次1；代码仍待人工review及正式major发布。此为本次DS全局工程子批次，不重写Framework既有AF03/AF06/PF08/PF09的发布/产品/真实环境未闭项。

## 执行纪律

当前DS大批未提交修改必须保留，不reset/clean。Framework工作分支 `codex/ds-framework-convergence` 叠加其已有AF06实现，历史审计/源码pin与授权边界不改写。串行构建/测试，单测试worker；预览始终3060，验证时停止预览以控制内存，结束后恢复。通过源码检查、测试、构建和浏览器的状态分别记账，不用构建绿灯掩盖标签或交互缺口。

## 迁移记录（本地工作树，尚未评审发布）

- Base UI 1.9.0 已替换 24 个直接 Radix 包。shadcn 对照提交仍为 e4734c7c1a09272e5fad0713cee2b35979eedad4，已补下载 Combobox 官方源码；首次 PowerShell TLS EOF 失败保留，curl HTTP/1.1 成功。
- 基础控件/浮层/导航/Toast/选择组合已迁移；render/nativeButton、checked+indeterminate、数组式多选、initialFocus/finalFocus 和 Base 事件详情取代旧约定。无 Radix 兼容桥。Badge/Breadcrumb 的纯展示 render 使用 Base mergeProps 与原生克隆，服务端不加载交互上下文。
- UI 42 文件/709 测试通过（ui-full-tests-4.txt）。DS 外壳改动前454通过，移出持久化后17文件/363通过（system-tests-4.txt）；旧策略测试存于忽略目录供审计，不把数量减少冒充覆盖增加。App 新策略测试在 Framework 中单独执行。
- DS /server 不再导出含 Base Button 的 MetricCard/MetricGrid。此为 major API 变更；两者仍由客户端主入口提供。两包 react-server 入口检查已通过，最终构建后重验。
- 五个页面模板和固定 HeaderTools 已移入 Framework，DS 删除实现和预览；仅保留通用标识/面板/行/选择零件。新 Combobox、Empty、Pagination、ShellHeaderParts 已有真实预览；100条目覆盖106文件（1项理由豁免），标签区分来源与引擎。
- DS 主题只保留受控/会话内视觉模式，不写 storage/cookie、不设置应用ready；content width/sidebar亦不持久化。删除跨子域字号cookie、固定法务路由/版权年份。Framework新增 AppPreferencesProvider/createPreferenceBootstrap/AppSidebarNav，产品注入命名空间、storage和ready回调。
- 公开破坏面还包括：Combobox组合式API，数据配方改名SearchSelect；Pagination组合式API，旧数据配方改名DataPagination；InputGroup align统一inline-start/inline-end/block-start/block-end，补齐Button/Text/Textarea槽位。主题bootstrap与markAppReady移出DS。正式发版需UI/system major，tokens按实际token差异另判；当前manifest版本仍旧版，不表示本地已发布。

### 专业依赖例外（不能称整棵依赖树零 Radix）

| 依赖                   | 保留理由                                                                  | 约束                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| cmdk                   | shadcn Command 的专业搜索/分组/过滤/命令键盘引擎，Base 无对应命令面板契约 | CommandDialog只组合DS Base Dialog，不调用cmdk.Dialog；cmdk内部传递Radix依赖明确保留，不作为第二套公开实现 |
| react-day-picker       | 日历与日期范围专业行为、国际化                                            | DatePicker仅组合该日历和DS Base Popover                                                                   |
| input-otp              | shadcn OTP 专业输入、粘贴、移动端填充行为                                 | 不并行实现Base OTP；token化槽位和光标                                                                     |
| react-resizable-panels | 专业分栏拖拽/键盘/约束                                                    | 不手写分栏引擎                                                                                            |

### 仍需完成

最终类型/lint/guard/build、Framework候选React测试与tarball消费者、Next生产/浏览器多模式验证、现行文档和导出快照同步、两个仓库reviewable提交/PR与同SHA CI。旧AF01/AF03历史来源保持，不把旧pin更新成新实现的验收证据。BM06仍执行中，只有最终验收证据闭合才标整体完成；发布与其他产品采用另算。

### 最终检查续验

DS b1f052a 的远端CI 47664683347中quality-gate与preview-build通过；Sonar阻断尚待修复后的同SHA复验。Framework 31d6d04的CI 47664835581候选集成通过（含258源测试、14 React测试与实际tarball Next构建），不借此声称旧live/产品套件已通过。

Sonar续修拆分MetricListCard头部/读数/底部和分段选中配方；移除非交互包装元素的click监听，由整卡拒绝操作区及Portal事件。新增Portal与底部操作回归，本地指标卡15测试通过；Label显式关联htmlFor/children，OTP文案消除隐式相邻空白。类型首次暴露exactOptionalPropertyTypes的内部拆分参数不匹配，已修正并重验。

资源限制：本机非分页内核池约23.6GB，可用内存一度不足0.6GB，已停止3060预览及两次未正常完成的全量UI测试；这些尝试不计通过。后续以单worker专项与同SHA远端全量CI为准，结束恢复3060，不另占端口。

### BM06 工程退出证据

最终运行代码32515543713e5fe357833ce0ec97b332d36881f9，CI 47667850834的quality-gate、preview-build与Sonar全部通过。远端全量UI43文件/711测试、DS17文件/363测试、构建/类型/lint/格式/全部guardrails/13项变异/server入口检查均通过。浏览器报告下载核验：controls18、foundations36（另2反例）、受控Shell27、组合布局54，已查看指标卡、基础控件和外壳截图。组合验收原ListPageTemplate断言随职责迁移改验DS DataTable的64px功能列；页面配方在Framework的真实tarball消费者独立验证。

Framework 6d3495d对应CI47667935487通过：258源测试、14 React测试、七个真实tarball与Next生产消费；下载后逐一核验SHA256，不用CI绿灯代替包内容校验。Vitest/coverage-v8升至4.1.12修复两中危公告，两仓锁文件由官方registry元数据校验并通过frozen检查，Framework当前audit零已知漏洞。gitleaks扫描八处历史Figma fileKey/component key命中均为设计对象标识，不是凭证；未添加全局排除。

本机Next编译受持续增长的内核非分页池阻断，已停止，不计成功。改用CI归档的production preview-runtime恢复原3060，384MB堆上限；/type、/atom、/pattern、/controls和首页HTTP200且静态资源200。未在内存不足时再启动本机Chromium；最终多窗口视觉/行为证据来自同提交CI浏览器，早期本地专项证据仍保留。预览运行代码与上述SHA一致；后续纯文档提交不会冒充新的运行构建。

BM工程验收完成不代表已发布。PR165、Framework PR20及平台归属PR771待独立人工review，不自动合并/发布；Framework仍用未发布候选pin而非更改正式DS依赖。AF03/AF06/PF08/PF09四主批次中的真实平台、产品采用、Figma同步与发布保护/审批义务继续开放。文档前述“进行中/待验”为各阶段历史，以上同提交证据为当前工程结论。

### 整仓依赖安全续修（优先于上节退出记录）

Framework audit零已知漏洞不代表DS整仓。扩大DS pnpm audit后发现旧preview/工具依赖58条公告（4critical/22high/27moderate/5low），包括Next15.5.23 Windows RCE，已立即停止3060。BM06重新开放1项安全续修，修复前不宣称整仓安全完成。Next升15.5.29，针对已知公告锁定修补版；glob/minimatch工具链存在跨major约束覆盖，必须通过完整CI/负例并在review中明确，不能只看audit零。

本机非分页池持续增长至约25GB以上，停止本机解析/编译。在无写权限、无发布权限的临时CI任务生成锁文件；原frozen质量门禁仍执行，预期初次锁不一致会失败，不绕过。下载锁后移除此临时任务，再跑正常完整门禁并恢复同端口localhost预览。

### 安全续修验收与最终本机阻断

c37507b3f9ebbb4c040831f40674845cf469b33f的CI47669523780（quality-gate、preview-build、Sonar）通过；Framework10d93dd的CI47669646306候选通过。DS整仓707依赖audit零已知漏洞，新增CI audit low门禁；Next15.5.29及专业工具补丁锁定，minimatch11.0.10修补最后一条低危。临时锁生成任务已删除，正常frozen门禁全量执行；生成阶段的锁不一致失败及Sonar对临时非锁定步骤的拒绝不计通过。工具glob/minimatch的跨major覆盖须在review中关注，构建/守卫/组件/生产浏览器均已验证。最终同SHA报告和修补预览产物已下载，controls18/foundations36/Shell27/组合54均通过。

本机实际Next仍15.5.23，不能拿新CI静态产物搭配旧服务冒称安全预览。已停止3060，待Windows内存恢复后按新锁安装（ignore-scripts/frozen）、替换为output/base-ui-migration/preview-47669523780生产产物、绑定127.0.0.1:3060复验HTTP/浏览器。非分页池约25.7GB、可用内存一度不足0.1GB，当前不启动额外服务或浏览器。pending记录为output/base-ui-migration/preview-runtime-pending.json。BM06仅此1项阻断，不能宣称整批完成或预览已更新；需用户重启Windows释放内核内存后继续。未自动重启系统、修改驱动或终止无关应用。独立人审、正式发布及原4主批次义务保持。

### LevelMarker 收敛（2026-12-08）

用户同意移除独立五级标记。删除LevelMarker实现/公开导出/独立预览；通用Badge新增shape="circle"，尺寸沿用注记sm/default/lg，内容由调用方提供，不引入等级语义。PanelItem示例使用带可读数字的Badge，避免空圆只靠颜色。历史等级token与SVG资产不在本次删除，保留以供未迁移产品；DS不再内置level到颜色映射，产品自有映射不属于Framework通用默认。此为未发布major候选的删除API，已有外部消费者需改用Badge。

本机内核内存仍紧张，使用同SHA远端完整质量/行为/浏览器验收，产物同步到现有轻量3060静态预览；不本机编译。导出生成物必须由真实构建工具生成，下载入仓后重新验最终SHA；不手改生成文件或停用快照门禁。

用户补充图片优先：PNG/JPG/SVG标记复用Avatar/Image/Fallback，根容器p-0，图片h-full/w-full/object-cover，无额外内边距，不以Badge模拟图片加载/错误态。图片源自身的透明留白属于资产内容，不承诺自动裁掉。Badge circle仅用于数字/图标标记。FileTrigger为Button+原生file输入组合，迁到composite/form、预览pattern；不是另一套Button，不引入React Aria/MUI底座。真实Button是唯一Tab站，隐藏input由同步用户激活click触发；保留重复文件重选、多选/禁用契约，新增键盘/重选/取消/禁用回归。

### 菜单规范实施（2026-12-08）

用户批准统一菜单结构、操作词典及分组。DS现有DropdownMenuItem是唯一行实现，ContextMenu直接重导出；补齐icon/reserveIconSlot、name、shortcut、external标识与危险态。ActionMenu仍提供竖三点入口和确认生命周期，新增显式group/groupLabels及原生href/target链接，不复制行实现、不执行路由或猜测动作。默认无组名、组间分隔、不显示“操作”标题；DS严格保留调用顺序，外链整行anchor、_blank附noopener noreferrer及读屏说明。菜单表面受Base可用宽高约束，超高纵向滚动。快捷键仅显示宿主已实现的绑定，不注册全局快捷键。

Framework通过/actions提供纯词典与确定性组序，通过/actions/react绑定DS条目并保留删除确认判别契约；产品提供允许出现的动作、路由、回调、鉴权和确认文案。区别copy/duplicate、pin/moveToTop，置顶不是排序上移。当前只迁DS/Framework展示站，其他产品没有迁移，不能宣称全产品已统一。新增菜单键盘/链接/分组及54组合浏览器验收；本机非分页池仍异常，完整构建与浏览器以同SHA远端CI为准，3060仅更新通过后的CI产物。

### 2026-12-08 十项展示反馈修正

菜单组名改label-small、normal、muted并与条目外缘对齐，不再按图标列缩进。donut使用plotHeight（至少media-2xl）扩大图形，图例限制overlay-sm宽、固定control-md行高与零行间gap；已知行hover/focus仅transform放大标签和值，不改变布局，未知行保持原字形/数据含义，不把未知值算成零。ShellIconButton/Group与ShellToolbox共用内部toolbox-styles，主题/语言示例放同一ShellToolbox，单按钮20px图标/32px命中、组hover和子项hover不分叉。头像在线点由随密度变化的2xs改为icon-sm一半（固定8px）并保留success状态色，不误用红色表示在线。

UserInfoSimple头像改media-sm（48px）、回退文字去掉0.7em缩放，名称title-lg、辅助body-default；UserInfoOneline/TenantInfoOneline用同一1lh点击容器和基线补偿，图标/头像满铺容器且不溢出，浏览器以行高不增长为验收。租户触发器新增contextLabel，组织名称加粗加深、工作区同字号弱化；“组织/个人”是预览数据文案，DS不硬编码租户类型。ShellPanelSlots默认五位、可选四位、超量不展开，空位占位；引导图标仍与其他行同列，内容增加少量缩进。

新增presentation-feedback27密度/字号/窗口用例、hover前后几何与未知值不缩放检查，完整回归仍须同SHA CI。首次本地定向测试停在旧Vitest4.1.11启动阶段，已停止不计通过；本机包构建另有日志feedback-build.txt，后续以新锁CI为完整结论。

### 当前状态入口（2026-12-08定稿审计）

此前BM06 Windows内存与本机预览阻断均为历史，已通过重启后的同CI静态产物3060恢复与资源复验解除。BM01–06工程退出证据与后续安全、菜单、日期/输入及系统性修正的精确提交由PR165记录绑定；RC01现行设计/API清单见088。不能把前文阶段性阻断当当前状态，也不能把恢复预览等同人审/发布/产品采用。FilterPanel已按用户定稿决定删除，原四主批次和人工发布义务不变。
