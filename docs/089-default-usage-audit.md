# DS 预览默认规格审计

适用版本：**DS 18.0.0-rc.0**（未发布major候选）。日期：2026-12-08。批次DF01。

## 用户确认的口径

常规组合统一默认尺寸、字号和间距，保留outline/ghost/destructive等语义外观。用户随后要求：任何例外必须由用户确认审批。未经审批不能作为自动通过的豁免。E01/E03已在本聊天获得用户明确批准；E02撤销例外分类，不以行业习惯代替批准。

## 全量检查范围

扫描design-preview全部源码，以及design-ui和design-system全部组件源码；初始AST清点114个TSX文件、1567个组件使用点、207个显式size属性。覆盖atom/pattern全部98预览条目、controls规格验证页、color/icon/type资源页与门户自身偏好栏。AST逐项记录文件/行号/所属条目或函数/组件名/size/variant/className；未传size按组件API自身默认处理，不把不同组件的md/sm名称直接当像素比较。

默认规格不等于全部主按钮：语义variant保持。Icon的sm默认是16px，Spinner自身默认md是20px，DialogForm默认md指宽度512px；不能全局把字符串替成default导致API错误。数据的默认值也不是尺寸default。

## 已修正的非默认常规用法

| 位置                                   | 原用法                         | 修正                                                    |
| -------------------------------------- | ------------------------------ | ------------------------------------------------------- |
| FileTrigger多选示例                    | sm28px、小一号字               | default32px/body-default；文案不再称小档                |
| EditableRow内置修改/取消与示例重新认证 | Button sm28px、edit12px        | Button default32px、edit16px                            |
| PanelCard全部操作、两条记录标记        | Button/Badge sm                | 各自默认档32px/20px                                     |
| DataTable状态与操作模式切换            | SegmentedControl sm28px        | default32px                                             |
| SegmentedControl每页条数               | sm28px                         | default32px，更新说明                                   |
| 用户面板租户切换                       | icon-sm28px                    | icon-default32px，示例和组件实现同时修正                |
| 门户偏好栏                             | 标签12px、分段sm28px           | 主标签body-default14px、分段default32px                 |
| Spinner带播报文案                      | sm16px                         | 自身默认md20px                                          |
| 二次验证DialogForm                     | sm448px宽度                    | 自身默认md512px，删除示例覆盖                           |
| 正文身份引用                           | sm旧兼容参数（实际上继承正文） | 移除无效果覆盖，直接使用默认继承行为                    |
| 按钮与分段旧md别名                     | 与default同32px但名称易误读    | 常规调用统一default/icon-default；不改Icon等独立尺寸API |

## 审批与默认配方边界

### E01 规格验证与基础资源枚举（用户已批准）

仅明确展示规格时使用非默认档：Button全部尺寸/variant矩阵、Toggle全部尺寸、ToggleGroup尺寸矩阵、Badge/StatusBadge与circle尺寸枚举、Spinner尺寸枚举、AgentAvatar16/24/32尺寸、SectionHeader标题层级/Title三档、Container宽度档、DialogForm三档宽度、IconGallery尺寸与图标索引、controls页五档控件/徽章/多行输入及lg失效/只读/禁用验证。不会将这些枚举作为产品组合默认用法。已按批准统一标注“规格枚举”，并在DOM标记以便自动检查。

### E02 文字角色与图形角色（撤销例外分类，属于各组件自身默认）

正文/操作主信息默认14px；面板标题16px；结构标题、指标大数字使用其语义标题/display层级；辅助说明/时间/单位12px；徽章/快捷键独立注记尺度。行内普通icon默认16px，leading/status glyph按角色12/16px；Shell工具箱20px、身份/图片容器16/20/24/32/48px、指标图标24px、Calendar日期目标40px、OTP独立方格最大48px。这些必须核实为对应组件实现本身的默认配方，不是调用方覆盖。例如CardTitle、UserAvatar、Calendar、InputOTP默认不同于Button，不能把它们都比成32px。用户指出这一本质区别后，E02撤销例外分类，未推定为用户批准任何自定义覆盖。完整出现位置由AST清单及计算样式报告列出。

### E03 嵌入控件的局部目标（用户已批准）

InputGroupButton自身默认xs24px，Combobox的展开/清空/Chip移除按钮使用icon-xs24px，DataTable展开按钮24px，ShellUserMenu返回入口的关闭按钮24px；Calendar日期格40px（导航按钮保持默认32px）。它们嵌在已有控件/行内，强制所有内部按钮32px可能使输入组或表格行被撑高。用户已明确批准保留这四类嵌入控件，继续检查键盘与命中区。

## 退出与交付

