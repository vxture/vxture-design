# 02 视觉规格

适用版本：**DS 18.1.0** ｜ 更新：2026-11-10

组件视觉规格取 shadcn vega，原语基座为 Base UI 1.9.0；style 与基座正交，换基座不改变视觉。

## 1. 圆角：单基数派生

`--radius: 0.625rem`，各档按倍率跟随，换基调只改这一个数：

| 档   | sm   | md   | lg   | xl   | 2xl  | 3xl  | 4xl  |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 倍率 | ×0.6 | ×0.8 | ×1.0 | ×1.4 | ×1.8 | ×2.2 | ×2.6 |
| 值   | 6    | 8    | 10   | 14   | 18   | 22   | 26   |

**选档表**（组件用哪一档不是自由选择）：

| 组件                           | 档            |
| ------------------------------ | ------------- |
| Button / Input / Select 触发器 | `md`          |
| Card（veil 叠层）              | `md`          |
| Dialog / Drawer                | `xl`          |
| Badge / StatusBadge            | `4xl`（胶囊） |
| DropdownMenu 面板 / 条目       | `md` / `sm`   |
| Tabs 容器 / 标签               | `lg` / `md`   |

小控件圆角封顶 `min(var(--radius-md), 8px)`：基数调大时 20/28px 控件会先变胶囊——这是"一个基数换基调"能安全成立的前提。

## 2. 填充与描边取色

判据：填充用**实色 muted 阶**（底色确定，明暗各有真实值）；描边与光环用 **alpha**（要透出下面的内容）。

## 3. 透明模式

判据：层级差异用透明度不用亮度。

| 规则       | 判据                                                                                                |
| ---------- | --------------------------------------------------------------------------------------------------- |
| 表面       | 页面唯一实色底；容器走 veil 叠层 `bg-card/{58,68,72}`                                               |
| 浮层例外   | popover / dialog 保持近实色——浮在任意内容之上，必须可读                                             |
| 描边       | 发丝线 `border-primary/10 dark:/20`；**实线开区块，虚线分行 / 分字段**                              |
| 语义色     | 只走顶缘 2px 描边，永不填卡片底                                                                     |
| 阴影       | 卡片无阴影，层次由描边 + 透明度表达；阴影只属于浮层                                                 |
| 表格       | 无容器卡：顶边实线、表头实线、行间虚线、首末列内边距归零与上下文对齐                                |
| 图标与文字 | 图标承载语义色，文字保持中性                                                                        |
| hover      | 淡 brand 底 + 前景转 brand，不动 border / 阴影 / 位置（`accent` / `surface-active` 即 brand alpha） |

## 4. 密度轴边界

密度轴只调两样：**留白与行高**。单行控件高度是独立、稳定的尺寸轴，不随密度切换。

**控件五档**：`xs/sm/default/lg/xl = 24/28/32/40/48px`。默认default（md为兼容入口）用于常规工具栏与表单；需要更大操作目标的表单显式使用lg；首页与门禁重点操作按场景使用xl。同排Button、Input、NativeSelect、SelectTrigger、Combobox、InputGroup、SegmentedControl、TabsList必须显式选择相同size。`action`保留为Button xl的兼容入口，不再是一套独立尺度。`control-2xl/3xl=56/64px`只用于特殊上下文。

| 控件档  | 高度 | 默认文字角色 | 图标 | 场景                 |
| ------- | ---- | ------------ | ---- | -------------------- |
| xs      | 24   | label-small  | 12   | 行内辅助操作         |
| sm      | 28   | label-small  | 12   | 紧凑工具栏           |
| default | 32   | label        | 16   | 后台工具栏、筛选     |
| lg      | 40   | label        | 16   | 常规表单、页面操作   |
| xl      | 48   | body-large   | 20   | Hero、门禁、主要提交 |

