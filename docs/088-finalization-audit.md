# DS 定稿审计

适用版本：**DS 18.0.0-rc.0**（manifest基线；本分支为未发布major候选）。日期：2026-12-08。批次RC01。

## 结论与状态

本轮目标是设计/API候选定稿和完整工程证据，不是合并、发布或产品升级。当前工程结果由PR165的RC01记录及其精确SHA/CI/下载产物决定；本文定义冻结范围，不用静态文档状态替代验收结果。历史18组优化和后续反馈映射见087；原AF03/AF06/PF08/PF09四主批次不因本轮减少。

## 审计范围与退出依据

| 范围      | 必须核对                                                      | 证据/处理                                                                     |
| --------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 来源/边界 | 所有预览条目和组件文件；上游与定制标签；DS/Framework唯一owner | coverage/provenance守卫；基础交互Base UI1.9.0；Calendar专业引擎保留           |
| API       | 客户端/服务端入口、删除/改名、受控语义                        | export快照、RSC实际import、类型、行为、真实tarball消费者                      |
| token     | 生成物同步、主题/密度/字号键集、工具类真实生成                | 完整guardrails与变异负例；本轮修浅色弱化文字对比度                            |
| 视觉      | 默认正文14、面板标题16、辅助12；图文/首尾列/图表/边线/方格    | 现有249矩阵保留；补Command/Accordion主内容，更新整体截图                      |
| 交互      | 日期草稿、键盘/焦点、菜单/选择/表单/禁用/异步                 | 现有行为与浏览器回归；新增Calendar实际跨月焦点回归                            |
| 无障碍    | 名称、角色、ARIA、实际前景/背景对比度                         | axe-core4.14.1全页明暗×390/853/1579及浮层；保留incomplete，负例证明扫描器有效 |
| 打包      | 构建顺序、正式安装形态、React/RSC边界                         | UI/system构建；Framework同DS pin七tarball摘要、隔离Next生产消费               |
| 工程/安全 | 全量类型/lint/format/tests/audit/Sonar                        | 同head CI；既有失败不抹除，不能借旧CI替新代码                                 |
| 文档      | 版本、迁移、当前状态、预览与遗留                              | README/CHANGELOG/使用规范/本表；历史记录保留并增加当前状态入口                |
| 本机资源  | 避免多构建/多浏览器，预览不换端口                             | 串行包构建；完整生产构建和矩阵远端；单轻量3060静态服务                        |

## 本轮确认的缺口与修正

1. Calendar自定义button遗漏上游DayButton的focused副作用，方向键只改逻辑状态、实际DOM焦点可能停住。改为复用上游DayButton，跨月左右键测试验证真实focus。
2. Command输入/选项/空态、Accordion正文仍用body-small，违反主内容角色。统一body-default；组名/快捷键继续辅助角色，不把所有文字抹平。
3. light muted-foreground为neutral500，在background和品牌微染背景出现4.34/3.87等低于4.5比例。改neutral600；content-tertiary同理。Banner描述不再叠opacity，Tabs未选文字用语义muted，已选工作区说明用primary-muted-foreground。
4. Slider外层aria-label未传到Base Thumb生成的实际range input。透传aria-label/labelledby至每个Thumb；多滑块不同名称场景仍由产品明确标注。
5. Shell资源Progress没有名称；AvatarFallback/账户徽章在无角色span上使用aria-label；BarChart把可交互子按钮置于role=img。分别补名称、img角色和group语义。预览示例补缺失名称，不在DS用业务默认名掩盖调用方漏传。
6. 用户明确决定删除FilterPanel及Trigger/count/type/预览/pending记录，推荐FilterPopover。需要延迟应用的多字段筛选由Framework基于Drawer与产品查询状态组合。旧七项行为测试随删除退役；现有FilterPopover交互测试保留，不把测试数减少冒充覆盖增加。
7. README旧版本/固定测试数量、迁移状态和更新日志遗漏本轮API变化；统一修正。06无障碍规范撤销“生成即保证所有AA”的过度承诺。

## 已授权的公开破坏面

