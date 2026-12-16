# DS 系统性体验收口清单

适用版本：**DS 18.0.0-rc.0**（未发布major候选）

日期：2026-12-08。批次SX01。状态：SX01、DR01、SR01工程验收已通过；后续定稿审计见088，本文件不能当作全部DS完成证明。当前master遗留AF03/AF06/PF08/PF09仍4项；人工review/发布/产品接入独立。

## 纠偏与退出标准

前几轮局部验收不能证明全局一致；尤其VF04保留编辑label小字号，与用户期待不一致，本轮撤销该例外。先定义角色、再扫描所有预览条目与公用实现；辅助文字有依据才保留。禁止用全局CSS覆盖把标题/辅助/徽章都抹成同一尺寸。

默认正文14px（small12/default14/large16），编辑和只读Field标签/值、Table/DataTable主信息、默认按钮/选择/筛选均同一body-default；输入手机防缩放下限16px是浏览器例外。面板标题title-default（默认16），正文body-default（默认14），辅助说明body-small（默认12），徽章/快捷键保留各自语义刻度。字族沿用DS语义token。不把小字辅助当成未统一，也不把主内容误降为辅助。

退出：所有当前12条对应测试；原子+组合全部门户条目清点、角色字号快照；全量工程checks、同SHA浏览器3窗口×3密度×3字号、报告与截图审阅；3060同CI产物、HTTP/静态资源；Framework同DS pin七tarball验证；PR记录与本地远端一致。不要求每条辅助文字都和正文同大；例外需明确语义。

## 前序优化总清单

| 组            | 范围            | 已实施内容                                                                        | 本轮再验重点                               |
| ------------- | --------------- | --------------------------------------------------------------------------------- | ------------------------------------------ |
| 01 基座与边界 | BM / AF         | Base UI统一、shadcn API、Radix直接依赖迁移、DS与Framework职责分离                 | 完整编译、RSC边界、包消费者；不是已发布    |
| 02 来源与分类 | 084/085         | origin错误标签、组件来源/适配说明、Calendar与DatePicker唯一实现                   | 所有预览entry/覆盖守卫                     |
| 03 字体体系   | Typography      | body/title同档、heading四档、字族、三档字号偏好                                   | 全部主信息角色同token；标签全局本轮纠偏    |
| 04 视觉基础   | Border/Card     | 扁平Card、描边语义token、多主题、LevelMarker改Avatar/Badge                        | 不恢复旧材质；线宽/圆角一致                |
| 05 按钮选择组 | SC/VF           | Segmented圆角/衔接直角、正方图标按钮、Toggle排版                                  | 字号统一；ButtonGroup单线接缝              |
| 06 表格       | DataTable/Table | 序号/选择融合、hover/选中显示、行点击、全选显隐、64/128px列、竖三点、首尾留白     | Table/DataTable正文14，数字列/选择回归     |
| 07 菜单       | MN              | icon/name/外链/子菜单、组分隔、弱化组名、危险确认、Framework常用动作词典          | 键盘、焦点、链接/危险动作                  |
| 08 日期/输入  | VF01/02         | DatePicker内容宽、双月区间、起止组合、Calendar40px、手机响应式                    | 日期格/跨月/同日、双月方向                 |
| 09 字段与事实 | VF01/04         | FactList同字号/图标/列对齐、LabeledValue、Field上下/左右                          | 编辑与只读全部FieldLabel统一               |
| 10 验证码     | SC/VF           | 方格不拉宽、3–3连字符、display数字/光标、两个面板内容对齐                         | 标题16、方格与触发器可读                   |
| 11 默认与建议 | VF03            | 原生默认直接提交、建议ArrowRight/按钮接纳、IME/修饰键/不覆盖已有值                | 三输入族FormData、金额主次                 |
| 12 指标与图表 | SC/feedback     | 大数字/趋势底对齐、icon布局、donut放大紧凑图例、hover仅当前行无跳动、未知不伪造0  | 旧矩阵全部保留                             |
| 13 提示反馈   | VF04            | Toast/Banner32px首行、图标/标题/动作/关闭、独立描述、窄屏描述全宽                 | 3尺寸/3密度/3字号、不重叠、RSC             |
| 14 身份引用   | feedback        | 独立Tenant/User inline、行高不撑高、整体链接、头像满铺、compact48px               | Tenant个性化logo、User已有avatar、fallback |
| 15 Shell面板  | feedback        | 单一切换面板、管理/产品资源面板、资源/账单描述、三插槽、用户电话/租户行、徽章占位 | 状态行默认icon、组头呼吸间距               |
| 16 Shell工具  | feedback        | 共享toolbar、32按钮/20icon、主题语言、8px在线点、G模式/替换槽                     | 整组hover可见、launcher20、宽度语义        |
| 17 偏好预览   | SC              | 右上偏好、主题/密度/字号、宽度档                                                  | 各偏好下计算样式及角色一致                 |
| 18 加载       | VF03            | Spinner核对官方，用户要求保持，不造新样式                                         | 确认未改，无额外动画                       |

