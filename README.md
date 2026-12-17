# AITestHub API 回归 Skill

[English](README.en.md) · [AITestHub 平台](https://github.com/99Like-wjj/AITestHub) · [Skill 使用入口](skills/ath-api-regression/SKILL.md)

**[下载 ath-api-regression 0.1.9 正式版](https://github.com/99Like-wjj/AITestHub-ApiTest-Skill/releases/download/v0.1.9/ath-api-regression-0.1.9.zip)** · [校验文件](https://github.com/99Like-wjj/AITestHub-ApiTest-Skill/releases/tag/v0.1.9)

将 ZIP 解压到宿主的 Skill 目录，保留完整的 `ath-api-regression` 文件夹，重新打开会话。用平台接口目录编写请求、提取值和断言，调试及回归由平台执行。

`ath-api-regression` 用项目接口定义和已读的接口文档编写平台原生用例。AI 可以整理接口目录、生成请求链、提取变量、写断言，并在接口变更时修订原用例。测试人员在平台上调试用例修订，决定哪一版进入回归计划。

<a id="quick-start"></a>

## 从一份接口说明开始

仓库自带一份合成订单接口说明和对应的可读用例。订单详情查询只有一个请求，已经足够说明为什么只检查 `HTTP 200` 会漏掉业务错误。还要核对返回的编号属于本次查询，状态符合文档约定。[接口说明](skills/ath-api-regression/assets/synthetic-api.md) · [原生用例 JSON](skills/ath-api-regression/assets/synthetic-api-content.json)

> 用 `ath-api-regression` 把这份订单接口说明整理为独立用例草稿。列出输入、请求、字段断言和没写明的预期，这一轮只保存草稿。

已有多个相关接口时，可以建一个项目场景。下图是另一个合成例子。第一步查订单并提取支付编号，第二步引用该编号查询支付记录。用例可选配多组数据行，在同一环境逐行检查。

下图由 Ego 在 AITestHub 0.1.19 实际页面截取，使用公开演示数据。

![接口用例构建中的请求步骤和断言](docs/readme/api-regression.png)

<a id="hosts"></a>

## 从草稿到可回归修订

| 阶段           | 实际发生的事                                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 维护目录和用例 | AI 从授权的接口修订或已读取文档起草请求、变量、预期和清理方式。单接口用例可独立维护，多请求业务流程归入场景。关联需求时记录具体版本和依据。 |
| 调试候选内容   | 用户明确要求调试后，平台 Worker 在所选环境发送请求、运行断言并处理配置的清理。按步骤读取请求、响应、提取和断言轨迹，查出失败来自哪一项。    |
| 保存回归资格   | 在项目认可的环境完成完整调试，实际断言和所需清理通过后，可按用户要求保存该用例修订的回归资格。新草稿可与原有合格修订并存。                  |
| 手动或定时运行 | 平台启动 API 计划时读取当时有资格的修订，并冻结本轮输入、环境与执行记录。                                                                   |

外部 AI 使用宿主已配置的官方 MCP，平台 AI 使用随平台发布的版本化规则和业务工具。请求、脚本和清理在平台 Worker 上执行。资料缺失时，在草稿中记下缺口。需要从需求设计业务覆盖时，可先使用用例设计 Skill。[平台适配](skills/ath-api-regression/host-adapters/platform.md) · [平台调试与资格条件](skills/ath-api-regression/references/platform-debug.md) · [用例设计](https://github.com/99Like-wjj/AITestHub-CaseDesign-Skill) · [API Worker](https://github.com/99Like-wjj/AITestHub/tree/main/apps/api-worker) · [官方 MCP 客户端](https://github.com/99Like-wjj/AITestHub/blob/main/tooling/local-client/README.md)

<a id="maintenance"></a>

## 规则、版本和源码验证

这个 Skill 独立分发指令、平台适配和合成样例。正式发行版本为 `0.1.9`，宿主实际采用的版本由安装包或平台静态导出决定。早期合成样例的本地 Docker 验证覆盖草稿创建、读取、修订与旧基准拒绝。[源码清单](skills/ath-api-regression/manifest.json) · [分发清单校验](scripts/skill-source.mjs)

用 [package.json](package.json) 锁定的 Node.js、pnpm 和带标准库 ZIP 支持的 Python 3 运行维护命令。

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm quality:check
pnpm build
pnpm package:check
```

归档包含规则、适配、版本与文件清单和 MIT 声明。已有归档的字节受到保护，冻结的 `0.1.0` 归档独立保留。真实资料、配置秘密和运行证据保存在仓库外。[协作约定](AGENTS.md) · [贡献指南](CONTRIBUTING.md) · [开发规范](docs/development/README.md) · [审查清单](docs/development/review-checklist.md) · [MIT 许可](LICENSE)
