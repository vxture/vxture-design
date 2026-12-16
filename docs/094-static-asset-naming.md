# 静态资源命名与单一来源

适用版本：**DS 18.0.0-rc.0**（manifest基线；本工作树增补尚未发布）。

2026-12-09。用户要求系统清理资源冲突与冗余，并统一命名。本轮为源文件整理与引用迁移，未运行测试、浏览器或CI。

## 命名规则

资源ID使用稳定语义点号，如`identity.agent.default`；文件采用`类别/对象/用途[-状态][@密度].扩展名`。目录、文件均英文小写kebab-case；扩展名小写。目录已表达对象时不再重复堆叠`icon/logo/image`。不使用下载文件名、日期、final/new/V或随机编号表示当前版本。

| 类别         | 当前母本或入口                                           | 消费方式                                                                  |
| ------------ | -------------------------------------------------------- | ------------------------------------------------------------------------- |
| 平台品牌     | design-system/assets/brand/platform/ruyin-mark.svg       | ShellPlatformBrand固定Ruyin名称/图形/平台地址；ShellBrandIdentity组合产品 |
| 产品品牌     | 产品自己提供名称/Logo/目标地址                           | ShellProductBrand统一字体、颜色、尺寸、间距；不向产品暴露样式变体         |
| 用户默认头像 | design-ui/assets/identity/user/default.svg               | AvatarSilhouette/UserAvatar，运行配色在DS avatar.css                      |
| 租户默认Logo | design-system/assets/identity/tenant/default.png         | tenantDefaultLogoSrc；业务上传Logo优先                                    |
| AI静态       | design-system/assets/identity/agent/default-static.png   | AgentAvatar与agentStaticSrc                                               |
| AI动态       | design-system/assets/identity/agent/default-animated.gif | header/working请求动画，终态/减弱动态用静态                               |
| HOT          | design-system/assets/markers/hot/source.png              | hot.png/@2x/@3x生成便携入口，HotFire逻辑尺寸不随密度改变                  |
| 等级徽章图   | design-system/assets/badges/levels/level-01.svg等        | 01–05表示既有等级序列，不是设计稿版本；等级语义由产品定义                 |
| 社交品牌     | design-system/assets/brand/social/{brand}-mark.svg       | 各品牌独立母本，不混入平台品牌                                            |
| 示例产品图   | design-system/assets/examples/product-mark.png           | 仅示例，不作为正式产品缺省身份                                            |
| 历史图形     | design-system/assets/archive/{类别}/...-v1.*             | 不参与运行默认引用；历史版本不得与当前母本并列命名default                 |

`static/animated`是不同语义，不是尺寸。密度仅用`@2x/@3x`，1x不加后缀。在线/离线是同一用户头像的配色状态；`default-online.svg`等只是导出图，运行时仍用同一几何和DS颜色，不建立第二套默认头像。SVG优先规则几何，PNG用于用户指定位图与透明图，GIF用于已有动画；不为统一扩展名破坏图形或动画。

## 清单与生成

`assets/manifest.json` v2登记平台品牌、身份图、HOT、社交品牌、等级图、示例及归档。`assets/naming-migration.json`记录旧路径→新路径及本轮消费引用迁移。

DS统一生成入口为`packages/design-system/scripts/generate-shared-assets.mjs`，原`generate-agent-assets.mjs`只保留兼容转发，不再维护另一份逻辑。用户头像仍由所属design-ui的generate-default-avatar.mjs从唯一SVG生成。`*-assets.ts`与default-avatar.generated.ts是生成产物，不是可手工替换的母本。

公开组件/导出名保留，维护中的DS与Framework源码引用已迁移；原正式发布包不改写。本轮移除3组字节完全相同的HOT-raised密度副本，保留前一图形母本于archive。当前资源目录剩30张图片；不以文件同名或视觉相似推断完全重复。

外部产品旧静态URL与已发布包的全量迁移尚未执行，不能宣称所有产品已采用新路径。后续应用通过组件/便携导出使用共享默认图；必须自托管时按manifest生成部署产物，禁止手工创建另一份“默认”。替换母本并生成后，同一源码/包版本消费者统一生效；已部署产品仍需采用新包/发布，不会被远端静默改写。

## 可重复生成与盘点收口

仓库统一命令`pnpm assets:generate`：按design-ui头像→design-system共享导出→文件目录顺序生成。兼容入口仍可用，运行时公开导出名不变。`scripts/catalog-assets.mjs`只读取manifest和两个正式素材目录，生成`assets/catalog.generated.json`，记录owner、资源ID、master/状态/密度/export-only/archive用途、字节数、SHA256及同内容分组。它是目录产物，不是测试或运行验证报告。

当前正式DS资源根（design-system/assets和design-ui/assets）为28个文件，生成目录没有字节相同分组；此前“30张”是迁移过程的扩展目录快照，不作为正式资源规模。design-preview的marker-example.png为展示自有示例，不进入共享母本目录。历史盘点记录不回写伪造成最新结果。

manifest所有路径按owner包的assets目录解析，默认owner=design-system；用户头像owner=design-ui，避免出现从design-system错误解析兄弟包的相对路径。生成的TypeScript、目录JSON和部署public副本均不是另一份母本。

维护源码本轮未再发现旧母本路径；历史审计/已发布产物仍可保留旧名称以追溯，不能全仓替换后冒称历史曾使用新路径。其他产品及旧发布包未纳入本次迁移。没有运行类型检查、测试、浏览器、平台调用或CI。

## Header品牌规格统一（2026-12-10）

用户明确所有Header两类品牌组件统一32px容器、24px图形。ShellPlatformBrand/ShellProductBrand/ShellBrandIdentity与旧ShellBrand的默认图片样式均在DS brand.css统一，图形contain且无padding，垂直居中；不修改素材母本。Framework登录后ProductShell也改用ShellProductBrand，公开入口继续ShellBrandIdentity；DS预览加入双品牌默认示例。正式产品已发布包及外部产品部署不在本轮替换范围，需后续采用新版包才能生效。无测试/浏览器检查。
