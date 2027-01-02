# 03 模式选用判据

## 公共入口局部语气

运营等需谨慎识别的独立入口可选择局部warning配方：框体挂 `vx-entry-frame`、引导文字挂 `vx-entry-eyebrow`，均声明 `data-tone="warning"`。DS提供细边/局部暖光和语义文字颜色/加粗，不改变布局、整页背景、primary或按钮。Header归属标识复用 `StatusBadge tone="warning" icon={false}`。默认用户页不选此配方；不得通过根节点覆盖primary把整页染色，也不在内容卡内重复放归属标签。颜色跟随深浅主题，四项个人偏好仍由User Panel统一控制。

适用版本：**DS 18.1.4** ｜ 更新：2026-11-10

同一件事只有一种画法。选错件不是审美问题，是语义错误。

## 1. 容器：Dialog vs Drawer vs 整页

| 件          | 用在哪                                            | 判据                                                                                                                                                                                    |
| ----------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dialog      | 确认、危险操作批准、短表单（DialogForm）          | 打断一下，说完即走                                                                                                                                                                      |
| Drawer      | 详情查看、轻量编辑                                | 列表维持可见；行点击开 Drawer，长内容在 Drawer 承载                                                                                                                                     |
| 整页        | 复杂对象详情、多步流程（Detail/FormPageTemplate） | 对象复杂或流程多步时才离开列表                                                                                                                                                          |
| AlertDialog | 要求用户表态                                      | 无 X 关闭钮、点遮罩不关；**Esc 仍关得掉**（没有键盘出路的模态是键盘陷阱）。不可撤销的落锤给 Action 传 `destructive-strong`。**破坏性确认不要直接用它**，用 `ConfirmDestructive`（§3.1） |

层叠已定好：drawer(400) < modal(500) < popover(600)——模态可从抽屉内唤起，气泡可用在模态内。

## 2. 反馈：Toast vs Banner

判据：**Toast 说"刚才那一下成了没有"，说完就走；Banner 说"这个页面现在处于什么状态"，状态还在就一直看得见**。Banner 不自动消失，`onDismiss` 只在状态可由用户主动接受时才给。

两者 tone 均为共用六档（见 04 §2）；`danger` 档的 Toast 以 `aria-live="assertive"` 播报，其余 polite。

## 3. 危险两档：destructive vs destructive-strong

判据是**数量**：

| 档                           | 用在哪                                 | 为什么                                       |
| ---------------------------- | -------------------------------------- | -------------------------------------------- |
| `destructive`（淡底）        | 入口：列表行删除、菜单危险项、状态徽章 | 一屏可能有十个，实心红会把视觉重量全吸走     |
| `destructive-strong`（实心） | 落锤：确认对话框的提交                 | 一屏只有一个，且按下不可撤销，弱化它是帮倒忙 |

真正的拦截交给二次确认，不靠按钮颜色吓人。DialogForm 的 `danger` 开关即此映射。

**这句话从 design-ui 4.0 起有了载体，不再只是约定。** `ActionMenuItem` /
`BulkActionBarItem` 是判别联合，`danger: true` 必须二选一：

| 写法                          | 含义                                                        |
| ----------------------------- | ----------------------------------------------------------- |
| `confirm: DestructiveConfirm` | 由件自己弹 `ConfirmDestructive`，落锤走 `confirm.onConfirm` |
| `confirmExempt: string`       | 显式豁免，**理由必填**（动作可撤销，或上游已拦过一道）      |

不写确认曾是零成本，现在是编译错误；豁免要写理由，且理由是可 `grep` 的字符串
而不是注释。

**契约覆盖三个载体**（design-ui 6.0 起）：

| 载体                      | 危险档                  | 要求                                                  |
| ------------------------- | ----------------------- | ----------------------------------------------------- |
| `ActionMenuItem`          | `danger: true`          | `confirm` 或 `confirmExempt`                          |
| `BulkActionBarItem`       | `danger: true`          | 同上                                                  |
| `Button` / `ActionButton` | `variant="destructive"` | `confirmExempt`（要拦就换 `DestructiveButton`，见下） |

`variant="destructive-strong"` **不要求**：按上表它是落锤档——确认对话框里的那个
提交按钮。要求落锤自己再确认一次是循环。

于是清点口径回到一条：

```bash
grep -rn "confirmExempt" portals/   # 已声明豁免的红色动作，逐条带理由
```

