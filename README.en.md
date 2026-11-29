# AITestHub API Test Skill

**Turn API definitions and scenarios into platform-native regression assets, with debugging, execution, and reporting in AITestHub.**

`ath-api-regression` · [AITestHub](https://github.com/99Like-wjj/AITestHub) · [简体中文](README.md) · [Skill entry point](skills/ath-api-regression/SKILL.md)

[Quick start](#quick-start) · [Hosts and boundaries](#hosts) · [Source checks and maintenance](#maintenance)

<a id="quick-start"></a>

## Quick start

1. **Choose the asset scope: ** Name the project, API catalog, and target scenario. Read authorized endpoint revisions or supplied documentation. Single-endpoint cases can stand alone, while multi-request flows belong to project scenarios.
2. **Draft or maintain native assets: ** Use `ath-api-regression` to define request chains, variable sources, assertions, and cleanup. Preserve an explicit basis for linked requirements; do not guess requests, environments, or expected outcomes.
3. **Verify in AITestHub when requested: ** Debug in AITestHub only when explicitly requested. Verify draft persistence, actual results, and regression eligibility separately.

> Example prompt: Use `ath-api-regression` to draft project-level API cases from the sample API documentation. Show variables, assertions, and missing expectations. Do not send requests.

Use [Case Design](https://github.com/99Like-wjj/AITestHub-CaseDesign-Skill) to analyze requirements and coverage; use this Skill once you are working on native request chains.

<a id="hosts"></a>

## Hosts and boundaries

This is a standalone instruction Skill (S04), with no local HTTP/SQL runner, separate model dependency, or required companion Skill. External hosts use configured official MCP; platform AI uses versioned static guidance and platform tools.

The [source validator](scripts/skill-source.mjs) enforces a fixed distribution inventory of rules, a platform adapter, synthetic examples, manifests, and license, with no local runner. Execution is provided by AITestHub’s [API Worker](https://github.com/99Like-wjj/AITestHub/tree/main/apps/api-worker), not by installing this Skill.

The [source manifest](skills/ath-api-regression/manifest.json) is at 0.1.9. That does not establish a release, host loading, or connectivity to a real target. The synthetic example explains the structure and is not a live run. An earlier example was checked with a local Docker draft create/read/revise/stale-base flow.

[Synthetic API example](skills/ath-api-regression/assets/synthetic-api.md) · [Native content sample](skills/ath-api-regression/assets/synthetic-api-content.json) · [Platform adapter](skills/ath-api-regression/host-adapters/platform.md) · [Platform debugging](skills/ath-api-regression/references/platform-debug.md) · [Official MCP client documentation](https://github.com/99Like-wjj/AITestHub/blob/main/tooling/local-client/README.md)

<a id="maintenance"></a>

## Source checks and maintenance

Use the tool versions pinned in [package.json](package.json) and the committed lockfile. These commands maintain the source; they do not install the Skill into a host.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm quality:check
pnpm build
pnpm package:check
```

Maintenance commands require Node, pnpm, and Python 3 standard-library ZIP support. They are not executed by the installed Skill. The archive includes the rules, platform adapter, versioned manifest, exact file inventory, and MIT notice. Existing archives are not overwritten with different bytes; the frozen 0.1.0 archive remains separate. Normal platform builds use a reviewed static export, not this checkout at runtime.

Before making changes, read [AGENTS.md](AGENTS.md), the [contribution guide](CONTRIBUTING.md), [development standards](docs/development/README.md), and the [review checklist](docs/development/review-checklist.md). Source checks do not verify live host integration, permissions, or business acceptance.

Keep real project material, credentials, execution evidence, and private tests out of public source.

[MIT](LICENSE)
