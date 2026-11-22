# 原生API数据与实际工具

## 获取当前契约

运行时优先使用宿主当前发现的官方AITestHub工具及其Schema；本文件给出维护方向，不取代当前服务端校验。工具在不同宿主可能带前缀，按实际目录映射逻辑`ath_*`名称，不推断或硬编码某公司的URL。

常用真实工具族：

| 工具                                                 | 本Skill相关操作                                                                          |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `ath_projects`                                       | list/get，定位当前有权项目                                                               |
| `ath_requirements`、`ath_requirement_materials`      | 查所选需求/版本和材料；只在实际读到正文后称已读                                          |
| `ath_assets`                                         | list/get、create-set/create-scenario/create-case、revise、submit；按当前Schema选择实际op |
| `ath_reviews`                                        | opinions、optimization-notes；维护意见与实际写入修订的关联                               |
| `ath_test_configuration`、`ath_database_connections` | 读取允许的非秘密配置和连接定义，不取得目标凭据或执行任意SQL                              |
| `ath_api_runs`                                       | debug-start/debug-trace、attempt-detail/events/status；用户明确要求后由平台调试          |
| `ath_operation_status`                               | 按原operation/key或commandId查真实结果，不能视404为未执行                                |

平台其他页面能力按当前目录、项目权限和用户任务范围办理。

## API用例内容

当前原生内容使用`kind=API`、`dslVersion=ath.api-case.v1`，包括真实`scenarioId`、title、testPoint、preconditions、expected、basisRefs、variables、steps和cleanup。按需提供`dataRows`和`preparations`。用例外层归属、revisionId、rowVersion和批准状态由平台管理。

每个HTTP步骤包含：stepId、name、method、url、query、headers、body、extractors、assertions；purposeRef/authProfileRef及preScript/postScript/timeoutMs按当前Schema使用。method为GET/POST/PUT/PATCH/DELETE/HEAD/OPTIONS。body 支持 none、json、text、form 和 multipart。form 使用 URL 编码，文件表单使用 multipart。任意二进制原始请求体仍未开放。

当实际工具 Schema 提供 multipart 时，使用 `{format:"multipart", parts:[…]}`。文本项使用 `{kind:"text",name,value}`，值可引用平台变量。文件项使用 `{kind:"file",name,fileResourceId}`，引用当前项目已登记并验证、可读取的稳定文件 UUID。文件 ID 不插值，不使用本机路径、远程 URL、Base64 或正文充当原件。按当前 Schema 和服务上限维护字段，本版最多 20 项，每个文件 2 MiB，完整编码请求 4 MiB。Worker 生成 Content-Type 和 boundary，multipart 步骤不要自行设置 Content-Type。

模板上下文常用`{{env.baseUrls.服务名}}`、`{{env.变量}}`、`{{case.变量}}`和`{{extract.变量}}`。认证交给purposeRef/authProfileRef和平台绑定；不能将实际Token复制进headers或variables。

登录步骤可用响应提取器声明 `name`、`source`、`path`、`required` 及可选 `sensitive`。令牌和其他秘密设置 `sensitive: true`，后续步骤将 `{{extract.token}}` 用于实际需要的参数或请求头。提取值在当前用例的数据行内使用，环境变量是项目环境配置。轨迹仅使用平台安全投影，资料和清理记录中也保留引用。

- `dataRows` 每行包含 `id`、`name`、`values`，标识必须唯一。平台为每行独立展开一次执行，`values` 覆盖同名 `variables`。固定计划仍引用逻辑用例，执行时固定实际修订和数据行。
- `preparations` 每项包含项目内可直接执行的 `caseId`、固定 `revisionId` 和 `parameters`。平台按引用顺序先执行准备请求，再执行本用例请求。参数覆盖准备修订内同名变量，本用例和数据行可进一步覆盖。记录真实依赖和原修订。可复用准备请求适合登录或建数据，主用例明确安排本轮必要的清理。

提取来源为json/header/status/body；断言来源为status/json/header/body/variable，运算符为equals/notEquals/contains/exists/matches/greaterThan/lessThan。`exists`以外需要expected，json/header/variable需要路径。路径支持平台的点路径/数组下标，不能声称完整JSONPath过滤语法已支持。至少保留有业务依据的响应断言，不为跑绿移除断言或只检查“无异常”。

preScript/postScript是平台Worker的同步受限扩展：通过只读`input`观察已允许上下文，使用`setVariable(name,value)`和`assert(passed,message)`或返回合法variables/assertions。不是Node/Postman运行环境。不要在本地执行这些脚本来假称平台已验证。

cleanup为none，或always/onSuccess加明确steps。HTTP清理引用真实requiredTargets；SQL清理只按平台当前单条DELETE、AND等值命名参数及非空目标保护生成，并引用所选环境内真实connectionId。SQL AI审核按当前项目配置与用户选择使用，不增加通用强制审核要求。没有可靠数据目标时保持缺口。

## 创建、维护与回执

创建set/scenario/case时，按工具当前结构传外层projectId及input.commandId等。先读取Schema，不能直接把整个content当作完整工具参数。

更新正式对象保留id、baseRevisionId与当前要求的rowVersion；批量提交的baseRevisionMap和各项基准一致。新建parent取得真实回执后再构造子项；不得虚造父ID。`submit`可能逐项accepted/rejected，只有已接受项可更新正式映射。

官方回执可能同时含content文本与structuredContent，使用真实data/error、isError及meta判断；收到HTTP200或非空文字不等于业务成功。字段形状不符合当前公开契约、文本与结构化结果矛盾或回执丢失时保留原标识，先查原操作。

合成样例`assets/synthetic-api-content.json`仅是content结构。其scenarioId是合法的合成示例身份；实际写入必须采用目标平台真实同类型场景ID，不能把示例UUID当默认或批量替换其他正式身份。
