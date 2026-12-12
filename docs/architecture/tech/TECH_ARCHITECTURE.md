# sdkwork-dtupay-portal Technical Architecture

Status: active
Owner: sdkwork-dtupay
Updated: 2026-12-12
Specs: ARCHITECTURE_DECISION_SPEC.md, DOCUMENTATION_SPEC.md

## Document Map

- Add `TECH-<topic>.md` shards in this directory when the architecture grows beyond one reviewable
  screen.
- Application-root detail lives in
  [`../../../apps/sdkwork-dtupay-portal-pc/README.md`](../../../apps/sdkwork-dtupay-portal-pc/README.md).

## 1. Architecture Overview

本仓库交付一个**纯前端 PC 浏览器应用根**：

```text
仓库根 sdkwork-dtupay-portal/
  -> apps/sdkwork-dtupay-portal-pc/          唯一应用根
       -> src/                                薄引导层：运行时文档、环境解析、路由
       -> packages/                            core / commons / shell 三个包
       -> etc/browser/runtime-env.*.json       作者态运行时配置（10 个载体）
       -> public/runtime-env.json              由构建物化，gitignore
       -> dist/<profile>/<envAlias>/           构建产物
  -> etc/sdkwork.deployment.config.json       仓库级部署索引（profile 集合、cloud API 边缘）
  -> specs/topology.spec.json                 运行时拓扑（client-only，单一 platform.api-gateway）
  -> 外部：已部署的 SDKWork application API（app-api /app/v3/api）
```

没有 Rust 服务端、没有数据库。构建产物是静态 bundle，业务数据来自外部 application API。

## 2. Technology Choices

| 关注点 | 选择 | 依据 |
| --- | --- | --- |
| UI 框架 | React 19 + TypeScript | `APP_PC_REACT_UI_SPEC.md`、`TYPESCRIPT_CODE_SPEC.md` |
| 构建 | Vite，`outDir = dist/<profile>/<envAlias>` | `FRONTEND_CODE_SPEC.md` §7、`APP_CLIENT_ARCHITECTURE_ALIGNMENT_SPEC.md` §2.1 |
| 测试 | Vitest（node 环境） | `TEST_SPEC.md` |
| 包管理 | pnpm workspace（仓库根唯一声明，`workspace:*` 协议） | `PNPM_WORKSPACE_DEPENDENCY_SPEC.md` |
| 运行时配置 | `etc/browser/runtime-env.<profileId>.json` → `/runtime-env.js` → `globalThis.SDKWORK_RUNTIME_ENV` | `BROWSER_RUNTIME_ENV_SPEC.md` §2-§4、`APP_RUNTIME_ENV_SPEC.md` §6 |
| 打包 | 单一 runtime-configurable 浏览器 zip 产物（dual profile） | `APP_MANIFEST_SPEC.md`、`GITHUB_WORKFLOW_SPEC.md` |

## 3. System Boundaries And Modules

| 层 | 位置 | 职责 | 禁止 |
| --- | --- | --- | --- |
| 引导 | `src/main.tsx`、`src/bootstrap/*` | 运行时文档解析、环境解析、路由元数据 | 业务页面、业务服务 |
| 核心 | `pc-core` | 运行时配置端口、部署形态解析、路由与偏好工具 | 业务页面 |
| 公共 | `pc-commons` | 无领域含义的组件、hooks、工具 | 业务服务、路由归属 |
| 应用壳 | `pc-shell` | 布局、Header/Footer、导航与路由装配 | 内部运营后台 |

依赖方向（`APP_PC_ARCHITECTURE_SPEC.md` §6）：

```text
pc-commons, pc-core  ->  pc-shell  ->  src (bootstrap + App)
```

反向依赖与跨包相对 `src/` 导入都被禁止；包间只通过 `@sdkwork/dtupay-portal-pc-*` 包名导入
（`PNPM_WORKSPACE_DEPENDENCY_SPEC.md`）。

## 4. Runtime And Deployment

- 部署形态：`standalone`（同源根 `/`）与 `cloud`（`api-<lifecycle>.sdkwork.com`）。
- 生命周期环境：`development`、`test`、`staging`、`demo`、`production`。
- 运行时文档由 `etc/browser/` 物化，构建脚本为
  `../sdkwork-specs/tools/build-browser-client.mjs`。
- 生产入口只发布 `dist/standalone/prod/` 与 `dist/cloud/prod/`（dual profile 的同一份产物
  由 runtime-configurable 绑定选择）。

## 5. Verification

| 门禁 | 命令 |
| --- | --- |
| 工作区布局 | `node ../sdkwork-specs/tools/check-workspace-layout.mjs --root .` |
| 仓库基线 | `node ../sdkwork-specs/tools/audit-repository-baseline.mjs --root .` |
| 文档 Canon | `node ../sdkwork-specs/tools/check-repository-docs-standard.mjs --root .` |
| 应用清单 | `node ../sdkwork-specs/tools/check-app-manifest-standard.mjs --root . --config apps/sdkwork-dtupay-portal-pc/agent.app.config.json` |
| 运行时配置 | `node ../sdkwork-specs/tools/check-source-config-standard.mjs --root apps/sdkwork-dtupay-portal-pc --deployable` |
| 脚本规范 | `node ../sdkwork-specs/tools/check-pnpm-script-standard.mjs --root .` |

聚合入口为 `pnpm check`；完整验证为 `pnpm verify`。
