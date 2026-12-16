# 首页概要统计配方

适用版本：**DS 18.0.0-rc.0**（manifest基线；本工作树增补尚未发布）。

## 文字跳转与统计层次（HR05）

2026-12-15。概要统计不再以右上角箭头作为跳转入口。MetricCard/MetricGrid 的 summary、strip 接受 href、linkTarget（value默认，或label）、onLinkClick；每项仅一个文字链接，悬停仅变色、无下划线，保留键盘焦点。图标仍仅由调用方传入，不自动添加图标或箭头。标签采用body-default，读数沿用display-xs（strip）及heading-xl（summary），数字与单位相邻。保留原开放边界和列分隔，无新增卡面。

loading隐藏链接、值、单位；FW同时处理无权和不可用。原action插槽保留用于显式附加动作，FW首页不再传箭头action。组合预览支持3/4项和标题/数字跳转位置。50项选定DS测试及两包构建通过；不等于DS整体既有31项失败已解决。证据见FW HR05 / fw48-metric-text-links。

## 当前开放统计条（HR04）

2026-12-15查证Figma模板文件`2dlR42seWXdkTOrbqOJqNj`的15:137工作一览（Frame/Home/Overview下）。原设计无填充、左右描边0，只有上下描边1px；左侧标题/说明，右侧三个等宽数字项各有左侧竖线。旧套件source/styles/frames.css的home-summary为对应实现。

MetricGrid新增`layout="strip"`、title、description：使用SectionHeader组成标题区，数字区支持3/4项等分，透明且无圆角/卡片表面/左右边框，仅上下线与列间线。MetricCard strip读数使用display-xs、附加单位，不重复每项说明；说明归左侧标题区。移动端标题在上，数字两列，不产生独立卡片。

FW WorkspaceMetrics默认采用strip；原summary独立卡片仍可选择。早先将贯通布局包在data Card的方案已由该开放配方替换。

2026-12-15。根据产品首页参考及“板块积木化、可选择组装”的要求，在既有MetricCard/MetricGrid上增加概要配方，不创建另一套统计卡。

`layout="summary"`使用小图标与标签、heading-xl重点读数、可选unit、description和标题行末action；复用Card的data表面、DS字族与间距。原default配方保持现有行为和heading-lg运营读数。

MetricGrid将layout和每项unit/action传到卡片；loading时去掉读数、单位、趋势、标签和动作，显示“—”。数字0和未知null的业务区分由FW WorkspaceMetrics统一处理。

DS仅拥有视觉。产品选择指标、口径、授权聚合与目的地；FW拥有独立统计板块及与Hero/最近工作的组合。没有将营收、商机、客户、新客等销售字段固化到DS。

MetricGrid预览已登记summary布局；相关MetricCard/MetricGrid测试共46项通过，包括新增概要单位、跳转和loading清除反例。design-ui及design-system构建通过。DS整体既有失败未宣称清零。

本轮FW指南：`D:/MyWebSite/vxture/vxture-framework/docs/40-implementation/110-home-block-composition.md`。本机组合预览：[首页](http://127.0.0.1:4117/frame/overview) · [独立板块组合](http://127.0.0.1:4117/components#home-blocks)。没有发布包或部署产品。
