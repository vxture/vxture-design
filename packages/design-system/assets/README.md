# Design assets

资源命名规范：[094 · 静态资源命名与单一来源](../../../docs/094-static-asset-naming.md)。结构化权威：manifest.json；旧→新路径：naming-migration.json。

- brand/platform：平台统一Ruyin图形与favicon，ShellPlatformBrand固定引用。
- brand/social：第三方品牌图形。
- identity/tenant：租户缺省透明Logo，tenantDefaultLogoSrc。
- identity/agent：AI静态/动态两份独立资源，AgentAvatar统一状态选择。
- markers/hot：唯一当前母本source.png与hot.png/@2x/@3x密度导出，HotFire。
- badges/levels：既有等级徽章图；等级含义由产品定义。
- examples：仅供开发示例，不是生产默认品牌。
- archive：历史图形，不进入运行默认兜底。
- 用户头像归design-ui/assets/identity/user/default.svg，AvatarSilhouette/UserAvatar渲染；颜色由DS avatar.css定义。

资源只接收平台共享身份/图形，不接收具体产品品牌。产品名称/Logo/地址由产品提供，ShellProductBrand锁定样式。不要复制data URL到业务代码；*-assets.ts为生成产物，不是母本。

统一生成入口：node packages/design-system/scripts/generate-shared-assets.mjs；用户头像由design-ui/scripts/generate-default-avatar.mjs生成。替换文件后生成并发布/消费同一包版本，不能宣称已部署产品会远端自动换图。

2026-12-09：已迁移当前资源命名，3组完全相同HOT密度副本经字节比较后去重。AI动画已按用户要求回归DS共享资源，取代旧文档“已迁出DS”记录。公开组件导出名保留；外部产品静态路径迁移待单列执行，未运行测试或浏览器检查。

统一命令为仓库根目录`pnpm assets:generate`，同时生成头像、共享资源导出和`catalog.generated.json`。正式两包资源目录当前28个文件；以生成目录中的分类与文件哈希定位母本，不以文件名相似度认定重复。manifest路径均相对owner包assets目录，不跨包猜测相对路径。
