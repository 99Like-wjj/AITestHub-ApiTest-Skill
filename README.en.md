# AITestHub API Regression Skill

[简体中文](README.md) · [AITestHub](https://github.com/99Like-wjj/AITestHub/blob/main/README.en.md) · [Skill instructions](skills/ath-api-regression/SKILL.md)

**[Download ath-api-regression 0.1.9](https://github.com/99Like-wjj/AITestHub-ApiTest-Skill/releases/download/v0.1.9/ath-api-regression-0.1.9.zip)** · [Checksums](https://github.com/99Like-wjj/AITestHub-ApiTest-Skill/releases/tag/v0.1.9)

Extract the ZIP into your host’s skills directory. Keep the entire `ath-api-regression` folder, then start a new session. Use the API catalog to author requests, extract values and write assertions. AITestHub runs diagnostics and regressions.

`ath-api-regression` turns project endpoint definitions and API documentation into native AITestHub cases. The AI can maintain the catalog, build request chains, extract variables, write assertions, and revise a case when an endpoint changes. A tester debugs the candidate in AITestHub and decides which revision qualifies for regression.

<a id="quick-start"></a>

## Start with one endpoint

The repository includes a synthetic order API specification and a matching case. The lookup takes one request, enough to show what a status-code-only check would miss. In addition to `HTTP 200`, the case checks that the returned ID matches the requested order and that its state meets the documented expectation. [Endpoint specification](skills/ath-api-regression/assets/synthetic-api.md) · [Native case JSON](skills/ath-api-regression/assets/synthetic-api-content.json)

> Use `ath-api-regression` to turn this order API specification into a standalone draft. List the inputs, request, field assertions, and any unspecified expectations. Save the draft for review.

Related endpoints can share a project scenario. The separate synthetic example below looks up an order, extracts its payment ID, and uses that ID to check the payment record. A case can include multiple data rows to check in the same environment.

Captured in Ego on AITestHub 0.1.19. The interface is in Chinese and the project uses sample data.

![Request steps and assertions in the API case builder](docs/readme/api-regression.png)

<a id="hosts"></a>

## From draft to regression-qualified revision

| Stage                          | What happens                                                                                                                                                                                                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Maintain the catalog and cases | The AI uses authorized endpoint revisions or documentation it has read to draft requests, variables, expected outcomes, and cleanup. Single-endpoint cases can stand alone. Multi-request business flows belong to scenarios. Linked requirements retain their revision and source. |
| Debug the candidate            | When the user requests debugging, a platform worker sends requests in the selected environment, runs assertions, and performs configured cleanup. Inspect the request, response, extraction, and assertion trace for the step that failed.                                          |
| Save a qualified revision      | After a full debug run in a project-approved environment passes its assertions and required cleanup, the user can request that the revision be saved for regression. A newer draft can coexist with a previously qualified revision.                                                |
| Run manually or on a schedule  | At the start of an API plan, the platform selects the currently qualified revisions and freezes the inputs and environment for that run.                                                                                                                                            |

External AI uses the host's official MCP connection. The built-in AI uses versioned rules shipped with the platform and its business tools. The platform worker executes requests, scripts, and cleanup. Missing expectations stay open in the draft. To design business coverage from a requirement, start with the Case Design Skill. [Platform adapter](skills/ath-api-regression/host-adapters/platform.md) · [Debugging and qualification](skills/ath-api-regression/references/platform-debug.md) · [Case design](https://github.com/99Like-wjj/AITestHub-CaseDesign-Skill/blob/main/README.en.md) · [API worker](https://github.com/99Like-wjj/AITestHub/tree/main/apps/api-worker) · [Official MCP client](https://github.com/99Like-wjj/AITestHub/blob/main/tooling/local-client/README.md)

<a id="maintenance"></a>

## Rules, versions, and source checks

This standalone Skill distributes instructions, a platform adapter, and synthetic examples. The source manifest is at `0.1.9`. The installed package or the platform's static export determines the host's version. An earlier local Docker check covered creating, reading, and revising a synthetic draft, including rejection of a stale base revision. [Source manifest](skills/ath-api-regression/manifest.json) · [Distribution validator](scripts/skill-source.mjs)

Use the Node.js and pnpm versions pinned in [package.json](package.json) and Python 3 with standard-library ZIP support.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm quality:check
pnpm build
pnpm package:check
```

The archive contains the rules, adapter, version and file manifests, and MIT notice. Existing archives retain their original bytes, including the frozen `0.1.0` archive. Keep actual project materials, secrets, and run evidence outside the repository. [Agent instructions](AGENTS.md) · [Contributing](CONTRIBUTING.md) · [Development standards](docs/development/README.md) · [Review checklist](docs/development/review-checklist.md) · [MIT license](LICENSE)