6.0 之前这条清单是不完整的：判别联合只管两个数据驱动的件，够不到裸的
`<Button variant="destructive">`（accounts 的删 passkey 按钮就落在这个洞里，而
`grep` 会把 accounts 报成干净）。当时的处置是把文档改诚实、给出两条 grep 的口径
——**那让文档对一个洞诚实，并没有把洞补上**，且第二条 grep 是纯人工纪律、没有
任何强制力，正是这套契约一开始要消灭的东西。6.0 把它补上了。

**为什么红按钮分成两件。** Button 使用 Base UI，只承担按钮行为与危险操作类型义务；DestructiveButton/ConfirmDestructive 负责确认、前置条件与异步提交。Button 不反向依赖确认配方。MetricCard/MetricGrid 含交互按钮，已从 server-safe 子集移出；RSC 必须使用纯展示出口。

DestructiveButton 输出按钮与对话框，不提供单节点 render 替换。手动组合时使用 `AlertDialogTrigger render={<Button ... />}`，并明确 confirmExempt 理由。

## 3.1 破坏性确认：ConfirmDestructive

`AlertDialog` 是强制二选一的**容器**，`ConfirmDestructive` 是「破坏性确认」这个
**契约**——同 `Dialog → DialogForm` 那一步。契约四项：

| 参数            | 作用                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------ |
| `verb`          | 动作名，必须是动词本身。同时进标题与确认钮——写不出「确定」。默认英文，中文由调用方传             |
| `target`        | 对象。与 verb 一起填进 `titleTemplate`（默认 `"{verb} {target}?"`；中文传 `"{verb}{target}？"`） |
| `consequence`   | 后果一句，**必填**。写不出后果的动作本就不该染红                                                 |
| `preconditions` | `{ label, met }[]`。任一条 `met: false` 即禁用确认钮并标出是哪条                                 |

前置条件带 `met` 而不只是文案：「必须已下线、且没有入口或授权还在引用它」本就是
算出来的结论，只渲染成文字等于把它扔了。未满足就真的拦住——到这一步「红」与
「拦」才是同一个决定。

`onConfirm` 返回 Promise 时件自接「处理中」态：成功才关，失败不关（用户得看见
自己按的那一下没成）；错误重新抛出，DS 不发明错误 UI，要出 Toast 在 `onConfirm`
内部 catch。

## 4. 空与结果：EmptyState vs ResultPage

| 件                 | 用在哪                                  |
| ------------------ | --------------------------------------- |
| EmptyState         | 板块内空态：列表无数据、筛选无匹配      |
| ResultPageTemplate | "整页只说一件事"：提交成功、404、无权限 |

ResultPage 本质是 EmptyState 的整页形态——直接组合它，不重写；语义色只走顶缘 2px 色条，永不填底（整页染色会把"发生了什么"盖成"到处都是红"）。

## 5. 卡片：MetricCard vs EntryCard

判据：**MetricCard 报数，EntryCard 引路**。

| 件         | 特征                                                                                            |
| ---------- | ----------------------------------------------------------------------------------------------- |
| MetricCard | 读数 20px 不用展示体大字（成排出现，36px 会让四张卡各自都在喊）；语气只染顶缘色条与图标，不染底 |
| EntryCard  | 功能导航入口，整卡可点；图标带品牌浅底，veil 取 strong 档，hover 染淡品牌色                     |
| ListCard   | 一条数据记录的卡片视图；24px 中性图标，保留详情标题、状态、行操作与补充信息                     |

## 6. DataTable 行操作标准

**行操作列 = `align: right` 列 + `ActionMenu`**。触发器形态、危险项配色、分隔位置由 ActionMenu 固定（`danger` + `separatorBefore`），调用方只给 `items` 不给 markup。

DataTable 三态一次定齐：加载出骨架行（撑住高度）、空态出 EmptyState、有数据出行；选择态 `selectedKeys` 受控，与 BulkActionBar 对接。与 Table（markup 族）的分工：DataTable 管三态/排序/选择，Table 族只管 markup。

## 7. 模板五件

模板只定结构与区块占位，零新样式、零文案默认值——"长什么样"在模板，"放什么"永远在产品侧。