## 本次12条反馈逐项映射

| ID  | 用户反馈                     | 修正或明确规则                                                                   | 验证                                  |
| --- | ---------------------------- | -------------------------------------------------------------------------------- | ------------------------------------- |
| C01 | CtrlK缺连接符                | 显示Ctrl + K（Mac修饰符仍识别），真实快捷键不改                                  | 文本/快捷键既有测试                   |
| C02 | 工具组hover丢失              | 共用shellToolGroup加稳定4px内距，让底色在按钮外可见                              | 两种toolbar逐个hover计算色与留白      |
| C03 | 用户面板租户行不要logo       | scope.kind仅organization/personal默认icon；保留名称/切换                         | 图片不渲染、图标存在、切换仍生效      |
| C04 | 正文tenant/user独立+个性logo | 现有两独立组件保留；Tenant增加logoSrc/Alt/Fallback、kind，User已有avatarSrc      | 图片成功/失败fallback、整体链接与行高 |
| C05 | 租户组头与选项拥挤           | 统一scope-group header/options gap-sm，组间原分隔保留                            | 各密度间距计算值                      |
| C06 | launcher icon小              | ShellIconButton明确size-icon-md20px，避免Button默认svg规则覆盖                   | launcher20/target32                   |
| C07 | 内容宽度图标歧义             | 增加Phosphor ArrowsHorizontal映射，宽度行使用                                    | 图标字典与语义断言                    |
| C08 | 筛选字体不一致               | 删除FilterBar隐式缩小；默认controlContent/Value统一body-default，选项同档        | 搜索/选择/更多筛选默认字号相等        |
| C09 | Table主信息14px?             | 改Table/DataTable主内容body-default，默认14                                      | 三档12/14/16实际fontSize              |
| C10 | 验证面板/弹层字体            | CardTitle与Dialog/Drawer标题title-default默认16；panel基底body-default14；辅助12 | 所有面板/标题角色快照                 |
| C11 | 横向Field未统一              | FieldLabel不再按display/form分字号，全部body-default                             | 所有Field标签与控件/值计算字号        |
| C12 | 编辑Field还小                | 同C11，全局Label/FieldLabel统一，muted保留                                       | required/hint/横向/混排/输入手机例外  |

## 例外与边界

允许辅助说明body-small、徽章label-small、快捷键code、金额单位body-small、微型徽章文字；必须明确角色。标题按层级；不要求标题与正文完全同大小。small/xs控件是显式紧凑规格，不在默认筛选偷偷降字号。手机输入防缩放下限16。品牌字体与display数字不属于正文比较。

DS只负责展示和可控交互；个性化图片/默认icon来源与身份、路由、权限仍由产品提供，DS fallback不形成身份事实。用户面板scope状态行用默认kind图标，不影响正文身份组件或面板头像。无凭证/平台授权变更。

## DR01 后续日期交互修正

双月非本月日期重复属于视觉/交互设计缺口：改为隐藏非本月格内容，不重复着色；保留网格与40px目标。range使用草稿+显式放弃/确认，onValueChange仅确认后触发；关闭/取消不影响宿主实际值。原SX01工程结果不冒充本次新交互已验，DR01需同SHA CI、浏览器取消/确认/跨月/重复日期检查及3060更新。历史四主批次和人工发布门禁不变。

## SR01 精简组件选择与补全设计判据

OTP仅一个产品配方：maxLength=6/8自动3–3/4–4，独立方格最大48px，按可用空间等比缩小；删除md/lg和joined/separate公开样式轴与无计划示例，保留上游底层Group/Slot/Separator作内部/高级组合。页面与验证面板均直接使用同一InputOTP，不再手拼分组。ViewModeSwitch只保留joined，不再让产品选择重复外观；SegmentedControl基础部件仍支持行业常见的圆角托盘（偏好设置等），不要求所有基础原语只剩一种形状。

Calendar移到基础组件浏览，保留react-day-picker日期网格/导航/键盘/单日和区间引擎；DatePicker负责触发/弹层/草稿确认。嵌入日期面板可直接使用Calendar，不删除共用引擎或复制它。ActionButton主示例从sm改为default（表格/页面直接动作14px），独立尺寸枚举只放基础Button规格区。INV-0301是正文标识而非heading/title，Table主信息14px。Breadcrumb主导航14px，链接/当前项/分隔符均inline-flex居中，修正inline SVG基线影响；不强制引入40px空白行。Drawer默认明确panel-md512px，sm448/lg672为token选项，窄屏max-width100%；旧默认w-full/max672不是行业固定值。

与DR01同次完整验收：日期取消确认、不重复日期、OTP自动分组/输入/粘贴/清空、面包屑中心对齐、ActionButton和表格14、验证标题16、Drawer512及响应式。所有检查进入同SHA CI，不将前次通过直接套用新API。移除样式轴是已授权未发布major候选的破坏变更；正式registry依赖不升级。