输入值使用body/body-small正文角色，字重normal。文字大小由Small/Default/Large偏好决定，不通过密度缩小；字号偏好与所有控件档位组合验证，不允许裁切。TextArea按rows和最小内容高度增长，不强制单行高度。触屏页面优先使用48px可点击目标；小图形Checkbox/Radio/Switch的命中区与可见尺寸独立，使用Field标签扩大命中区域。

**Badge/StatusBadge是只读注记**，公开常规size为sm/default/lg=16/20/24px；内部badge刻度保持不变，旧xs16/md24/xl32兼容入口保留，不随交互控件放大。单行注记使用leading-none，避免中文正文行高撑出16px小档；标题角标可用16px，其文字不替代正文。可交互标签使用Toggle，移除动作使用带可访问名称的IconButton；不得将16px只读徽标充当独立点击目标。

留白与行高的密度档不能与相邻档取值相同；控件高度不属于密度反馈。

## 5. 排版

**六族**：`display` / `heading` / `body` / `label` / `code` / `overline`。`display` 只用于营销与首屏；`heading` 是产品界面唯一的标题族，角色编号直接对应 h1 / h2 / h3。删除 `title` 族后，使用者不再需要在两套近义标题角色之间猜选。

**角色按真实用途设置，不追求族间对称**：display 4 档、heading 3 档、body 3 档、label 3 档、code / overline 各 1 档，共 15 个角色。每个角色都有 Small / Default / Large 三个字号模式：

| 族       | 角色                                    | Small / Default / Large（px）             |
| -------- | --------------------------------------- | ----------------------------------------- |
| display  | `display-xs` / `sm` / `md` / `lg`       | 24/30/36 · 36/48/60 · 48/60/72 · 60/72/96 |
| heading  | `heading-1` / `2` / `3`                 | 16/18/18 · 14/16/18 · 14/14/16            |
| body     | `body-large` / `body` / `body-small`    | 14/16/16 · 12/14/16 · 12/12/14            |
| label    | `label` / `label-small` / `label-micro` | 12/14/16 · 12/12/14 · 10/10/12            |
| code     | `code`                                  | 10/12/14                                  |
| overline | `overline`                              | 9/10/12                                   |

`3xs=9px` 只进入眉标等不承担独立语义的短信息；`2xs=10px` 进入 `label-micro`，仅供 16px 高的极小控件。正文与结构标题不低于 12px。数值、OTP、品牌名等特殊强调直接使用原子字号，不为它们增加正文或标签角色。

## 6. 图标与媒体尺寸

Icon省略size使用default16px，显式md仍20px，不重命名内部图标令牌。

**图标六档**：12 / 16 / 20 / 24 / 32 / 48（`xs`…`2xl`）。48 以上不是图标是图形，用媒体档。`Icon` 组件的 `size` 与本刻度逐档同值。

**DS 组件内的图标按所配文字选档**，不凭观感（判据：图标与相邻文字同属一个视觉单元，尺寸由文字定；本表只约束 DS 内部）：

| 组件内文字                            | 字号 | 图标     |
| ------------------------------------- | ---- | -------- |
| `label-small` / `body-small` / `code` | 12   | `xs` 12  |
| `label` / `body`                      | 14   | `sm` 16  |
| `heading-3`                           | 14   | `lg` 24  |
| `heading-2`                           | 16   | `xl` 32  |
| `heading-1`                           | 18   | `2xl` 48 |

**媒体七档**：32 / 48 / 64 / 80 / 96 / 128 / 192（`xs`…`3xl`），头像、缩略图、空状态主图取此族。判据：图标是**字形**，媒体是**内容框**；40px 以下的方框是图标容器，不占媒体档。

## 7. 结构件命名与标题阶梯

`view` 取自"有导航的页面"这类布局，名字是来源不是前提；不叫 `page`（Next 路由文件名，外壳顶栏已占 header）。后缀分性质：`*Header` 是区域（标题 + 描述 + 动作），`*Heading` 是纯标题。

