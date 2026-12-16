# SC02 primitive baseline

适用版本：**DS 18.0.0-rc.0**（本地未发布候选）

Date: 2026-12-02. Local candidate; not published.

## Reference evidence

Compared source fetched directly from shadcn-ui/ui main, apps/v4/registry/new-york-v4/ui: button, input, select, toggle, checkbox, radio-group, tabs. Downloaded copies reside under output/sc02/upstream. This is the Radix new-york-v4 baseline; existing Vxture visual preference remains vega-inspired. This review does not silently replace the established primitive engine or change the DS size contract to upstream pixel sizes.

## Review matrix

| Family                    | Inherited baseline                                                              | Intentional DS mapping                                                       | Correction                                                             |
| ------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Button                    | Slot/asChild, cva variants, disabled/focus/error                                | Stable xs/sm/default/lg/xl, semantic colors and typography; md compatibility | No structural rewrite needed                                           |
| Input/Textarea            | Native input props/ref, placeholder, error, disabled; textarea intrinsic growth | Stable control targets, semantic content, mobile no-zoom minimum             | Existing behavior retained                                             |
| Select                    | Radix Root/Trigger/Content/Value/Item, popover and focus lifecycle              | T2 size, popper alignment and overlay minimum width                          | Empty marker now data-placeholder; constrained text/min-width fixed    |
| Toggle/ToggleGroup        | Radix pressed/single/multiple semantics, cva/context size                       | Semantic target dimensions and icon-only shapes                              | Added invalid recipe and explicit accent foreground for selected state |
| Checkbox                  | Radix checked/disabled/indicator                                                | 16px visual target plus stable hit extension; distinct indeterminate icon    | Existing extension retained; not a new business behavior               |
| RadioGroup                | Radix roving focus and selection                                                | Stable 16px visual circle and hit extension; CSS dot                         | Existing behavior retained                                             |
| Menus/Popover             | Radix portal, dismiss/focus restoration, keyboard, menu item roles              | Token surfaces/z-index and overlay dimensions                                | Existing behavior retained; regression suite required                  |
| Dialog/AlertDialog/Drawer | Radix accessible names, modal/focus/dismiss contracts                           | Title family and semantic sizes; danger confirmation distinction             | Prior typography candidate retained                                    |
| Tabs                      | Radix controlled value, roving tabs and panels                                  | Size context, semantic text tokens                                           | Existing behavior retained                                             |

## Execution discipline

Preview remains stopped to reduce memory load. One affected test worker at a time; no simultaneous build or browser. Source review is not visual sign-off. SC02 is not complete until targeted tests and type/class checks return; final browser matrix belongs to SC06 and must be run against the same source.

## Framework boundary

These primitives carry generic local interaction only. Account authorization, cookies, platform requests, routes and product data are not added. No vxtpl dependency or migration is introduced by this work.

Initial verification: six affected files / 67 tests passed. Type-check then exposed an existing unverified SC01 Table prop collision: HTML align does not include numeric. Table props now omit native align before declaring the controlled semantic align union; numeric is consumed by the component and not leaked to HTML. This is a compatibility correction required before SC02 can type-check.

Type-check passed after the Table native align collision correction. Component class/recipe guardrail passed: 114 components, 1505 class lists, no missing generated classes and no recipe exemptions. Seven additional controls/form/data regression files passed 176 tests. Full final-source acceptance remains tracked in SC06.

## 2026-12-06 原子组件定制必要性复核（分析，未实施迁移）

范围：预览 registry 的全部31个 `layer=atom` 条目，而非 base 目录的全部文件。出处与粒度是两个不同维度。当前标记为 shadcn/origin 的16项、shadcn/vxture 的5项、其他自建标记的10项；这是当前门户统计，不是经审计后认定的归属。

### 上游证据与限制

本次通过 GitHub 读取 shadcn-ui/ui main，并取得提交 `e4734c7c1a09272e5fad0713cee2b35979eedad4`（上游时间2026-12-06T08:30:16Z）。对照 Radix `apps/v4/registry/new-york-v4/ui`；保留既有 vega 视觉方向，不把某个上游主题的像素等同于唯一标准。缓存位于被忽略的 `output/atom-audit/`，不作为发布产物。