| 模板               | 适用场景   | 结构要点                                                                                                                                                                                          |
| ------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ListPageTemplate   | 标准列表页 | 页头 → 筛选行 → 批量条 → 表格；列表区三段收紧 `gap-sm`                                                                                                                                            |
| DetailPageTemplate | 对象详情   | 页头 + 主列（Section 阶梯自组）+ 可选右栏摘要；窄屏 aside 塌到主列**之下**（摘要是快照，塌上会把主体挤出首屏）                                                                                    |
| FormPageTemplate   | 整页表单   | **表单区不限宽**（2026-08-12 撤掉原先的 `max-w-content-narrow-lg`）——与列表页在同一侧栏下露出两种内容宽度，读者会当成两套系统；字段多宽由调用方自己用 grid 控制。动作条虚线上边框，可 sticky 粘底 |
| DashboardTemplate  | 工作台     | 指标区 → 入口区 → 其余板块；阅读顺序焊死：先看数、再选路、最后处理事项                                                                                                                            |
| ResultPageTemplate | 整页结果   | 见 §4                                                                                                                                                                                             |

## 7.1 页面 Header 四种视角

顶栏按**页面视角**分四种（owner 2026-09-25，09-26 重排高度与操作组合；Figma Header_website / Header_console_tenant / Header_console_workforce / Header_product）。不做成四个组件：都是 `ShellHeader` 的三个槽位里拼零件，区别只在放哪些零件。标识示例见 DS 预览 ShellHeaderParts。

| 视角             | `ShellHeader` 参数                                        | 左侧（leading）                                                                                                                                                   | 右侧（trailing）                                                                                                                                                                                                                                                                                              |
| ---------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 官网           | `layout="centered"` `surface="transparent"` `height="xl"` | `ShellPlatformBrand`（站名）；公共门禁需要同时显示产品时用 `ShellBrandIdentity`                                                                                   | 未登录：Framework 的 `ShellHeaderTools`（`@vxturestudio/app-framework/shell/tools/react`）（只给主题 / 语言 / 全屏）+ 注册 / 登录（`Button size="sm"`）；产品页把注册 / 登录换成「官网」；已登录：Framework 的 `ShellHeaderTools`（`@vxturestudio/app-framework/shell/tools/react`）（六件）+ `ShellUserMenu` |
| 2 租户用户工作台 | 全宽 `surface="background"`，高度用缺省 `md`（48px）      | `ShellLauncher` + `ShellHeaderMark` + `ShellHeaderTitle`（平台名 vxture.ai）+ `ShellHeaderDivider` + `ShellScopeButton`（当前租户，不带图标）                     | `ShellSearchBox` + `ShellAgentButton` + Framework 的 `ShellHeaderTools`（`@vxturestudio/app-framework/shell/tools/react`）（六件）+ `ShellUserMenu`                                                                                                                                                           |
| 3 平台管理工作台 | 同 2                                                      | 同 2，标题同为平台名，但**必须带运营管理域标签**（`ShellHeaderTitle badge="ADMIN"` 或 `ShellAdminBadge`）；分隔线后是 `ShellHeaderDomain`（当前域），不放租户选择 | 同 2                                                                                                                                                                                                                                                                                                          |
| 4 单产品视角     | 同 2                                                      | `ShellLauncher` + `ShellProductBrand`（标识 / 名称 / 可选 `tier`）+ `ShellHeaderDivider` + `ShellScopeButton`（当前租户）                                         | 同 2                                                                                                                                                                                                                                                                                                          |

判据：