| 组件              | 是什么                                            |
| ----------------- | ------------------------------------------------- |
| `ViewHeader`      | 页头，可选图标(32) / 描述 / 动作                  |
| `SectionHeader`   | 板块标题阶梯，可选图标 / 描述 / 动作              |
| `ViewLayout`      | 纵向骨架，板块间 `gap-xl`                         |
| `Section`         | 板块容器，内部 `gap-md`，头部复用 `SectionHeader` |
| `SplitViewLayout` | 左导航 + 右内容，窄屏塌单列                       |
| `SectionNav`      | 板块间导航                                        |

`ViewHeader` 与 `SectionHeader` 的分工是结构繁简，不是层级高低。

**整页标题阶梯**：语义 h1/h2/h3/h4 对应 Heading xl/lg/default/sm；ViewHeader 承担 h1，SectionHeader 承担 h2–h4。默认偏好如下：

| level          | 1 · ViewHeader | 2 · SectionHeader | 3 · SectionHeader | 4 · SectionHeader |
| -------------- | -------------- | ----------------- | ----------------- | ----------------- |
| 元素           | h1             | h2                | h3                | h4                |
| 排版           | heading-xl     | heading-lg        | heading-default   | heading-sm        |
| 字号 / 行高    | 24 / 32        | 20 / 28           | 18 / 26           | 16 / 24           |
| 图标           | 32（icon-xl）  | 24（icon-lg）     | 20（icon-md）     | 20（icon-md）     |
| 图标与标题间距 | md             | md                | sm                | sm                |

局部小标题使用 `SectionHeader family="title" size="sm|default|lg"`，默认 `size="default"`。字号与 Body 同档，保留 `level` 表达真实 HTML 语义层级，视觉档不强迫改变文档大纲。普通 SectionHeader 不传 size 时按 level 推导结构层级；只需常规标题时使用 heading-default。

判据：

- **字族统一，角色分工**：Heading（结构标题）、Title（局部小标题与重点）、Body（正文）统一使用 `font-sans`，不因标题角色切换字体。Header 是布局区域，不是独立字族；其中普通标题遵循相同规则。品牌标识才可使用 `font-brand`，代码使用 `font-mono`。
- **Title 与 Body 同档同字号、同行高**：仅字重与语义不同，Title 为 semibold（600），Body 为 normal（400）。默认偏好下 sm/default/lg 分别为 12/14/16px，行高为 20/22/24px。
- **Heading 四档**：sm/default/lg/xl 默认偏好为 16/18/20/24px，行高为 24/26/28/32px，统一 semibold（600）。Display 服务营销与大号展示，不替代普通产品标题。
- **字体栈**：`Inter, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', ui-sans-serif, system-ui, sans-serif`（随后接 emoji fallback）。中英文采用同一字体栈，按字符覆盖回退；不得给普通 Title 或 Heading 单独指定品牌字体。
- **level 与 h 一一对齐，一页一个 h1**：h1 只归 `ViewHeader`；`SectionHeader` 没有 level 1。
- **每一级都带虚线下边框，可关**（`divider={false}`）：页头与各级板块同一条线（`hairline.field`），与标题的距离随档收。
- **标题与操作对齐**（`ViewHeader`、`SectionHeader` 四级结构标题与局部 Title）：图标、标题和操作区在首行共用垂直中线，描述从标题左边缘另起一行。标题容器窄于 24rem 时，操作区移到内容下方并靠右。省略图标后标题贴左，省略描述后直接收起该行。有分割线的标题统一使用 xs 上方留白。
- **卡片标题**：PanelCard 和 MetricListCard 使用 Title default。标题与图标共用首行中线，描述用 Body small 在标题列下另起一行。
- **留白**：标题组件负责图标、文字与操作之间的间距，以及标题到自身分割线的留白。`Section` 统一用 `gap-md` 管理标题与内容间距，`ViewLayout` 用 `gap-xl` 管理各板块之间的间距。