全部常规使用点恢复组件默认规格；E01/E03记录用户批准，E02仅作为不同组件自身默认的解释，不构成豁免；所有保留枚举和角色例外在机器清单明确标注。全量来源/导出/类型/测试/质量/无障碍与现有浏览器矩阵重跑，并新增全98条目的默认使用记录，检查常规按钮/分段/输入的data-size和实际计算字号/高度。13/14px之类不得只读源码猜测。

预览继续原3060，最终使用同SHA通过CI产物；当前代码未验前不冒称预览已更新。Framework同DS候选pin复验，不改正式依赖，不合并发布。历史AF03/AF06/PF08/PF09四主批次不因DF01减少。

后续扩大几何检查：Avatar图片示例额外覆写到24px，现删除class覆盖恢复Avatar默认32px；四种图表布局额外plotHeight=large改回BarChart自身default；无行为差异的ShellPageContainer宽度覆盖删除。Card示例的透明度旧文案与当前扁平实现不一致，修正并把兼容surface枚举明确标注，避免把旧样式宣传成当前默认。

继续核对组合内部后追加修正：CategorySeriesPlot图例按钮、FilterPopover清空/确认按钮、MetricCard帮助按钮均恢复Button默认32px/body-default；搜索等待和启动屏Spinner删除调用覆盖，恢复Spinner自身20px默认。仅保留已批准E03的四类24px内嵌操作。自身默认不意味着可以在内部随意挑小一档；检查同时覆盖组合调用处和组合实现内的引用。

DF01首次CI48051161143完整工程与已执行浏览器矩阵通过，但Drawer几何断言将511.9999847与512做严格相等而失败；允许0.01px的浏览器亚像素误差，仍严格要求panel-md512。新增本地全路由检查首次遇示例嵌套main和基础资源区块混入98组件计数，改为顶层main就绪及atom/pattern单独98计数；最终实际6路由、102区块（98组件+4基础资源）通过，普通主控件非默认size为0。建议接纳箭头去掉32px覆盖，恢复InputGroupButton默认24px。最终同SHA全量CI与Framework pin续验后，方可报告预览更新。

## DF02 角色默认配方收敛（2026-12-08）

用户确认：全部按各组件特征定义默认大小；视觉配方属于Vxture DS，与shadcn/Base UI交互实现无关。需要新增例外必须先报告，不把内部实现任意覆盖解释为天然合理。

用户批准Title整体上移一档：默认字体偏好下sm/default/lg为14/16/18px；Heading default保持18px。Title三档分别随small/default/large字体偏好为12/14/16、14/16/18、16/18/20px。正文保持独立12/14/16px偏好刻度。面板、Card、Dialog、AlertDialog、Drawer的内容标题统一引用共享panelTitle默认配方（title-default），不再在调用处选title-lg来获得16px。结构Heading与大指标继续引用自己的职责配方。

共享textRoles统一panelTitle、description、label、value；Card/Empty/浮层标题与说明、Field说明、FactList/LabeledValue/DetailRow标签和值以及EditableRow辅助信息复用同一角色配方。PanelCard显式表达内容标题角色而非页面结构标题。Title大小升级不代表允许调用方额外覆盖。

OTP此前两个面板都用了6位，未实际展示8位面板，现改为6位/8位并排。两者使用相同Card容器最大宽度panel-sm448px、相同内边距；OTP输入默认填充内容区，6位3–3、8位4–4。单格最大48px，在窄空间按可用宽度等比缩小，8位不扩宽面板。新增27组视口/密度/字号验证两面板等宽、长度正确、格子为正方形。E01/E03审批保持，不增加例外。本条为实施设计，最终同SHA CI与预览另行核验。

## ID01 身份展示两模式重构（2026-12-08）

用户要求重新设计独立模式和嵌入行模式。统一底座Identity/IdentityMark，公开入口TenantIdentity、UserIdentity（独立）以及TenantIdentityInline、UserIdentityInline（正文嵌入）。移除TenantInfoSimple/UserInfoSimple/TenantInfoOneline/UserInfoOneline及旧size/phone/tenantId隐式语义参数；属于当前未发布major候选的破坏性API调整。Framework检索未发现旧API消费点，产品适配仍按正式发布迁移流程执行。

独立模式：用户和租户均48px头像/Logo、title-default16px名称、body-default14px辅助信息（用户随后明确批准）。辅助内容由secondary传入，DS不决定显示电话、租户编号或职位。图片填满头像框，组织方形圆角、用户圆形；缺图使用相同尺寸的默认图标/自定义fallback。布局按内容收宽，禁止父列把身份摘要拉成整行。href存在时整个身份块是详情链接，包含标识、名称及说明，hover/focus覆盖整体。

嵌入行模式：继承正文的字号/字重/行高；标识边长为1lh，满铺框内且不增加段落行高。用户和租户使用相同基线与间距配方。href存在时标识与名称整体链接并使用语义链接色/背景；无href仅展示。移除旧无效果sm/md参数，不给正文身份单独选尺寸。