- **高度**：工作台三种 48px（`ShellHeader` 缺省 `md`），把纵向空间让给内容；官网 64px（`xl`），它是页面门面。
- **间距**：左 / 中 / 右三组之间、组内零件之间一律 8px（`ShellHeader` 自带 `gap-xs`），不要在零件外再包一层间距。
- **官网不带任何工作属性**：没有九宫格、租户、域名、搜索、智能体。内容居中封顶，与正文同列。
- **工具箱常态透明**：`ShellToolbox` 平时无底，悬停或键盘焦点落进组内时才整组亮底、指针所在的工具再亮一层；不要给它补底色。
- **工具箱用 Framework 的 `ShellHeaderTools`（`@vxturestudio/app-framework/shell/tools/react`），顺序与交互固定**（owner 2026-09-26）：① 主题（点击切换）② 语言（弹出面板选择）③ 全屏（直接切换）④ 帮助（新标签页，定位到**当前页面**的帮助主题）⑤ 消息（侧边抽屉）⑥ 配置（跳转后台配置）。门户只决定给哪几件：访客给前三件，登录后给全部六件。不要用 `ShellToolbox` 自己排顺序——六个门户各排一遍迟早不一样。
- **两种管理工作台靠徽标与分隔线后的内容区分视角**（标题都是平台名）：租户工作台是「租户用户管理自己」，分隔线后是当前租户（可切换）；平台管理工作台是「平台员工管理平台或全部租户」，标题同为平台名，靠管理员徽标区分，分隔线后是当前管理域。两者同屏出现在截图里要一眼分得开。
- **徽标与等级读作上标**：`ShellAdminBadge` 和 `ShellProductBrand tier` 共用 32px 上标版位。运营管理入口和工作台使用 16px 琥珀色 `ADMIN` 标签，产品档位使用轻量文字。
- **单产品视角**：FW 工作台使用 `ShellProductBrand`；分隔线后是当前租户与工作区。公共门禁使用 `ShellBrandIdentity` 并列显示平台与产品。平台管理顶栏使用 `ShellPlatformBrand` 与 `ShellAdminBadge`。旧版字标入口共享 24px 字标与 24px 标识，可在产品升级时逐步迁移。管理域与独立产品类型属于辅助正文。
- 域名只在 header 出现一次，侧栏不再重复（`ShellSidebarNav` 的 `domainName` 可省）。
- 伴随内容使用 `ShellPanelDock` 的 panel 宽度和受控开关。FW 管理窄屏抽屉、全页切换和焦点恢复。`ShellDock` 保留既有模式供兼容。

## 7.2 租户与用户身份摘要

`TenantInfoSimple` / `UserInfoSimple` 用于列表和下拉选项中的两行身份摘要：24px 身份图形、名称和一行次级标识（租户 ID / 电话等，由调用方传入）。`TenantInfoOneline` / `UserInfoOneline` 只保留名称，适合紧凑列表及正文内联。四件都不承担选择、跳转或弹层行为，交互由外层列表项/按钮负责；不要将 `ShellPanelHeader` 的 48px 大标识列拿来充当列表摘要。

| 形态                  | 尺寸                                       | 用法                                                                          |
| --------------------- | ------------------------------------------ | ----------------------------------------------------------------------------- |
| `Simple`              | 24px 图形、两行文字                        | 列表/选择器需要同时辨认名称与次级标识                                         |
| `Oneline` `size="md"` | 24px 高、24px 图形                         | 常规单行列表；与 Figma 当前 `_oneline` 默认形态一致                           |
| `Oneline` `size="sm"` | 默认最小 20px 高、16px 图形、4px 内距/间距 | 名称用 `text-label`（默认 14px / 20px），与正文同行；字体放大时高度随行高增长 |

名称被截断时，调用方应给外层可用宽度，并在可访问名称或邻近详情中提供完整身份；图形只是辅助识别，不能单靠头像或图标区分同名主体。用户头像缺失时走 `UserAvatar` 的剪影回退；租户图标可由调用方替换。

## 8. 目录分层

判据一句话：**单件进 base，组合进 composite，零视觉纯排布进 layout，页面骨架进 templates**。"单件"看消费不看构造——StatusBadge 构造上是 Badge 派生，消费上是一个控件，归 base。

| 目录                     | 收什么                      | 判据                                                                                                                                                                                               |
| ------------------------ | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `base/`                  | 单件控件 / 元素             | 上游有对应件的结构照上游，取值绑 T2，定制就地做并留痕；按功能五组分子目录：`form/` `display/` `navigation/` `overlay/` `feedback/`，归属以预览面的分组字段为准（同一分类法的两个视图），不新开辩论 |
| `composite/`             | 零业务组合件                | 直接给 props 可用；收录看实据不看设想：须已在多个产品中各自重写过；按功能三组分子目录：`form/` `data/` `structure/`                                                                                |
| `templates/`             | 页面级骨架                  | 只定结构与区块占位，零新样式，纯组合下两层                                                                                                                                                         |
| `layout/`                | container / stack / grid 等 | 无视觉，只管排布（SplitViewLayout / ViewLayout 在此）                                                                                                                                              |
| `ai-elements/`           | AI 界面组件族               | 承载 ai（brand-2）局部品牌色的组件；分类上属组合件，独立成目录因其成族出现                                                                                                                         |
| `@vxture/domain-ui` 槽位 | 带业务归属的共享面板        | **DS 零业务**：StatusBadge 有 tone，没有"订阅已逾期"；业务件归 domain-ui（private，不发布）                                                                                                        |