DS 只定每档长什么样；放几个、放在哪属于信息结构，不在本规范内。

### 导航分组与条目

`ShellSidebarNav` 条目使用 `min-h-sidebar-menu`（40px）、条目间距 `gap-xs`（8px）；分组标题使用 `h-sidebar-group`（32px）与 `text-label-small`（12px），独立于内容区按钮尺寸。

分组名称为辅助层级，常态继承触发器的 `text-muted-foreground`，不覆盖为正文色。保留触发器 hover、焦点和展开状态的交互配方，品牌复合标题中的品牌段仍使用 `text-primary-text`。明暗主题由语义令牌自动适配，无需消费方自定义灰色或透明度。

## 下一版基础组件偏好边界

本节为F00-F04开发规格，尚未正式发布，迁移见仓内080计划。三档/五档以组件或文字族实际支持列表为准，偏好向相邻规格移动，只在真实边界保底。不把三档限制全局套到其他族。密度依自身空间映射，文字偏好不自动改变组件size和普通控件目标高度。

Textarea公开sm/default/lg的最小高度64/80/96px，md兼容default；内容和rows可以继续增高。Field/Label/Description/Error保留原组合与aria关联要求。小图形目标使用固定外扩4px，并搭配可点击Label；不再使用会随密度放大的外扩间距。横排Field最小32px，不能用小图形代替触屏主要操作目标。

### SegmentedControl 单选切换

图标、文字、图标加文字共用同一配方：默认外高 32px，内部固定 2px 留白、分段间 1px；无外描边，以轻中性背景标识整组。外层 `rounded-lg`、分段 `rounded-md`，默认 10/8px 同心圆角。密度不改变该几何关系。

选中项统一使用 `bg-primary` / `text-primary-foreground`，图标使用 bold；未选项使用辅助色，保留 hover、键盘焦点和禁用态。默认图标 20px，sm 为 16px、xs 为 12px。纯图标分段宽高相等，不套文字按钮的横向内边距；含文字分段随内容宽度变化。`fill` 仅拉伸含文字分段，纯图标分段保持正方形。列表视图采用 `list-bullets`，菜单触发仍可使用 `list`。

### 紧凑用户身份组合

`UserInfoOneline` 用于正文、负责人和列表行：继承所在行的字体与行高，组件与头像均为 `1lh`，头像不得撑高文字行。名称截断，默认无背景、外框或额外内边距。`default` 为常规入口，`md` / `sm` 保留兼容；均遵守所在行的排版。

`UserIdentity` / `TenantIdentity` 独立摘要使用48px满铺头像/Logo、名称Title default（默认偏好16px）、辅助说明Body small（默认偏好12px）。共用IdentityCopy，ShellPanel身份头部同步消费。嵌入行模式继承周围正文规格。

两者属于 DS 展示组件，只接收数据，不请求账号、租户或权限接口。Framework 提供数据适配、权限判断与导航；产品决定实际内容。

`appearance` 提供两种外观，共用尺寸、图标、单选语义与键盘逻辑：

- `rounded`（默认）：独立圆角分段，固定 2px 内边距，选中项为品牌实色底、反白内容。
- `joined`：分段之间无间距，接缝直角，仅首尾保留外圆角；外高不变，纯图标分段为完整控件高度的正方形。选中项使用 `primary-muted-active` 与 `primary-muted-foreground`，弱于实色但强于旧 muted 底色。外框仅保留淡内描边。

`ViewModeSwitch` 是 SegmentedControl 的兼容便捷接口，默认 `joined`，也可选 `rounded`。只封装列表/卡片图标、文案和禁用原因，不再维护独立样式、键盘或单选实现。新产品的任意单选切换优先直接使用 SegmentedControl。禁用原因由 `title` 与 `aria-description` 同时提供。

### 表格和紧凑数据组合

