# VF01 控件与信息行一致性

适用版本：**DS 17.1.0**

状态：实现中，完整验证待同提交 CI 与产物核验；未发布。

## 范围

对应本轮12条反馈：Combobox选中/备选字号一致；周期提供散装与组合；DatePicker取消全宽并支持range/起止组合；InputGroup数字正文刻度；Field hint不撑高；Table/DataTable首尾token留白；Calendar与DatePicker职责说明；FactList/LabeledValue参照DetailList统一正文、对齐、可选icon；Drawer核验token；Popover起始对齐；高影响删除精确输入确认；DetailList作为信息行对照样板。

Calendar按shadcn目录属于组件，复杂内部不等于业务组合；门户仍放组合浏览分类，因为它包含导航/日期网格等子部件。基础日历仅一套，DatePicker复用它。保留展示分类与实现层级的区别，不复制实现。

DS只提供日期/周期交互、信息行视觉和输入确认机制；日期业务校验、周期查询、风险策略、工作区名称/code与服务端授权归Framework/产品。本轮无需新增平台端点或平台授权。

## 验证与剩余

新增区间与精确输入行为测试，浏览器覆盖三窗口/三密度/三字号并验证实际计算样式。保留既有完整CI。首次本机Vitest依赖仍为旧版，运行慢，不能以启动作为通过；最终以新锁同SHA CI为准。3060在验收产物通过后更新，端口不变。

本批剩余：最终CI、报告和截图核验、3060切换及review记录。历史主批次AF03/AF06/PF08/PF09仍4项；人工review/发布/产品接入未因此完成。