现有27组presentation-feedback回归新增独立模式48px/内容宽度/默认标题与说明/整体链接测量，并保留嵌入模式实际头像边界、正文行高与字号继承检查。本次新增例外0，E01/E03审批范围不扩大。最终同SHA CI和预览证据另验；不宣称旧产物代表新API。

ID01来源核查：shadcn官方Avatar的Base UI实现采用AvatarImage aspect-square size-full object-cover，图片铺满是直接复用的基础行为；Avatar不规定旁侧姓名字号。官方Item示例名称/说明同用text-sm、通过字重颜色区分，是参考而非Vxture强制标准。用户最终明确选择独立身份名称Title default16px、说明正文default14px；嵌入继承正文，两种模式上传图片均满铺零padding，不再把默认fallback图形与上传图片的缩放混为一谈。官方源码：https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/bases/base/ui/avatar.tsx 与 https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/item.tsx 。

## AV01 头像资源唯一源与两种标识模式（2026-12-08）

用户提供D:/MyWebSite/vxture/vxture-design/avatar-default.svg作为默认用户头像；迁入design-ui/assets/avatar-default.svg，保留原文件不覆盖。仅清理Inkscape元数据并将固定色改成currentColor/主题背景描边；原路径与transform保留。default-avatar.generated.ts由SVG生成，不是第二份人工维护图形；design-ui构建校验两者一致。AvatarSilhouette/UserAvatar/Shell头像共用该图形，online=true品牌蓝，否则离线/未知中性灰；未从“有头像”推断在线，状态由宿主传入。图片分支继续object-cover、满铺零padding，不给用户上传图或AI图片染色。

用户随后指定小影源图D:/MyWebSite/vxture/vxture-design/packages/design-system/assets/icons/ai-agent.png，并删除不合格agent-32.png。已迁入本候选唯一维护源packages/design-system/assets/icons/ai-agent.png；AgentAvatar、ShellAgentButton和IdentityInfo预览统一引用agentAvatarSrc。design-system每次build自动从该源生成agent-assets.ts的便携资源，禁止手写另一份Base64。将来只替换该源文件并正常构建/更新包，各组件自动同步；已发布产品仍须更新所消费包版本，不伪称磁盘文件变化能热更新全部部署。旧默认GIF不再作为运行状态回退；若产品提供animatedSrc仍支持真实running且非reduced-motion时播放。

布局与标识来源正交：独立/嵌入行保持ID01规范；markMode=image是上传/默认Logo或Avatar，markMode=icon固定使用DS用户/组织图标。移除身份摘要的avatarFallback/logoFallback文字缩写接口，小影个性化模式显示指定机器人，系统图标模式显示用户图标。Stone使用新用户默认头像，不再使用蓝黄测试JPG。预览增加在线/离线默认头像并核对色差、SVG满框、用户/组织图标无文字缩写和图片满铺；27组presentation-feedback继续覆盖布局。E01/E03批准不扩大，新增例外0。

旧design-system/assets/icons/avatar-default.svg/png与agent/agent-32.png/gif及旧preview GIF退役，属于未发布major候选的资源/API清理。新用户SVG源的Openclipart public-domain元数据来源保留为注释。最终同SHA工程/浏览器/Framework/预览证据另行核验。

## SP01 面板消费身份默认配方与标准行（2026-12-08）

用户指出管理/产品组织头部仍是系统图标、用户头部字体未消费已定义身份默认、切换租户条目图标颜色/间距/尾标分叉，以及徽章组没有两端分布。修正源头：ShellPanelHeader与独立Identity共同复用IdentityCopy，名称Title default16px/说明Body default14px；meta多行、状态tag仍由面板槽提供，不复制另一套字号。新增lead=logo用于方形圆角租户Logo，头像/Logo满铺48px；个人保留圆形，系统icon模式仍显式选择。管理版/产品版头部及触发器、标准二级范围面板的组织行都接宿主Logo数据。

切换租户不再预览手写Button+两个Icon，改为标准ShellPanelRow作为ShellScopePanel唯一触发器；ShellPanelRow支持原生按钮属性及ref透传，因此Base UI trigger事件/ARIA/焦点归还共用，不另定义一套行样式。前导图标弱化色、px-sm、gap-md、默认行高与12px尾标均复用现有行实现。

账户徽章：前导行图标保留原列，后面的account-marker-slots作为独立组，justify-between+px-xs平均分布和对称内距；保持已批准默认24px徽章底座及16pxglyph，不引入未经批准的新尺寸。新增27组浏览器实测三面板标题/说明一致、两组织Logo加载满铺、标准切换行尺寸/颜色一致、徽章相邻空隙与左右边距一致。最终同SHA工程/预览/Framework证据另行核验；新增例外0。