TableTitleCell 主副两行不使用控件高度撑行，文字间 gap 为 0，以正文行高提供自然留白。主行 `title-default` 等效 14px/22，辅助行 12px/20；不因表格而人为增加 28px 主行高度。

DataTable 同时提供选择和序号时合并为一列，固定下限 64px；只有序号时保留独立序号列。单图标操作列 64px，ActionMenu 默认 32px 正方形；外放动作使用 `rowActionsMode="buttons"`，列宽 128px。两种操作列均右对齐并使用相同 `px-md`，同密度下右侧留白一致。实际宽度可因不可截断内容增加，窄视口横向滚动。

分页统一使用 `Pagination`。URL 分页在其中组合原生链接，表格分页传 `page`、`pageCount`、`onPageChange`，可带记录数和每页条数。`DataPagination` 保留为旧调用的兼容入口。页码和方向控件共用 Button 的 32px 默认高度。当前页用主色实心，其他页码用 ghost，方向控件用 outline，默认只显示图标。

MetricCard 的左侧功能图标垂直居中，不悬挂标题顶部；装饰底纹绝对定位，不参与内容测量。读数、趋势分行，避免卡片变窄时随机折行；MetricGrid 按响应式断点逐步增加列数。大数字使用语义 typography token，不能退回固定原子字号。

InputOTP `fill` 默认 false；设为 true 时在可用空间内适配正方形槽位，宽高不超过控件档位；空间不足时等比例缩小。验证页面的身份检查、验证码发送/重发、倒计时与网络请求归 Framework/产品；DS 只提供 Card、InputOTP、Button 的展示组合。

### 控件宽度、字段主次与紧凑组合（SC01 修订）

DatePicker 始终使用内容宽度，移除 fill；支持 single/range 和两个单日控件的起止组合。Combobox 默认随内容宽度，表单需要占满列时显式 fill。图标、文字、内边距共同决定自然宽度；长值在窄容器截断。宽度不影响控件高度档位。

FieldLabel 全局使用 body-default、normal、muted-foreground，内容使用同档正文与 foreground。必填星号与错误状态维持语义色。编辑场景保留控件高度；只读批量事实使用 FieldGroup presentation=display，item 内 gap-2xs，item 之间 gap-md，FieldValue 不再强制控件高度。左右编辑和只读展示复用 orientation=labeled，标签列宽由 field-label token 控制。标签与内容并排时，在标签文本后加冒号，必填和帮助标识仍紧随标签。编辑表单的标签贴齐控件顶部，在 32px 的单行控件高度内垂直居中，适用于单行和多行控件。窄屏上下堆叠时隐藏冒号。horizontal 专用于开关或复选控件。

OTP fill 的含义修正为“在可用空间内适配正方形格”，不是把格子横向撑满。格子宽高相等，不超过选定控件档；不足时等比例缩小。整组可居中，验证卡受 panel 宽度限制。旧的等分全宽长方形规则退役。

Calendar 日期点击区域仍为 40px 正方形；周行之间不额外叠加 margin，月份标题与网格间距 gap-xs。FactList 标签和值均使用 body-default，通过标签弱化/值 medium 区分主次；支持可选图标、对齐的标签/值列与虚线分隔。LabeledValue 也是 body-default，不承担大数字指标。MetricListCard 标题文字、描述、正文和底部信息共用内容列，图标使用独立窄列；footer 信息与 footerActions 两端对齐。

Table 与 DataTable 采用相同列语法：表头默认居中，内容按 left/center/right/numeric 对齐。numeric 使用 tabular-nums。Table 功能列通过 columnRole 指定 selection/actions（64px）或 buttons（128px），内容首末列与功能列均保留 table-inset 留白，避免文字贴住悬停/选中背景边缘。

OTP 使用轻描边 stroke-outline，焦点保留品牌色。56px 格子的数字采用 Display sm（默认 36px），空间不足时以槽位内容宽度的 70% 为上限。模拟光标与数字同高，宽为 2px。六位和八位分别采用 3–3 和 4–4 分组。