| 旧入口/约定                                         | 候选入口/约定                                                                |
| --------------------------------------------------- | ---------------------------------------------------------------------------- |
| Radix asChild、事件/焦点/状态约定                   | Base UI render/nativeButton、事件详情和焦点生命周期；不留第二套公开交互实现  |
| 数据Combobox/Pagination                             | 组合式官方API；数据配方SearchSelect/DataPagination                           |
| InputGroup旧align                                   | inline-start/inline-end/block-start/block-end                                |
| LevelMarker                                         | 图片Avatar/Image/Fallback满铺；数字/文字Badge shape=circle；产品定义等级语义 |
| InputOTP size/variant                               | maxLength自动6位3–3/8位4–4；保留底层组合原语                                 |
| ViewModeSwitch appearance                           | joined唯一配方；SegmentedControl基础部件仍可用于偏好托盘                     |
| FilterPanel/Trigger/count与types                    | FilterPopover；批量草稿在Framework组合                                       |
| 五页面模板/固定HeaderTools/偏好持久化/SSR bootstrap | Framework对应公开入口；DS只负责可控视觉与通用交互                            |
| MetricCard/MetricGrid服务端导出                     | 客户端主入口；服务端子集不含Base Button依赖                                  |

UI/system必须major；tokens本轮仅现有token值修正，单独按patch候选评审，不预先写入发布版本。正式依赖未升级，不从旧manifest直接发布本分支。cmdk仍传递依赖Radix，CommandDialog只组合DS Base Dialog；不声称整棵依赖树零Radix。

## 设计冻结与发布的独立条件

工程可定稿：本表缺口修完、同head全量CI与新增验收通过、下载报告与截图审阅、Framework同pin打包通过、3060同产物复验。自动扫描不证明所有98个条目的全部交互、所有状态、所有浏览器或屏幕阅读器均无缺陷。

正式发布仍需：独立人工代码/视觉评审；Figma与产品接入等AF遗留验收；正式major版本准备PR与变更说明；合并后main同提交检查；受控发布与实际registry安装验收。现有发布工作流tag可触发真实发布，本轮不推tag、不代人批准。2026-12-08实际读取GitHub rules/branches/main、rulesets和environments：未返回生效main规则或发布环境保护规则。这是正式发布前的流程缺口；本轮不改仓库访问权限或推送发布tag，不用legacy protection404代替ruleset检查。

最新运行证据由PR165的RC01记录及忽略目录final-verification.json绑定精确SHA/CI/报告摘要。文档中保留早期失败与资源阻断作为历史；087及本表是当前审计入口。

## 验收工具与失败记录

首次RC01完整工程与原249矩阵通过，新增axe在组合页检出剩余头像角色、开关名称与Resizable的初始化状态。补头像fallback通用img语义和开关显式名称，页面验收增加真实交互的hydration握手；不通过跳过规则或排除节点消除问题。第二次工程/原矩阵通过，新增脚本误用隐藏表单input ID而被侧栏拦截；改为可访问角色操作。运行产物即使验收失败也保留供诊断，不把产物上传等同验收通过。所有98条目分别保存明暗截图，自动扫描保留incomplete供人工判断。

暗色续验：品牌蓝text400在neutral800卡片上仅约3.8，品牌文字改300；品牌muted-foreground改200，link同步300/hover200。填充色本身不变，图表读数改用primary-text而不是primary填充。选中工作区主名称用foreground，保留选中背景区分。CSS诊断注入仅用于定位，不计正式验收；正式退出仍须新源码构建及同SHA CI。

浮层续验发现cmdk listbox内的视觉分隔线暴露separator角色，不属于合法option/group子结构。CommandSeparator默认aria-hidden，只保留视觉与组标题语义；不排除axe规则。全部页面明暗诊断及196截图已生成，CSS诊断结果仅定位用，不作为源码产物已通过证据。

incomplete复核：修复Tooltip关闭后aria-describedby引用不存在节点，Portal保留隐藏描述并测试关闭不显示/引用可解；带aria-label的Badge给img语义。示例Switch的label包装改普通行并显式命名，避免非原生switch被隐式label双重解释。OTP原生透明输入层由可见slot呈现，颜色扫描不能独立判断；模态背景由Base焦点锁管理，须结合键盘循环和外部真实屏幕阅读器验收，不把incomplete删除或笼统标达标。

62ff9b5的浏览器生产验收（CI48043013435 preview-build）全部通过：既有249矩阵、新增14自动WCAG页面/浮层及196明暗条目截图。工程门禁两条旧测试要求Tooltip完全不在DOM，与永久隐藏描述引用契约冲突；改验隐藏不可见，同时保留hover展示和collapsed主标签卸载检查。本地两文件复验后再执行最终全量CI；本条不冒称最终新head已通过。

最终人工复核修正四种category chart布局的命名容器：共同root补group角色，避免裸div的aria-label只被部分辅助技术支持。图表12专项通过。Tooltip回归本地第一次因UI dist未刷新而失败，重建UI后142专项通过；不把陈旧产物下失败隐去。其余incomplete按实际透明输入/图表命中间距/模态焦点情境留待独立人验，不宣称全部WCAG人工条款已证。
