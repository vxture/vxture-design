# 首页入口与页面底部安全区

适用版本：**DS 18.0.0-rc.0**（manifest基线；本工作树增补尚未发布）。

## HR16：清透首页背景

2026-12-15。原ambient在neutral-100底上叠加宽范围灰蓝线性渐变，使全页明度下降、色彩偏灰。改为浅色模式以card语义色作明亮底，三个局部径向光晕：左上primary14%、右上info12%、右下primary5%；各自48%/48%/52%范围内消退，中央保留透明留白。暗色模式底色明确回到background，继续使用同一低强度光晕。没有覆盖全局background变量，不改变普通业务页；header透明继承整页背景，1px轻分隔线仍保留。

复用现有primary/info/card/background语义色，无新增token或FW页面CSS。只改workspace.css内既有ambient配方，不改section/卡片/尺寸。用户当前首页实测浅色base白、三光晕生效，深色base为neutral-950；普通work页surface=default、background-image=none。1868五section仍x214/宽1440，390内容358且文档无横向溢出；底部80px保持。FW fw54-home-atmosphere记录本轮source及证据，不代表实际产品采用或发布。

用户随后要求淡化header下边线与右侧边栏分隔线并同色。ambient header不再混合primary12%与border，统一使用既有stroke-subtle；FW检查器和AI辅助区边界亦只消费该语义色，不再各自选border或透明度。实测浅色两边线均color(srgb 0.894122 0.897407 0.908402)，深色均color(srgb 0.136774 0.145041 0.180338)。保留1px边界，无阴影。此追加范围是共用外壳边线，不再宣称本轮完全未改FW外壳。

FW check与指定DS候选的336源码测试通过；首次漏设候选路径导致旧已装DS类型不匹配，保留失败日志。DS lint:design未通过：既有workspace动效2项、默认头像生成色值2项及样式尺度预算1项；不宣称全绿。仅CSS选色，未新增测试、未重复组件编译或完整DS矩阵；Next预览已实际编译并核对computed效果。精确记录在FW fw54。

## HR12–HR13：三档容器和页头细线

ContentWidthContainer的limits保留三档净宽1200/1440/1920，page外框由净宽+2×gutter构成。gutter桌面48（vx-spacing×12），中屏24、窄屏16；默认外框1536、净宽1440，唯一横向留白owner位于DS，不再是全宽外层padding24。默认1868实测外框1536/内容1440/各48；窄屏390实测外框390/内容358/各16。三档净宽未重新定义：桌面外框相应1296/1536/2016，不擅自假设其他值。gutter独立密度轴，净宽与三档布局稳定；80px底部安全区仍跟原DS6xl。

首页ambient的ShellHeader保持透明贯穿背板，1px分隔线采用primary12%与border混合的蓝灰色，无阴影。默认后台业务页不染首页渐变。最终DS结构66项64过2失败、宽度5过、两包构建通过；结构两个旧grid断言不在S2既有31失败的测试范围，单独记录，不声称是同一组。FW fw51-home-section-and-ambient记录当前精确输入。

## HR09–HR11：板块节奏与首页环境配方

2026-12-15。三个下部板块原先误用ViewLayout（gap-xl/default32）搭配SectionHeader默认分隔留白，导致标题到内容间距叠加。现在复用Section的headerVariant="plain"：仍由SectionHeader提供h2/heading-default和md图标，不画分隔线、不额外header底部留白；Section原有gap-md/default16是唯一标题—内容间距。Section内容列flex-1使并列内容面可以等高。原Section默认变体和页间ViewLayout配方保留。

工作进展/值得关注去掉副标题、统一Card appearance="brand"，使用既有浅蓝青色渐变，不创建页面CSS卡面。相关智能体仍为普通卡面，但标题节奏同源16。

DS workspace.css新增通用.vx-shell-surface[data-surface="ambient"]首页环境配方，以primary/info/background语义色混合蓝青渐变；ShellHeader surface="ambient"透明继承背板、保留浅色分隔线且无投影。FW仅在home recipe选用这两个公开配方，业务页使用default/background；不改变门禁、业务结构或80安全区。颜色跟随DS主题，无动画、无图片依赖、不拦截指针。

最终1868视口内容1440、三标题单行26高且间距均16、底部80；390无正文溢出、间距16/底部80。临时检查页跳到work后surface=default/header=background，错误日志0。两包构建、FW336源/46React/类型通过；DS65选定63过2失败，失败为两个未改动SectionHeader旧grid断言；它们不在S2选定测试范围内，不并入或冒称同一31项，单独保留。详细FW fw51-home-section-and-ambient.html/json/md。

## HR07更正：采用原页面安全区

2026-12-15。HR06误取3xl/default48，并非原DS页面安全区。ShellPageContainer早已有pb-6xl（默认80px），现ShellContentRegion safeBottom更正为max(var(--spacing-6xl), env(safe-area-inset-bottom, 0px))；ContentWidthContainer继续是唯一留白owner，页面不重复padding或添加footer。默认1579/768/390实际滚到底均测得80px。旧HR06证据保留历史，不视为最终规范。

业务双栏使用既有Grid与PanelCard，行内容使用FactList/PanelList/PanelItem/TableTitleCell；智能体推荐使用PanelCard/PanelList/AgentAvatar/Button。FW无新视觉CSS或组件，产品传业务数据与智能体。内部预览用户与运营metadata随HTML返回，避免额外流式元数据依赖；该配置不进入DS或产品库。

2026-12-15，HR06。首页常用操作及快捷入口复用现有SectionHeader、Grid、EntryCard和ViewLayout；FW只定义可选数据板块及导航回调，没有新增视觉组件或token。图标/文案/链接由产品传入，入口不推断后端权限。

ContentWidthContainer在gutter="page"时将safeBottom传给ShellContentRegion。内容区底部为max(var(--spacing-3xl), env(safe-area-inset-bottom, 0px))，默认密度48px，compact/comfortable遵循既有DS间距。inset=none/navigation不应用此安全区，普通检查器仍采用原留白。左右/顶部与1440可用内容宽不变；业务页不添加Footer。页面不得叠加一层底部padding。

选定UI布局/工作表面7项、系统宽度5项测试及两包构建通过。浏览器实际测量1579视口内容1440、768/390无正文溢出，滚动到底48px安全区。原DS既有31项失败保留，未宣称整体全绿。记录：FW fw49-home-links-safe-area.html/json/md，指南110-home-block-composition.md。
