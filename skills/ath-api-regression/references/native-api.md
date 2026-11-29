# 原生API数据与实际工具

## 获取当前契约

运行时优先使用宿主当前发现的官方AITestHub工具及其Schema；本文件给出维护方向，不取代当前服务端校验。工具在不同宿主可能带前缀，按实际目录映射逻辑`ath_*`名称，不推断或硬编码某公司的URL。

常用真实工具族：

| 工具                                                 | 本Skill相关操作                                                                          |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `ath_projects`                                       | list/get，定位当前有权项目                                                               |
| `ath_requirements`、`ath_requirement_materials`      | 查所选需求/版本和材料；只在实际读到正文后称已读                                          |
| `ath_api_catalog`                                    | list/get、create/organize/revise、preview-import/apply-import、preview-diagnostic/preview-clone、export/preview-mock、list-database-reads、script-list/script-get/script-create/script-revise |
| `ath_api_automation`                                | list/get、create-scenario/create-case、revise-scenario/revise-case、archive |
| `ath_reviews`                                        | opinions、optimization-notes；维护意见与实际写入修订的关联                               |
| `ath_test_configuration`、`ath_database_connections` | 读取允许的非秘密配置和连接定义，不取得目标凭据或执行任意SQL                              |
| `ath_api_runs`                                       | debug-start/debug-trace、attempt-detail/events/status；用户明确要求后由平台调试          |
| `ath_operation_status`                               | 按原operation/key或commandId查真实结果，不能视404为未执行                                |

平台其他页面能力按当前目录、项目权限和用户任务范围办理。

## API用例内容

使用 `kind: API`、`dslVersion: ath.api-case.v2`、title、testPoint、preconditions、expected、basisRefs、variables、steps、flow 和 cleanup。单接口用例以 `scenarioId: null` 保存，并包含一个请求节点。场景用例使用实际项目场景 ID。按需提供 dataRows 和 preparations。用例 revisionId、rowVersion 和资格由平台管理。

`steps` 定义请求，`flow` 决定实际顺序。每条请求用唯一的 type=request 节点引用 stepId。按真实契约选用 group、if、forEach、repeat、wait、script、databaseRead 或 case。来源接口记录 projectId、interfaceId 和 revisionId。固定引用用例记录 caseId 与实际 revisionId。分支或循环依赖的输入须在节点执行前可取得。

HTTP 步骤记录 stepId、name、method、url、query、headers、body、extractors 和 assertions。`authMode` 可显式选择 `none`、`explicit` 或 `inherit`。配置认证时使用项目用途和认证引用。继承时先确认已固定来源声明的认证及用途，缺少来源时报告缺口。其他字段以当前 Schema 为准。表单用 form 或 multipart。Binary 使用 `{format:"binary", fileResourceId, mediaType}` 并引用本项目已验证文件。

当实际工具 Schema 提供 multipart 时，使用 `{format:"multipart", parts:[…]}`。文本项使用 `{kind:"text",name,value}`，值可引用平台变量。文件项使用 `{kind:"file",name,fileResourceId}`，引用当前项目已登记并验证、可读取的稳定文件 UUID。文件 ID 不插值，不使用本机路径、远程 URL、Base64 或正文充当原件。按当前 Schema 和服务上限维护字段，本版最多 20 项，每个文件 2 MiB，完整编码请求 4 MiB。Worker 生成 Content-Type 和 boundary，multipart 步骤不要自行设置 Content-Type。

模板上下文常用`{{env.baseUrls.服务名}}`、`{{env.变量}}`、`{{case.变量}}`和`{{extract.变量}}`。认证交给purposeRef/authProfileRef和平台绑定；不能将实际Token复制进headers或variables。

登录步骤可用响应提取器声明 `name`、`source`、`path`、`required` 及可选 `sensitive`。令牌和其他秘密设置 `sensitive: true`，后续步骤将 `{{extract.token}}` 用于实际需要的参数或请求头。提取值在当前用例的数据行内使用，环境变量是项目环境配置。轨迹仅使用平台安全投影，资料和清理记录中也保留引用。

