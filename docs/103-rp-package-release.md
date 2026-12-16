# RP02 · DS不可变包发布准备

审批前后都使用工作流自带的短期令牌读取提交检查结果，两个任务显式声明
`checks: read`。个人审计凭证仍使用原定的仓库只读权限。

2026-12-16实测：PR165已在精确提交CI和Sonar通过后正常合并为dd0df48，main CI49784307141通过。正式dry-run49785405147在读取main保护时收到403；默认GITHUB_TOKEN没有Administration read，不能用本机owner读取成功替代工作流权限。

发布工作流使用独立的仓库secret `DS_RELEASE_AUDIT_TOKEN`只做核验。由owner创建仅限`vxture/vxture-design`的fine-grained只读凭证：Administration、Actions、Contents、Pull requests均Read，Metadata默认Read。不要授予Packages write、Contents write、Administration write或其他仓访问。通过仓库Settings → Secrets and variables → Actions配置，不在聊天或源码中传递凭证。实际发包继续只用审批后job的GITHUB_TOKEN packages:write，两种用途分离。凭证不存在或API拒绝时必须失败，禁止跳过保护检查或回落为本机owner凭证。

适用版本：**DS 18.0.0-rc.0**（当前manifest基线，本工作树是未发布major候选）。

2026-12-16，owner批准RP01–RP04。上游依据：平台 `product_260` §12，RC工程验收与稳定模板验收分开，但保留两通道独立审查、当前CI和发布环境审批。

## 当前事实与版本判断

registry实际查询返回latest=17.1.0。本工作树的UI/system包含Base UI迁移、旧API/资源移除，CHANGELOG已记录major候选；新增MetricSummary、ShellPanel/Brand、HeroBanner等公开API不能伪装为已发布17.1.0的一部分。

2026-12-16续批已将源码manifest候选登记为tokens **6.1.0-rc.0**、ui **15.0.0-rc.0**、system **18.0.0-rc.0**：tokens增加table-inset及语义值修正，ui/system按既有Unreleased major变更定级。实际读取三包registry版本清单确认未列出这些候选，再登记源码、CHANGELOG、41份版本声明及安装表；冻结安装通过。该变更仍须干净发布分支PR和最终registry不可覆盖复核，未批准发布、未上传包；6.0.0/14.1.0/17.1.0作为历史记录保留。

公开导出快照登记本轮明确的API候选，不代表人工release approval。保留首轮guardrails失败日志（新增API尚未登记，且并发观察到dist缺失）；在完整构建后更新当前入口快照，再串行复验，不能以非strict跳过产物缺失充当通过。

## 实现

新的发布流程仅显式workflow_dispatch，选择rc/stable和all/ui-system/system依赖完整选择集，不再以推tag自动发布。prepare仅contents/pull-requests读权限，按完整检查链构建、测试并生成不可变tarball及manifest；prepare不会持有packages:write。

publish单独运行，在package-release人工审批后验证同main提交、当前CI与独立PR review，要求先前成功dry-run的run-id。按channel/selection/SHA下载当次产物，不重新构建。整个集合先校验文件hash、版本、exports、依赖和payload路径，再检查所有目标版本均不存在；E401/E403/网络错误不能当E404，已有版本不能跳过或覆盖。

源码仓公开不代表产品凭证公开；包的访问控制继续由GitHub Packages授权。没有改仓库可见性，没有新增token，也没有发布权限写入。

## 尚未完成

首批只读复核时DS main protected=false、无审批环境。续批owner明确批准single-maintainer：唯一维护者stonesmoker/163819449，main要求PR、quality-gate/preview-build且strict、review人数0、管理员受保护；package-release仅该账号人工审批、允许审批自己发起的发布且禁止admin bypass。2026-12-16已实际配置main与环境，重新读取结果经发布检查器验证通过。Agent没有执行任何发布审批。平台依据product_260 §12.1，此项覆盖本页历史独立审查要求。

当前仍须合入受审源码/版本变更，取得同SHA CI/dry-run与最终registry不可覆盖检查，再由owner人工批准具体产物。FW私有仓main/Environment实际写入仍403/422，不能借DS成功推断FW已具备保护。

版本包发布和vxtpl真实registry安装仍开放。本批工程验证与源码/产物摘要统一记录于Framework FW79和vxtpl RP批次清单；未发布、未合并，不能关闭RP02退出条件。