### 表格、指标与资源面板（2026-12-02修订）

DataTable选择列合并序号：未选中常态显示序号，行hover/focus-within显示复选框；选中后常驻已勾选框、隐藏序号。粗指针设备直接显示复选框。行文本/空白点击和行聚焦后的Space切换选择；行内按钮、链接、输入及其他交互控件执行自身操作。非可选行不参与选择。可展开且可选择的表，行点击优先选择，展开通过独立箭头操作。首末功能列64px（外放按钮128px），留白使用稳定table-inset16px；不能用密度md留白把功能列撑宽。操作表头超长时在固定内容槽内截断，完整文案保留title及可访问名称。

数字列numeric/money保持列内居中、块内右对齐与tabular-nums。块宽按当前加载数据的最大格式化文本实测，不再写死12ch；监听数据、表尺寸、字体加载及根字号/密度class变化。跨页/筛选后按新数据重算，调用方仍负责精度、分隔符和币种。

MetricCard功能图标靠顶部标签区域对齐，数值和trend优先同行、底部对齐，空间不足时自然换行。装饰底纹独立居中，不参与内容测量。

ShellResourcePanel与ShellResourceMenu共享头部、资源、可选summary和操作插槽。头部下方虚线分隔；资源常驻总量与进度，用量/百分比/应用数量由host提供成品文案，在hover/focus提示中展示。底层ShellPanelMeterRow保留detailsMode=inline兼容，资源面板默认tooltip。管理示例通过summary插账单；产品示例不传summary，提供应用中心/租户信息/切换租户三个单行入口，不加描述。DS不持有这些业务文案、账单逻辑或默认平台路由。

ShellUserPanel的身份区仅显示用户头像、名称、认证状态、联系方式和个人meta，不承载租户身份或切换入口。租户切换由业务侧在用户信息区之外组合独立入口；不得覆盖user.meta。四个偏好分段以control-border描绘外轮廓，不依赖低对比底色。

DataTable表头全选：支持选择时保留控件与64px列布局，无任何选中行的常态透明；鼠标hover表格、控件键盘focus或受控selectedKeys存在选中项时显示。取消全部选择且移出鼠标/焦点后恢复隐藏；不通过display:none/卸载破坏键盘可达与列宽。

### 菜单行与分组（2026-12-08）

DropdownMenu与ContextMenu共享Item/Group/Separator/Submenu，禁止复制条目样式。条目顺序：icon/选择指示 → name → 可选真实shortcut → 可选外部打开标识/子菜单箭头。icon使用sm槽，间距使用md token；只要同一ActionMenu存在图标，其他项也保留槽位，名称列对齐。无图标全菜单不强加空槽。默认不显示“操作”总标题或组名；显式group切分组、groupLabels按需显示语义组名；无组名仍有分隔线，不渲染首尾重复分隔线。DS不重排输入。

ActionMenu 触发按钮默认使用次要前景色，悬停、键盘聚焦和展开时使用正文前景色。

ActionMenu链接以href/target传入，整行原生anchor，_blank附noopener noreferrer和尾部标识；同窗口外部目标可显式external=true及externalLabel。非链接动作使用onSelect；危险动作仍须confirm或有理由confirmExempt，链接不能承担危险操作。快捷键字符串只显示宿主实际绑定，不在DS创建全局快捷键。菜单按完整内容确定宽度，限制在Base可用宽高，超高纵向滚动；极端长名称在有限视口内截断，调用方应提供简短明确名称。名称、图标和分组词典归Framework，权限/路由/执行归产品。

### 控件与浮层一致性（VF01）