## 9. 归属类判据速查

| 判据                          | 结论                                                                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 板块标题谁出                  | 只由 SectionHeader 一处产出（FilterBar 无 title）                                                                                                     |
| 无选中时也显示的动作          | 属于 FilterBar，不属于 BulkActionBar（count 为 0 时它不存在）                                                                                         |
| 语气（tone）                  | 一律引共用六档 neutral/brand/info/success/warning/danger，只表达严重度不表达业务状态；neutral 默认无图标，其余五档图标随语气（toneIcons），不各处自配 |
| 需要系统选择器 / 表单原生提交 | NativeSelect；否则 Base UI Select                                                                                                                     |
| 同形状的分段选择（数字/图标） | SegmentedControl，不再各做一件                                                                                                                        |
| 场景 vs 形状                  | 组件按形状命名复用（SplitViewLayout 不叫 SettingsSplitPage）——同一形状处处成立，绑死场景就要重写                                                      |

### Shell panel rows and account medals (15.0.1)

Single-line panel actions, control rows and medal rows use control-md (32px).
Preferences and action sections use gap-xs (8px). Medal bases are icon-lg
(24px), with icon-sm (16px) glyphs; unearned slots remain visible in neutral
colors. Rows carrying descriptions keep their natural two-line height.

### 统一语言选择

字段入口的面板与触发字段等宽；图标入口保留独立面板宽度。字段当前值与选项行共用标识、母语名和可选译名结构，标识由调用方的 `flag` 提供，未知语言回退到语言代码。

界面语言入口统一使用 `ShellLocaleSwitcher`。工具栏使用默认 `variant="icon"`；偏好字段使用 `variant="field"`，显示当前语言和展开箭头。`ShellPreferencePanel` 内置相同字段，展开后共用 `LocaleSelectPanel`：语言标记、母语名称、末尾选中勾选。应用通过 `options` 传入平台语言目录，DS 不拥有语言清单。

字段提供本地化 `buttonLabel` 和 `panelLabel`；请求期间可设置 `disabled`。面板打开时聚焦当前项，方向键及 Home/End 移动，Enter/Space 选择，Escape 关闭；选择后关闭并恢复入口焦点。国家、时区、业务内容语言不属于该界面偏好模式。

### Sidebar geometry

Pair `ShellSidebarNav` with `ShellSidebarFrame`. The frame provides the geometry scope; the navigation derives its icon rail from the current responsive collapsed width and density insets. Menu icons and the collapse control keep the same horizontal anchor in expanded and collapsed modes; collapsed group arrows share that anchor. Do not add application padding or centering overrides. At default density, the desktop frame is 64px wide, the icon center is 32px, menu rows are 40px and group rows are 32px. Small-screen frames remain 48px wide. Verify all three density settings and both modes after changing spacing or control tokens.

Sidebar rows use their own layout utilities rather than generic control sizes. Menu/group heights are 40/32px at default density, 36/28px compact and 44/36px comfortable. The collapse button follows the group height. Keep this matrix consistent across supported DS versions when migrating control tokens.

### 顶栏尺寸与号码展示

顶栏图标按钮、头像触发器及搜索框统一为 32px，品牌图形为 24px；这些尺寸不随通用控件尺寸或密度改变。独立工具组使用 `ShellHeaderActions`，组间为 16px（窄屏 8px），组内使用 `ShellIconGroup`，间距为 4px；不要在门户自行定义另一套高度或间距。`PhoneNumber` 只呈现调用方提供的 `callingCode` 与 `number`，区号使用弱化文字色；号码解析、国际区号识别与分组由平台负责。

The public and platform wordmarks use 24px type; the product application wordmark uses 18px type. `ShellBrandIdentity` and `ShellProductBrand` share the brand family, 700 weight, a 32px line box and tight tracking. Secondary labels have their own typography. Header tool glyphs are 16px inside protected 32px controls; groups use zero padding and 4px gaps. Scope triggers use 8px horizontal padding and a 4px content gap, with stable geometry on hover/open. Full-width administration headers share Console insets (`px-lg`, `max-sm:px-md`) across density preferences. Public headers cap their usable width at 1536px, extending beyond the 1440px body measure on wide screens.

Administration header inset parity follows Console: desktop compact/default/comfortable = 12/24/24px; narrow-screen = 8/16/16px. The newer token line has a wider comfortable content inset, so full headers normalize that mode without changing content density.

### Conversation panel

