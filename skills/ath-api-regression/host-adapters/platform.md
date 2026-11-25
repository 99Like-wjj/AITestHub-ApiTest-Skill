# 平台内置 AI 适配

平台的 `ath_skill_rules_read` 是当前任务固定发行版本的静态规则读取工具。先读取本 Skill 的 entry，再按工作读取 generation、native-api、maintenance-and-recovery 或 platform-debug；本节为 platform-adapter。目录可选、规则已固定、正文实际读到是不同事实，不能把未读取或 unavailable 说成已应用规则。

在平台内置 AI 中使用当前开放的 `ath_api_catalog`、`ath_api_automation` 和 `ath_api_runs`。独立接口目录与用例操作使用明确的项目级写入目标。关联需求时核对项目、需求 ID 和实际读取的当前资料快照。按宿主实际工具目录与会话访问模式办理，缺少工具时说明并保留可完成的草稿。

Markdown 来自本轮明确提交的文字、已验证上传后的可读内容或用户明确引用的当前有权资料。文件名、上传成功及摘要不等于正文已读。规则中的文件链接用于发现静态章节，不授予平台文件系统、Shell、任意网络、SQL或子代理能力；assets 下的合成例子不是实际目标，不是执行所需配置。

平台当前已接入的 Skill 目录决定可用性。用例设计 Skill 负责业务覆盖，本 Skill 负责可执行 API 内容的生成、细化和维护，调用权限与资格条件由平台统一校验。

写入前按宿主提供的可靠操作账本固定 commandId 与输入；只采用真实服务回执。工具已记录的待确认、失败或未知业务结果不能靠重新生成 ID 重发。接口调试与资格保存分别按用户明确要求办理。调试使用 `ath_api_runs/debug-start`；调试和清理由平台 Worker 执行，不从指引读取行为自动启动，不回放已发生或未知请求。