SearchSelect 选中值与备选项共享 controlValue[size]；基础 Combobox 默认正文大小，选中依靠勾选与背景，不改变字号。Combobox 的下拉以完整输入组（含图标和清除按钮）或选择触发器的宽度作为下限。长选项可在可用空间内撑宽下拉，达到可用宽度后换行。InputGroup 数字输入使用正文值刻度，前后缀弱化。单位和其他行尾附属项紧接数值输入区，数字步进按钮统一放在最右端。Field 帮助按钮按标签行高定界，不提升标签行；键盘焦点保留。

Popover 默认 align=start，允许 end/center 覆盖并保留碰撞处理。Drawer 入口和左右侧面板统一使用 DS Button、panel、spacing、typography token；不新建平行配方。周期必选用 SegmentedControl（日/周/月/季/年），允许取消选择的散装形式继续用 ToggleGroup。

AlertDialog 是语义容器，ConfirmDestructive 提供确认配方。对不可恢复的工作区/租户等高影响删除，产品传 confirmation.value/label/description 要求精确输入名称或 code；匹配前禁用提交，目标变更/重新打开清空，异步失败保持打开。它是防误操作，不代替服务端授权。低影响删除不强制输入。

### 双月日期范围与按钮组接缝（VF02）

DatePicker range 默认显示相邻双月、固定六周以保持两个月等高；sm以上横排，窄屏纵排，日期格不压缩。弹层受 Base UI available-width/height 限制，超高允许内部滚动。仍由同一Calendar/DayPicker选择区间，不引入第二个范围状态机；第一次选起点保留弹层，第二次完成，可跨月或当天到当天。

ButtonGroupText与outline Button共用stroke-outline描边和background表面，尺寸使用controlContent/Height/Padding。保留文字段弱化文字，禁止静态段与按钮使用不同描边token；横向和纵向接缝均只显示一条边线。

### 真实默认值与建议接纳（VF03）

默认内容使用原生value/defaultValue，进入实际表单值，可直接提交；placeholder仅举例，不是值，也不等于有效。金额示例必须使用真实数字默认值；InputGroup数字取body-default/foreground，单位使用body-small/normal/muted，不能让单位比数字抢眼。

待接纳建议通过useInputSuggestion共享机制用于Input、InputGroupInput、Textarea：宿主持有value/onValueChange与建议；空值时可按无修饰ArrowRight或显式按钮接纳，接纳后可编辑并进入FormData；未接纳不提交。非空值、光标选择、中文输入法组合、修饰键快捷键、只读/禁用、宿主preventDefault均不拦截。aria-keyshortcuts与可见说明配合，按钮必须type=button。不能用blur自动接纳，也不将建议视为服务端校验或权限事实。建议来源、异步刷新策略、校验及持久化归产品/Framework。

Spinner继续当前shadcn旋转图标模式，本轮不新增视觉variant或自定义动画。官方base-vega registry已核对；本地保留现有统一Phosphor图标。

### 提示首行与只读字段（VF04）

Toast/Banner共用内部notification-layout配方。首行min-h-control-md（32px），图标置于32px行盒居中，标题body-default/medium，操作区同一首行、默认32px Button，关闭为32px控件且不使用负边距（Banner原生button复用interactive/尺寸token以保持server-safe；Toast使用Base UI Close/Button）。描述在第二行，与标题左缘对齐，body-small；缺少描述不留空行。标题过长允许换行增高，不固定容器高度截断内容。Toast的队列、计时、优先级、关闭和Action仍由Base UI管理；actionProps是宿主提供的真实按钮属性，不创建业务路由。

只读FieldGroup presentation=display的标签与FieldValue均使用body-default，标签normal/muted，值normal/foreground；上下/左右、两列/三列遵循同一规则。编辑态同样使用body-default标签与正文输入，统一编辑/只读字号。信息主次使用颜色与布局，不靠12/14混用制造断层。与Ant Design Descriptions同基础字号、labelColor弱化的实践一致；不是将字段标签视为页面标题。

### SX01 全局规则优先于历史局部例外