Use the conversation toolbar variant for assistant names. User messages sit on the trailing edge, with the author preserved as an accessible label. Assistant replies sit on the leading edge. The composer uses the card surface. Place execution feedback in the latest assistant message or immediately after the user's message while the first reply is pending. The compact progress line has a leading icon, with motion reserved for active execution. The host supplies real progress and outcome text. Use an operation card for a pending business action that requires a decision.

### Product preference panel contract

Use `ShellPreferencePanel` inside `ShellUserMenu.settings`; do not reconstruct its rows in applications. DS owns 32px field/segment geometry, compact semantic text, 16px icons, row spacing, inset selection, hover and keyboard focus. Theme and density must not resize these targets. Font preferences may change semantic text; applications must not override control fonts or selected backgrounds.

Language uses the existing `ShellLocaleSwitcher variant="field"` and `LocaleSelectPanel`: the field shows the native name at compact size; the popup retains language marks, translated names and selection checks. Supply supported locales only. Do not replace this pattern with native or generic selects.

Pass controlled `locale`, `theme`, `density`, `fontSize` and their callbacks. Localize every row and option through `labels`. Optional `contentWidth` plus `onContentWidthChange` adds the final narrow/default/wide row. Alternatively enable `showContentWidth` inside `ContentWidthProvider` to use DS-owned defaults and persistence. Explicit controlled row props have higher priority. Product adapters may supply data and callbacks, but must not apply per-row height/font/color CSS or pass a custom `SegmentedControl` recipe.

Use `ShellPanelRow` for tenant and account panel entries. It places the leading icon, title and optional `description`, and destination icon in shared columns. Two-line rows size to their text preference and row padding. A link with `newTab` opens in a new tab and shows the external-link icon by default. Same-tab destinations and subpanel triggers use a chevron. The host supplies localized descriptions and destinations.

`ShellPanelSlots` shares the content column of the preference fields. The leading icon column stays visually empty, and the badge positions are evenly spaced from the language field's left edge to its right edge. The host supplies one image per badge type, with four or five positions. Empty positions and failed images use a 20px borderless neutral circle with a 12px filled medal glyph inside each 32px slot. Supply a localized `emptySlotLabel` for the empty-position tooltip and group description. The empty positions themselves are decorative.

### Joined list and card view control

Use `ViewModeSwitch` from `@vxture/design-system` for list/card presentation. DS owns the joined outline, outer corners, zero gap, 32px targets and 20px icons. Pass `value`, `onChange`, localized `ariaLabel` and `labels`; use `cardsDisabledReason` to explain an unavailable card view. Clicking the selected view does not clear it. Keep data loading and layout rendering in the application; do not reconstruct the control from separate buttons or override its geometry.

### DS-owned content width

Wrap the application in `ContentWidthProvider`. Enable `ShellPreferencePanel showContentWidth` and put `ContentWidthContainer gutter="page"` once inside each center region, leaving sidebars outside. The usable content limits are narrow 1280px, default 1440px and wide 1920px. The narrow preset takes its width from the page token `--container-page-xl`. `ShellContentRegion` adds two responsive gutters outside the usable width. At 48px per side the narrow outer width is 1376px and the default outer width is 1536px. Pages and ViewLayout add no outer padding or margins on any side. Containers shrink to the available center region after its gutters. The default `gutter="none"` preserves inset-free embedding. The provider supports controlled values or session-local state. Applications own persistence, hydration and cross-tab synchronization.

Products normally need no width state. Optional provider `limits` and `defaultValue` customize the defaults. Controlled provider `value` wins over session-local state and reports through `onValueChange` without writing storage. Explicit preference-panel `contentWidth`/`onContentWidthChange` override provider wiring. Container `style` is the final product override. Hosts own persistence; do not copy container geometry into applications.

### Shell region spacing

`ShellContentRegion` owns the body inset for each left, center or right column. The content recipe applies `p-lg max-sm:p-md` on all four sides (24px desktop / 16px small viewport at default density), using the same semantic spacing scale for preferences. Region headers stay outside the scrolling body; inspector headers retain their fixed 56px height and align their horizontal inset with the body. Do not add page-root `p-*`, `px-*`, `py-*`, margin or CSS padding beneath the region. Use DS ViewLayout/Grid/Stack gaps for spacing between sections. DS card/form/control internals keep their own component insets.

