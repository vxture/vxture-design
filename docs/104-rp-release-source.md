# RP02 · 当前候选源码与发布接续

适用版本：**DS 18.0.0-rc.0**。

2026-12-16，继续执行已批准的RP发布批次。发布候选从PR #165的当前head
6e234b00ea9d22b31b60f44667500132edef9fff建立独立工作区，包含已批准的DS累计
修改，不含任何层级的output、依赖目录或本机凭证。原开发工作区保留。

## 本次纳入

- tokens 6.1.0-rc.0、ui 15.0.0-rc.0、system 18.0.0-rc.0的不可变候选版本。
- 共享页面和面板基础件、资产归一、最新用户面板修正。用户身份区删除scope字段
  和租户切换渲染，恢复个人meta；紧凑租户入口属于独立ShellScopeButton。
- 单人维护发布规则：stonesmoker为维护者，main强制PR与CI，必需代码审查人数0；
  发布仍由package-release Environment要求该维护者人工审批，Agent不执行审批。
- 修复两份面板测试的类型标注和必需参数；品牌URL控制字符校验保留原拒绝范围，
  使用等价逐字符检查消除no-control-regex报错。
- output目录在任意层级均为本地产物，不纳入源码提交或包级lint。
- 审计发现GHSA-rfgr-cjwv-66j6，分别将semver 6/7约束到6.3.2/7.8.6，保留主版本。

## 验收边界

本地构建、类型、lint、格式、守卫、组件测试和依赖审计作为候选检查。
正式发布必须绑定PR合并后的精确main提交、当前CI、成功dry-run和不可变tarball。
旧FW80安装演练与旧CI不覆盖这些新源码；不得将本地pack视为registry发布。

DS当前远端main和Environment保护有效。FW私有仓保护仍受GitHub套餐限制，
不能用DS通过替代FW验收。RP02实际发布、RP03框架发布与RP04正式采用尚未关闭。