本节替代VF04“编辑标签仍保持小字号”以及早期FilterBar隐式缩字、Table小字号、CardTitle title-default的旧描述：Label/FieldLabel编辑与只读全部使用body-default，弱化颜色保留；默认控件标签/值、表格内容与表头、筛选主信息使用body-default，默认14px。body偏好small/default/large为12/14/16，手机输入16px下限例外。Dialog/Drawer/Card面板标题统一title-lg默认16；panel基底body-default。辅助说明、徽章、计数、单位、code快捷键保留各自语义刻度，详见087例外表。

ShellIconButton默认16px图标/32px按钮；Launcher及更多操作默认24px图形/32px按钮；Toolbox/IconGroup同一配方加4px留白和gap，hover/focus-within底色实际可见。搜索快捷键显示Ctrl + K；宽度偏好使用ArrowsHorizontal。scope分组头与选项间gap-sm。用户面板当前scope状态行仅kind默认组织/个人icon，不绘制个性logo；正文TenantInfoOneline/UserInfoOneline为两个独立可链接引用，接收宿主logoSrc/avatarSrc并fallback，保持一行行高与满铺标识。

### 日期范围的提交边界（DR01）

双月range隐藏非本月日期（保留空格与固定六周），每个日期仅在所属月份出现，不在两侧重复显示/着色。点击日期仅修改弹层内草稿，不触发onValueChange或关闭；确认按钮在两个端点完整时可用，确认才将完整范围交给宿主并关闭。放弃、Escape或点外部关闭丢弃草稿，重新打开从宿主value初始化。单日模式保留原交互。cancelLabel/confirmLabel由宿主本地化；日期弹层底部操作区sticky且按DS token布局。

### SR01 组件简化（覆盖前述OTP历史多规格）

InputOTP统一一个独立方格/分组配方，maxLength决定3–3或4–4，统一使用 control-2xl（56px）正方形与 rounded-sm（6px），六位与八位使用相同数字排版。面板宽度随所需位数调整，受视口限制才缩小方格，不再公开size/variant。ViewModeSwitch只采用joined；基础SegmentedControl的托盘圆角仍供偏好等原语使用。Calendar属于基础组件浏览，DatePicker复用唯一日历引擎。ActionButton默认正文14，面包屑主导航同正文14并使用inline-flex居中。Drawer默认panel-md512px（sm448/lg672），max-width不超过视口；不再默认672。验证码面板使用 Title lg（默认字体偏好下 18px），验证主按钮使用 Button xl（48px）。

## Header与紧凑工具栏默认尺寸（2026-12-10用户批准）

容器统一32px，图形按组件语义分三档，调用方直接使用组件默认值：

| 容器 / 图形 | 组件                                   | 图片规则                           |
| ----------- | -------------------------------------- | ---------------------------------- |
| 32 / 32px   | AI、头像、图片徽章                     | 满铺零内边距，素材自身控制视觉留白 |
| 32 / 24px   | 品牌Logo、Launcher、更多操作（三竖点） | 居中，Logo保持比例contain          |
| 32 / 16px   | 普通图标按钮、带文字按钮内图标         | 居中                               |

不新增32/20px通用档。文字Badge、独立48px身份摘要、Calendar、OTP不套用Header尺寸；已批准的规格枚举及四类24px嵌入控件保持原审批范围。新增例外先报告用户审批。辅助说明使用Body small语义类型，随全局字体偏好缩放，不写死12px。

### 紧凑身份摘要（用户批准）

UserIdentityCompact / TenantIdentityCompact：32px标识容器，上传与默认图片满铺；系统icon模式为32px容器内16px图标。复用IdentityCopy，名称Title default16px、说明Body small12px，随字体偏好变化；整体居中对齐。不向调用方开放任意size；独立摘要48px和正文嵌入模式保持。门禁登录前使用系统icon与账号说明，认证后才展示真实姓名/组织信息。