`ShellSidebarNav` uses the region's `navigation` recipe and existing sidebar tokens to preserve icon-rail geometry. Group wrappers provide vertical rhythm only; the navigation body owns horizontal insets once. WorkbenchLayout uses the content recipe for standalone columns and the inspector. Its embedded main uses `inset="none"`, because the shell center already supplies its region inset; switching modes keeps draft inputs mounted. The static ShellPageContainer recipe is a separate standalone container and must not wrap content already inside ContentWidthContainer.

### Supported language codes

Products should pass `locales={["zh-CN", "en-US"]}`, the current locale and the change callback. DS resolves native names and short marks consistently in ShellPreferencePanel, ShellLocaleSwitcher and LocaleSelectPanel. This is presentation metadata, not a claim that a product supports every language. Unknown codes display verbatim without an invented mark. Optional options/localeOptions override display metadata only for included codes. With no locales prop, the existing full-options API remains compatible. Explicit empty arrays stay empty; duplicate codes are removed in input order.

## Agent identity

Use `AgentAvatar` for inline AI identity and `ShellAgentButton` for the header
entry. Both bundle the DS robot and need no host asset path. Sizes sm/md/lg/xl
are 16/20/24/32px; the bundled 32px artwork must not be enlarged. A 2xl legacy
button retains its 48px hit area but the default image stays 32px. Products may
override `staticSrc` and `animatedSrc` as a matching pair.

`running` means actual background execution, never a selected workflow stage.
Idle, waiting, paused and terminal states use the static image. The component
starts static during SSR and honors live prefers-reduced-motion changes. A
legacy explicit `iconSrc` keeps its original behavior, including animation;
new integrations should use the paired source API for motion accessibility.

PNG and GIF sources also ship under `@vxture/design-system/assets/agent/`.
Keep the assistant accessible name on its parent control; avatar images are
decorative by default. This generic identity is not a product logo.

## DS16基础控件组合与迁移

- 同行筛选：Input、SelectTrigger、Combobox和Button使用同一size=default（md保留兼容）。表单字段通过Field/FieldGroup/FieldLabel/FieldDescription/FieldError组合，常规输入及提交省略size使用default；需要更大目标时显式选择lg/xl。主次操作同高，不用大小表达优先级。
- 首页Hero/门禁：Button使用xl；action为xl兼容别名。禁止消费端用height/padding覆写档位。
- NativeSelect和Input新增统一size轴；原生HTML数值size迁为htmlSize。InputGroup容器传size，子输入值继承排版；SelectTrigger和Combobox同档同高。
- Textarea沿用rows/自动增长与正文排版，不强行压到单行高度。保留只读、禁用、错误和帮助文案；placeholder不是标签。
- Badge/StatusBadge沿用16–32px独立注记尺寸；可选标签采用Toggle，危险移除走明确动作，不赋予只读标签伪交互。
- Tabs表示导航内容，SegmentedControl表示互斥设置值；两者均提供五档外框高度，选中块在外框内部，不因嵌套padding增加总高。
- 密度只管留白/行距；字号Small/Default/Large只管排版；控件高度是独立稳定尺寸。三轴不能重复调节同一变量。

破坏性迁移：DS15的16/20/24/28/32px控件现在为24/28/32/40/48px；保留品牌、Header32px固定入口。Badge改用独立badge高度而数值不变。原先直接引用control-2xl/3xl获取40/48px的消费端改为control-lg/xl；旧变量变为56/64px。不要增加旧值alias掩盖迁移。发布采用tokens5/ui13/system16主版本。

固定外壳入口继续使用32px图标框：不要把ShellIconButton映射到xl=48px。密度切换不得改变Header高度与G1-G9组间距。偏好面板字段/分段固定32px，使用sm标签排版避免三选项挤压。

### 下一版基础组件迁移（F00-F04，尚未发布）

新Button/Input/NativeSelect/SelectTrigger使用default，省略即常规档；md/icon-md暂保留兼容，不能全局替换布局gap、Header高度和文字角色里的md。Textarea选sm/default/lg；旧md迁default，旧xs/xl按多行用途重选。Badge旧显式sm20迁default20，旧md24迁lg24；旧lg28没有新三档等价项，按信息层级重选，不自动缩放。Badge default20与普通Button default32属于不同组件族。

同组主次按钮同高同文字角色，用variant表达主次。文字/空间偏好沿各族真实支持规格移动，到真实边界才保底；不会自动把default按钮切成sm或lg。移动输入文字保留至少16px。F05组合控件重设计及F06消费者/Figma同步另外推进。

