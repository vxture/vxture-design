# 公共入口局部语气配方

适用版本：**DS 18.0.0-rc.0**（manifest基线；本工作树增补尚未发布）。

2026-12-15，HR23。视觉归DS，FW只声明位置和语气，不自写橙色或字重。

- `vx-entry-frame[data-tone="warning"]`：warning-border与border混合45%的细边，右上8%warning径向光晕，88%card语义底；不改变框体尺寸、页面背景、品牌色、按钮、图形或账号摘要。
- `vx-entry-eyebrow[data-tone="warning"]`：使用warning-text和title-default字重（默认600）；字号、字距仍由原文字配方提供，适配个人字号偏好。
- ADMIN使用既有StatusBadge tone=warning、icon=false，不另造Badge。

两配方在globals.css引入entry-surfaces.css，随src/styles打包，无新token及JS组件。warning以外不覆盖任何样式；主题跟随既有warning/card语义色。应用不得在根节点覆盖primary来实现运营色，否则按钮和页面背板也会被染色。

FW只在运营公共入口、门禁和共享恢复卡选择warning。用户侧继续brand；不在卡片内部恢复归属标签。运营上方文案为PRODUCT OPERATIONS，用户为YOUR WORK, CONNECTED。页面大背景和按钮配色不变。

现场浅色card416×560、eyebrow600/橙色、ADMIN浅橙底；按钮仍primary蓝、页面中性底。深色保持深底，局部暖色及橙色文字可见。单页390实测card279、无文档横向溢出。跨标签共享User Panel主题，检查后恢复原浅色。

FW类型/check/336源码通过。DS lint:design沿旧5错误（workspace动效2、头像生成色值2、尺度预算1），本次文件无新增报错，不能称DS全绿；旧31与另2结构断言不改变。本轮CSS-only不重复组件编译或全套DS矩阵；实际候选tarball核对新CSS及入口引入。记录由FW fw60-operations-entry-accents.json持有精确来源与产物hash，不代表发布或产品采用。