- `dataRows` 每行包含 `id`、`name`、`values`，标识必须唯一。导入先匹配已有变量和类型，再核对按行 ID 或名称命中的冲突。替换已存在行时保留原行 ID。`enabled: false` 的数据行保留在草稿中，其余行分别执行。`values` 覆盖同名 `variables`。正式计划执行时固定修订与有效数据行。
- 前后置动作按已固定的目录、接口和用例来源展开，保持每层顺序和来源修订。只有明确允许覆盖的继承动作才能按 providerId 与 actionId 停用。可用动作、只读查询和参数按实际项目配置核对。前后置的 `sharedScript` 引用本项目真实 `scriptId` 和 `scriptRevisionId`。脚本更新后，旧用例保持原修订，显式选定新修订后再核对执行资格。
- 延迟、XML 路径与响应契约均有独立断言来源。契约断言以步骤固定的接口修订和本次实收响应为依据，缺少定义或不支持的结构须保留为缺口。
- `preparations` 每项包含项目内可直接执行的 `caseId`、固定 `revisionId` 和 `parameters`。平台按引用顺序先执行准备请求，再执行本用例请求。参数覆盖准备修订内同名变量，本用例和数据行可进一步覆盖。记录真实依赖和原修订。可复用准备请求适合登录或建数据，主用例明确安排本轮必要的清理。

提取来源为json/header/status/body；断言来源为status/json/header/body/variable，运算符为equals/notEquals/contains/exists/matches/greaterThan/lessThan。`exists`以外需要expected，json/header/variable需要路径。路径支持平台的点路径/数组下标，不能声称完整JSONPath过滤语法已支持。至少保留有业务依据的响应断言，不为跑绿移除断言或只检查“无异常”。

preScript/postScript是平台Worker的同步受限扩展：通过只读`input`观察已允许上下文，使用`setVariable(name,value)`和`assert(passed,message)`或返回合法variables/assertions。不是Node/Postman运行环境。不要在本地执行这些脚本来假称平台已验证。

cleanup为none，或always/onSuccess加明确steps。HTTP清理引用真实requiredTargets；SQL清理只按平台当前单条DELETE、AND等值命名参数及非空目标保护生成，并引用所选环境内真实connectionId。SQL AI审核按当前项目配置与用户选择使用，不增加通用强制审核要求。没有可靠数据目标时保持缺口。

## 创建、维护与回执

目录工具的写入以 `{op,projectId,input}` 包装。用例工具创建以 `{op,projectId,commandId,content}` 提交。更新携带平台返回的 assetId、baseRevisionId 和 rowVersion。先读取实际宿主 Schema。

场景关联需求时，按当前工具契约带上稳定 `requirementId` 和实际读取的 `content.requirementVersionId`。关联场景下的用例可在保存参数中带上 `basisRequirementVersionId`，记录实际生成依据。`requirementBasis.warning` 为 `REQUIREMENT_BASIS_DIFFERS_FROM_CURRENT` 时，保留已保存的资产、原依据和提醒，供评审核对。独立接口用例使用项目范围。

需求关联场景用 `ath_assets/directory` 读取确切版本的 `kind: API` 目录。只有一个业务模块时，场景直接归该需求。已有模块时 `create-scenario` 携带该版本的 `moduleId`。首次归组或调整整个目录时，用 `directory-preview` 提交 `modules` 与每个正式场景的 `assignments`，核对后携带预览 `digest` 调用 `save-directory`。至少有两个含场景的模块。UI 与 API 归组独立，项目级独立用例的 `scenarioId` 仍为 null。

更新正式对象保留id、baseRevisionId与当前要求的rowVersion；批量提交的baseRevisionMap和各项基准一致。新建parent取得真实回执后再构造子项；不得虚造父ID。`submit`可能逐项accepted/rejected，只有已接受项可更新正式映射。

官方回执可能同时含content文本与structuredContent，使用真实data/error、isError及meta判断；收到HTTP200或非空文字不等于业务成功。字段形状不符合当前公开契约、文本与结构化结果矛盾或回执丢失时保留原标识，先查原操作。

合成样例 `assets/synthetic-api-content.json` 展示项目级单接口用例正文。真实场景用例须查得实际项目场景 ID，避免先填占位场景再修改归属。