### 菜单分组、图标与标题操作区

DropdownMenu与ContextMenu仅触发方式不同，面板共同使用panel.base、panel.popover及overlayMotion。普通操作菜单默认不渲染组名；DropdownMenuGroup/ContextMenuGroup仍保留语义分组，组间使用Separator。需要区分多个不同类别时才显式添加Label（如文件操作/视图设置）；不要给每个菜单重复添加泛化的“操作”标题。菜单组名不是页面标题，也不受“一页一个h1”约束。可访问名称可通过aria-label提供，不需要因此增加可见标题。

操作项优先传入有语义的DS Icon，图标使用icon-sm，文字间距使用md（默认16px）。勾选/单选条目保留同宽的状态指示槽，不重复叠加装饰图标。混合图标的ActionMenu自动预留同宽槽位；纯文字菜单不强加空白图标。inset依据行内边距+图标宽度+文字间距计算，不能再使用不相等的旧固定缩进。快捷键位于尾侧，子菜单尾侧保留chevron-right；普通动作没有子菜单时不添加误导箭头。

SectionHeader/ViewHeader 的图标、标题与右侧操作区在首行垂直居中，描述贴着标题左缘另起一行。标题容器窄于 24rem 时，操作区移到内容下方并靠右。常驻更多操作复用ActionMenu（32px目标、more-vertical竖三点图标），与外放操作同组。具体动作及权限由调用方提供，DS不虚构默认业务动作。详情字段可使用DetailRow.icon，EditableRow透传同一图标契约；图标为装饰，对读屏隐藏，字段名/值仍保持dt/dd语义。没有语义合适的图标可以省略，不使用占位图标凑缩进。

电话图标位于号码前；用户身份区不插入租户行。全局更多操作入口使用more-vertical竖三点，dots-three仅保留内容省略用途（如Breadcrumb折叠），不全局替换内容省略符。

行内身份支持host提供href（可选linkComponent用于路由适配），以原生链接承载详情跳转。没有href时保持普通span。名称继承正文排版；链接使用primary-text，hover/focus以accent淡底反馈，不加下划线、不增加padding改变文本节奏。人物缺图时使用占满1em的user线性图标、透明底，与组织线性图标同尺寸；真实图片仍用1em圆形头像。不要在1em框内再套60%剪影，导致人物标识仅约8px。两个紧凑双行身份组件继续保持原有头像尺寸。

行内身份新规格：组织/个人标识按继承的行高(1lh)满铺，绝对定位于占宽槽内，不参与行框高度计算；名称继续继承正文基线。详情链接整体包含标识与名称，统一px-xs左右留白，不增加垂直padding。切换租户/工作空间必须复用ShellScopePanel+ShellPanelContent的320px锚定弹层；禁止另套宽版Dialog。用户面板不提供user.scope或嵌入身份区的切换入口；业务侧使用独立入口组合。浮层以Base UI可用高度限制并内部滚动，不把入口挤出视口。

租户/用户切换统一使用唯一公共组件ShellScopePanel：trigger省略时原位展示，传入触发器时由组件内部使用标准ShellPanelContent承载同一个面板体。禁止在应用或门户另建ScopePickerPopover/宽版Dialog。类型标记、选项副行、分组和选中样式由相同数据契约驱动；预览所有入口与标准展示共用PREVIEW_SCOPE_GROUPS，不复制数据生成另一套效果。

`placement="adjacent"` 适用于标准面板内的独立切换入口：选择面板以主面板外缘为锚，DS 大断点及以上置于右侧，窄屏优先置于下方，打开时保留主面板，继续由 Base UI 处理视口碰撞。载入、失败和空列表由调用方通过 `emptyContent` 提供。

`ShellScopeButton`提供完整与紧凑两种入口外观。`appearance="compact"`保留宿主传入的可选图标和名称，宿主应传入适合入口宽度的简称；组件隐藏上下文副行与下拉角标，并继续提供无障碍名称及标准焦点态。它只负责触发器外观，不读取范围、用户、权限或路由。业务侧决定入口位置、简称和面板组合。`ShellResourceMenu`通过`trigger.appearance="compact"`展示相同简称入口，点击仍打开完整资源面板，面板内容不因入口外观改变。需要范围选择器时仍复用`ShellScopePanel`。Website实际接线由业务侧实施，DS不自动注入租户信息。