已取得目录清单和 Button、Input、RadioGroup、ToggleGroup、Badge、Avatar、Skeleton、Kbd、NativeSelect、Empty 源码。目录明确列出 Spinner；其单文件下载超时，因此 Spinner 仅确认官方存在、结合本地实现判断差异，不声称本次完成逐行比对。目录还有 marker/attachment，但未取得源码，不能仅凭名称认定其等价于等级标记/文件选择器。未在该目录发现 rating/segmented-control/stack/fullscreen/file-trigger/status-badge/action-button/view-mode-switch；此结论限官方这一目录，不覆盖社区 registry、所有上游分支或所有 blocks。

官方核查入口：

- https://github.com/shadcn-ui/ui/tree/e4734c7c1a09272e5fad0713cee2b35979eedad4/apps/v4/registry/new-york-v4/ui
- https://ui.shadcn.com/docs/components/native-select
- https://ui.shadcn.com/docs/components/badge
- https://ui.shadcn.com/docs/components/radio-group
- https://ui.shadcn.com/docs/components/toggle-group

### 逐项结论

| 当前原子条目          | 上游同名/等效能力                                        | 定制必要性与建议                                                                                                                                                                                          |
| --------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button                | Button，支持图标+文字、尺寸、asChild                     | 保留上游结构和DS尺寸/语义配色。当前另有 destructive-strong、五档尺寸及 confirmExempt 类型约束，已超出“只换token、未改API”；应纠正origin说明，不能以原版名义隐藏偏离。危险动作确认政策另审，不在此次移除。 |
| Input                 | Input，含type=file                                       | 保留token、ref兼容和交互配方。文件输入存在不代表已覆盖按钮式选文件交互。                                                                                                                                  |
| Textarea              | Textarea                                                 | 保留上游原语+token适配，无需新引擎。                                                                                                                                                                      |
| Label                 | Label                                                    | 保留上游原语+字体token。                                                                                                                                                                                  |
| Checkbox              | Checkbox                                                 | 保留Radix语义，混合态图标和命中区是可记录的交互适配。                                                                                                                                                     |
| Switch                | Switch                                                   | 保留上游原语+token适配。                                                                                                                                                                                  |
| Select                | Select                                                   | 保留上游部件/portal/焦点机制；尺寸扩展应单列，不另造下拉引擎。                                                                                                                                            |
| RadioGroup            | RadioGroup                                               | 保留；可为分段单选提供同一交互基础，圆形radio外观不等于唯一允许的样式。                                                                                                                                   |
| Slider                | Slider                                                   | 保留上游原语+token适配。                                                                                                                                                                                  |
| Toggle                | Toggle                                                   | 保留上游pressed语义+token适配。                                                                                                                                                                           |
| Separator             | Separator                                                | 保留上游原语+token适配。                                                                                                                                                                                  |
| Collapsible           | Collapsible                                              | 保留上游原语，原子页面分类不改变其公开部件事实。                                                                                                                                                          |
| ScrollArea            | ScrollArea                                               | 保留上游原语，不自行重写滚动逻辑。                                                                                                                                                                        |
| AspectRatio           | AspectRatio                                              | 保留，无独立定制价值。                                                                                                                                                                                    |
| Tooltip               | Tooltip                                                  | 保留Radix焦点/悬停/portal交互。                                                                                                                                                                           |
| Progress              | Progress                                                 | 保留上游原语+语义token。                                                                                                                                                                                  |
| NativeSelect          | 官方NativeSelect/Option/OptGroup                         | 完全自建的理由已过时。本地和上游都是原生select+包装层+箭头。靠拢上游结构，保留DS尺寸、htmlSize与wrapperClassName兼容；不是替换成Radix Select。                                                            |
| Badge                 | 官方Badge已支持asChild                                   | asChild不是本地新增。保留中性outline默认、尺寸和语气色适配，属于有明确目的的DS配方。上游也已提供ghost/link，是否采纳按需求，不能反向认为本地必须复制所有变体。                                            |
| Avatar                | 官方Avatar/Image/Fallback，并有尺寸/Badge/Group          | 基础三件无需宣称自建；UserAvatar/AvatarSilhouette才是本地兜底组合。保留通用图片失败回退，平台picture claim等契约说明移出原子层。无需仅为追新加入Group等未用API。                                          |
| Skeleton              | 官方Skeleton+className可达同等形状                       | 基础占位回归简单原语。多行/圆形的便利API可留兼容，但多行布局宜下沉为使用同一Skeleton的组合配方；不复制第二套动画/表面。                                                                                   |
| Spinner               | 官方目录已有Spinner                                      | 单一Phosphor图标源、DS尺寸、可选播报是合理适配；不需要另称独立加载引擎。不因使用不同图标就归为大幅定制。                                                                                                  |
| Kbd                   | 官方Kbd/KbdGroup                                         | 基本同形，code字族/语义尺寸属于token适配，非独立功能定制。保留一个实现。                                                                                                                                  |
| FileTrigger           | Input type=file可选文件；Button/Label可组合              | 对按钮式选文件、重复选择同文件、统一accept/multiple回调，薄封装有价值。不是另一套上传系统；实际上传/鉴权/校验策略归宿主。当前origin/component与全局origin定义冲突，需纠正。                               |
| Rating                | 未发现同名官方件；RadioGroup可承接互斥输入               | 有评分展示/输入与清空需求时保留。评分样式不是Slider的等效替换。读写取值/键盘最好复用既有单选基础，谨慎处理allowClear，不能用一次替换改变空值契约。                                                        |
| SegmentedControl      | RadioGroup可提供单选语义；ToggleGroup/Tabs可做到相似外形 | 保留分段单选外观、rounded/joined与items接口；优先复用Radix RadioGroup基础，减少手写roving focus。ToggleGroup允许再次取消，Tabs关联tabpanel，都不是无条件等价替代。不能只因长得像就互换语义。              |
| StatusBadge           | Badge+图标/圆点+语义色能等效呈现                         | 保留为Badge薄配方，统一tone/icon/dot很有价值；不是独立原子引擎，展示归属建议组合/语义配方。                                                                                                               |
| ActionButton          | 官方Button内放SVG和文字即可同形                          | 保留便捷包装可减少图标/间距漂移，但完全复用Button，不有第二套按钮样式。展示为Button配方，不作为独立核心原子。                                                                                             |
| ViewModeSwitch        | 已委托SegmentedControl                                   | 仅保留兼容/便捷入口，不再独立计一套视觉组件。新示例合并至SegmentedControl；暂不删除公开导出。                                                                                                             |
| Stack                 | 无同名官方件；flex/grid工具可等效                        | 可保留通用布局原语，移至布局分类。存在gap=sm映射gap-md、md映射lg的命名偏移，需明确兼容方案；不是全部自定义都值得保留的证据。                                                                              |
| ShellFullscreenToggle | Button可提供外观，但没有全屏状态/生命周期                | 归Shell行为组件/框架能力评审，非原子控件。Button继续来自DS。全屏是通用前端交互，不因无官方件就自动认定业务、或在本次直接迁移。                                                                            |
| LevelMarker           | Badge可承载基础内容，未证明官方marker语义等效            | 暂留品牌展示扩展，优先级低于通用控件；L1-L5专属刻度与立体材质必须有跨产品依据。预览说“方形”，实现rounded-full，现有说明需纠正。不要将套餐/员工等级策略塞入DS。                                            |

