# VF01 控件与信息行一致性

适用版本：**DS 18.0.0-rc.0**

状态：VF01工程验证已完成，未发布。DS8a77783 / CI48002148046；Framework362e2ea / CI48002294412；722+364测试及27信息控件矩阵和既有回归通过，七tarball哈希核验，3060已切换。最终记录位于output/base-ui-migration/ci-48002148046/final-verification.json。

## 范围

对应本轮12条反馈：Combobox选中/备选字号一致；周期提供散装与组合；DatePicker取消全宽并支持range/起止组合；InputGroup数字正文刻度；Field hint不撑高；Table/DataTable首尾token留白；Calendar与DatePicker职责说明；FactList/LabeledValue参照DetailList统一正文、对齐、可选icon；Drawer核验token；Popover起始对齐；高影响删除精确输入确认；DetailList作为信息行对照样板。

Calendar按shadcn目录属于组件，复杂内部不等于业务组合；门户仍放组合浏览分类，因为它包含导航/日期网格等子部件。基础日历仅一套，DatePicker复用它。保留展示分类与实现层级的区别，不复制实现。

DS只提供日期/周期交互、信息行视觉和输入确认机制；日期业务校验、周期查询、风险策略、工作区名称/code与服务端授权归Framework/产品。本轮无需新增平台端点或平台授权。

## 验证与剩余

新增区间与精确输入行为测试，浏览器覆盖三窗口/三密度/三字号并验证实际计算样式。保留既有完整CI。首次本机Vitest依赖仍为旧版，运行慢，不能以启动作为通过；最终以新锁同SHA CI为准。3060在验收产物通过后更新，端口不变。

本批剩余：最终CI、报告和截图核验、3060切换及review记录。历史主批次AF03/AF06/PF08/PF09仍4项；人工review/发布/产品接入未因此完成。

## VF02 双月日期范围与组内描边

本轮针对后续两条反馈：range显示相邻双月，宽屏并排、窄屏纵排；弹层限定可用空间并允许内部纵向滚动，固定日期格。ButtonGroupText改为outline Button同一stroke-outline/background，字号/高度/留白取公共控件规格；size不泄漏到DOM。

验证计划：跨月选择与同日范围行为；三窗口/密度/字号下双月方向、日期格尺寸、弹层视口边界和按钮组实际计算描边/圆角/接缝一致性。最终须CI、产物下载核验、截图检查与原3060更新。本轮不发布、不改产品授权；历史四主批次仍未完成。

## VF03 默认值、建议值与金额主次

实现中：原生默认值直接提交；新增useInputSuggestion共享可控接纳机制，不改变Input/Base UI API，不建立第二份值。单行/输入组/多行示例支持右箭头或按钮接纳，并展示实际FormData。金额示例由placeholder0.00改真实defaultValue1280.00，单位改正文小档弱化。公开hook为新增能力，独立发布时属minor；本分支整体仍为未发布major候选，不在本轮发版。

Spinner已核对https://ui.shadcn.com/r/styles/base-vega/spinner.json，官方仍为图标animate-spin；按用户要求保持现状，无新变体。原始来源存output/base-ui-migration/vf03-official-spinner.json。

验证：新增默认FormData、右箭头/按钮、编辑、IME、修饰键、只读/禁用与宿主取消行为测试，既有27浏览器组合新增金额字号/颜色/实际值检查与三输入族提交验证。须完成最终同SHA CI、产物/截图核验、原3060切换与review记录。本轮剩验证与交付；历史主AF03/AF06/PF08/PF09仍4项。

## VF04 提示对齐与只读信息字号

实现中：Toast/Banner共享32px首行配方（图标/标题/操作/关闭），描述另行对齐到标题。Toast通过Base UI原生Action/actionProps接入宿主动作，保留播报和计时机制；Banner关闭改原生button+共享interactive/32px token以保持server-safe，不再负边距。只读FieldGroup标签和值统一body-default，通过颜色区分；表单label保持原样。

行业实读：Ant Design Descriptions样式https://raw.githubusercontent.com/ant-design/ant-design/master/components/descriptions/style/index.ts（label/content基础fontSize相同，labelColor弱化）；shadcn base-vega Alert https://ui.shadcn.com/r/styles/base-vega/alert.json（统一text-sm、title medium）。来源快照存output/base-ui-migration/*-vf04.txt。32px操作首行是本平台token约定，不冒称上游固定要求。

需验证：Toast真实动作/关闭回调；三窗口/密度/字号下提示首行几何、长标题/描述和按钮不重叠，只读上下/左右展示标签和值计算字号一致；既有完整回归。最终CI、证据截图、原3060更新与review记录待完成；人工发布与历史主AF03/AF06/PF08/PF09仍4项不变。
