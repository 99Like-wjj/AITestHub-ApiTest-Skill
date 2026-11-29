# AITestHub API 测试 Skill

**把接口定义和场景整理成平台原生的 API 回归资产，由 AITestHub 负责调试、执行和报告。**

`ath-api-regression` · [AITestHub](https://github.com/99Like-wjj/AITestHub) · [English](README.en.md) · [Skill 使用入口](skills/ath-api-regression/SKILL.md)

[快速上手](#quick-start) · [宿主与使用边界](#hosts) · [源码验证与维护](#maintenance)

<a id="quick-start"></a>

## 快速上手

1. **选定资产范围**：指定目标项目、接口目录和目标场景，读取授权接口修订或已提供的接口文档。单接口用例可独立维护，多请求流程归属项目场景。
2. **生成或维护原生资产**：用 `ath-api-regression` 整理请求链、变量来源、断言和清理依据。关联需求时保留明确的依据；没有资料时不猜请求、环境或预期。
3. **按需在平台验证**：明确要求调试后才从 AITestHub 执行，并分别核对草稿保存、实际结果和回归资格。

> 可以这样对 AI 说：用 `ath-api-regression` 把示例接口说明整理成项目级接口测试草稿，列出变量、断言和缺少的预期，不发请求。

如果还在分析需求和覆盖范围，先使用 [Case Design](https://github.com/99Like-wjj/AITestHub-CaseDesign-Skill)；准备维护原生请求链时再用本 Skill。

<a id="hosts"></a>

## 宿主与使用边界

这是独立指令 Skill（S04），无本地 HTTP / SQL 执行器、独立模型依赖或强制配套 Skill。外部宿主走已配置的官方 MCP；平台 AI 使用同版静态指引与平台工具。

[维护脚本](scripts/skill-source.mjs)校验固定分发清单：规则、平台适配、合成样例、清单与许可，不包含本地执行代码。平台运行能力来自 AITestHub 的 [API Worker](https://github.com/99Like-wjj/AITestHub/tree/main/apps/api-worker)，不是安装此 Skill 自动获得的能力。

[源码清单](skills/ath-api-regression/manifest.json)中的版本是 0.1.9；源码版本不代表发布、宿主加载或真实目标联通。合成样例用于理解结构，不是实际运行结果。早期示例曾在本地 Docker 核对草稿创建、读取、修订和旧基准拒绝。

[合成接口说明](skills/ath-api-regression/assets/synthetic-api.md) · [原生内容样例](skills/ath-api-regression/assets/synthetic-api-content.json) · [平台适配](skills/ath-api-regression/host-adapters/platform.md) · [平台调试](skills/ath-api-regression/references/platform-debug.md) · [官方 MCP 客户端文档](https://github.com/99Like-wjj/AITestHub/blob/main/tooling/local-client/README.md)

<a id="maintenance"></a>

## 源码验证与维护

使用 [package.json](package.json) 锁定的工具版本和仓库锁文件。下面是源码维护命令，不是宿主安装命令。

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm quality:check
pnpm build
pnpm package:check
```

维护命令需要 Node、pnpm 与 Python 3 标准库 ZIP 支持；它们不属于安装后 Skill 的执行能力。归档包括规则、平台适配、版本清单、精确文件清单及 MIT 通知。字节不同不覆盖已有归档，冻结的 0.1.0 归档独立保留。平台常规构建使用经审核的静态导出，运行时不读取本地仓库。

修改前请阅读 [AGENTS.md](AGENTS.md)、[贡献指南](CONTRIBUTING.md)、[开发规范](docs/development/README.md)和 [审查清单](docs/development/review-checklist.md)。源码检查不代替真实宿主、权限或业务验收。

真实资料、凭据、运行证据和私有测试不进入公开源码。

[MIT](LICENSE)