## IT01 身份名称截断与全称提示（2026-12-09）

用户要求身份title过长时单行省略并悬停显示全称。IdentityCopy共同底座改为min-w-0/flex-1/truncate，完整字符串或数字通过原生title提供悬停全称；DOM文字保持完整，不裁剪可访问名称。标题右侧认证/租户类型槽独立shrink-0，不挤压或覆盖。独立User/TenantIdentity、ShellPanelHeader和Scope二级面板一起消费，未另设字号/宽度例外。已有27组浏览器矩阵增加临时长名称测量，检查单行省略、完整title、字高不增长及徽章不重叠。新增例外0；最终同SHA证据另验。

## BI01 账户徽章使用满铺图片（2026-12-09）

用户要求账户标识后面的多枚徽章作为图片展示，并放大以减少稀疏感。ShellPanelSlot 改为 src/label/earned 数据，不再接收 icon；不同类型、等级图片由宿主指定，DS 不建立五级映射。ShellPanelSlots 自身默认图片框由24px改为32px，使用现有 media-xs 尺度，零padding、object-cover、无圆形遮罩和着色圆底；图片自行决定轮廓。前导行icon保持原列、原尺寸，与图片组分离。earned缺省为true，false仅弱化原图；加载失败和缺失位置同尺寸占位。保留4/5个位置与组内两端对齐，预览以已有SVG等级资源演示自定义图片，不恢复LevelMarker组件或固定等级规则。更新PNG/JPG/SVG数据入口测试及27组浏览器图片加载/满铺/32px/无icon/间距验收。该变化是用户要求的组件默认重定义，不是调用方尺寸例外；新增例外0。最终同SHA工程和预览证据另验。

BI01实测修正：初稿40px在默认及宽松密度的320px面板中无法保持5枚同排且留出对称内距。采用32px媒体默认，而不是缩小内嵌图形；相较原16pxglyph，图像展示面积增至4倍。组内使用justify-between/px-2xs（不设最小gap），仍随密度偏好缩放。初稿失败证据保留，不扩大整个账户面板宽度。

BI01用户补充：徽章组件及失败/空位占位均不画边框，装饰边线完全由源图片提供。空位仅使用同尺寸浅色背景。

BI01宽松密度复核：移除图片之间强制最小gap，仅用justify-between分配剩余空间，避免190px可用宽度下5×32px加密度留白超宽；两侧保留相同px-2xs。

## HL01 标题族统一左右分栏（2026-12-09）

用户要求1–4级标题及有描述/无描述/无图标三个示例统一布局与操作区。ViewHeader与SectionHeader改为共同HeaderContent私有底座：外层先分左侧内容与右侧操作，左侧内部再排装饰图标与标题/描述，右侧始终与左侧内容底部对齐；窄屏操作换行并靠右。描述不再跨外层grid独立占行，不再按是否有描述切换操作区对齐规则。标题family/level、默认图标尺寸及文字配方保持组件自身定义，无调用方尺寸例外。补齐二级、四级预览的操作按钮与竖三点入口；七个示例纳入54组组合验收，检查左右列不重叠、宽屏底部对齐、窄屏操作位于内容下方。新增例外0。最终同SHA构建和预览证据另验。

## FC01 Framework消费标准配方（2026-12-09）

Framework展示站验证发现自建Launcher与Header视觉覆盖未消费DS标准。Framework迁用ShellHeader/ShellLauncher/ShellResourceMenu默认组件，DS资源面板在resources为空时不输出空资源Section，允许宿主在summary提供unknown/unlimited等受控资源状态；避免空段留白，新增回归验证。无字号/图标/宽度例外。最终构建与Framework交互证据另验。

## BA01 徽章独占行（2026-12-09）

按用户批注，ShellPanelSlots 删除 lead/leadIcon 与引导占位列。图片徽章独占整行、两端均分，左右只使用与其他 ShellPanel 条目一致的 ROW_INSET；不增加额外内层 padding。保留 32px 满铺图片、无边框和五个稳定位置。预览与 Framework 消费一起移除旧参数，几何验收增加无前导列、整行对称留白断言。此为默认组件修正，无新增尺寸例外。

## 2026-12-10：三档默认尺寸收敛

用户批准Header/紧凑工具栏32/32、32/24、32/16三档，取代此前Shell工具20px描述。AI默认32px；Logo/Launcher/更多操作24px图形；普通图标按钮16px。独立身份摘要保持48px头像和Title default16px名称，说明由此前Body default14px改为Body small12px；共享IdentityCopy同步ShellPanel身份头部。完整规则见包内02-visual-spec末节。现阶段仅实施源代码与文档修正，按用户要求未执行测试、类型检查或浏览器验收；历史验收记录不代表本轮结果。
