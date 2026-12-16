# 默认身份素材统一修正

适用版本：**DS 18.0.0-rc.0**（manifest基线；本工作树增补尚未发布）。

本轮为源码修正和效果预览，用户要求确认效果后再统一验收；未执行测试、浏览器检查或 CI。

## 单一素材入口

- 用户默认头像：design-ui/assets/identity/user/default.svg，以规则圆形、圆头和圆角横条生成 default-avatar.generated.ts；AvatarSilhouette 为唯一渲染源。
- 头像颜色：design-system/src/styles/avatar.css，中性、品牌、信息、成功、警告、危险六档；在线默认浅品牌底，离线默认中性底。明暗模式复用 DS 语义色。
- 租户默认 Logo：design-system/assets/identity/tenant/default.png，由用户指定 JPG 去白底、去白边、裁剪为透明正方形。tenantDefaultLogoSrc 从该文件生成，替换文件并生成即可全局更新。

## 已梳理并修正的入口

- AvatarFallback 无内容时显示统一用户默认头像，不保留空白兜底。
- UserAvatar、独立/行内 UserIdentity、ShellUserMenu/Header、ShellUserPanel 与个人资料示例统一图形与在线/离线配色。
- ShellPanelHeader avatar 模式默认新头像；logo 模式未传图片时使用统一租户图。
- TenantIdentity 与 TenantIdentityInline 图片模式默认租户图，系统 icon 模式继续使用系统图标；上传图片失败时回退默认 Logo。
- DS 身份、管理/产品资源面板、二级租户面板、Framework 示例统一引用租户默认素材；用户实际上传图和 AI 专属头像保留。
- Avatar 示例移除文字缩写默认值，加入六档完整配色；图片标记示例移除数字兜底。
- Header 范围按钮继续系统 buildings 图标，产品品牌不冒充租户 Logo。

旧测试断言与自动验收脚本按用户要求留待效果确认后统一处理，不作为本轮已验收证据。

资源命名已统一，当前目录、母本、生成与迁移以[094](094-static-asset-naming.md)及assets/manifest.json为准。