### 结论与实施建议

适配token、统一图标源、兼容ref是正常设计系统维护；自写交互状态机需要更强理由。shadcn是源码分发体系，不能把“原生”理解成不可修改的运行时黑盒，也不能把截图近似理解成可无损替换。当前应优先减少行为分叉及纠正出处，保留已批准的三档偏好、控件五档和双外观要求。

建议按以下次序单独实施并验收：

1. 出处/文档：修正NativeSelect、Badge asChild、Avatar基础/扩展、Button origin、FileTrigger origin与LevelMarker形状；将来源、适配类型、粒度分别表达。
2. 原语收敛：NativeSelect对照上游；SegmentedControl保留公共API和外观、复用单选引擎，覆盖键盘、RTL、disabled、表单、焦点、不可意外清空；Rating单独验证可空值规则。
3. 展示分层：ActionButton/StatusBadge/Skeleton多行列为配方，ViewModeSwitch并入SegmentedControl兼容示例；Stack进入布局、ShellFullscreenToggle进入Shell。此步骤不擅自破坏exports或迁走实现。

本次仅代码与上游证据审查，未修改组件运行时、分类或公开API，未新增依赖、未发布；没有为文档分析重跑构建。此前2026-12-06构建/100项相关测试通过仍是此前执行证据，不代表本审计已实施或所有原子完成最新上游逐行同步。
