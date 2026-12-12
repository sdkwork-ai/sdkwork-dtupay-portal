# sdkwork-dtupay-portal PRD

Status: draft
Owner: sdkwork-dtupay
Application: dtupay-portal
Updated: 2026-12-12
Specs: REQUIREMENTS_SPEC.md, DOCUMENTATION_SPEC.md

## Document Map

- Add `PRD-<topic>.md` shards in this directory when this PRD grows beyond one reviewable screen.

## 1. Background And Problem

DTU Pay 需要一个面向终端用户的门户前端：用户在浏览器中查看账户、账单与支付相关资源，
并完成自助操作。此前这部分能力没有独立的代码仓库，前端边界、部署形态与配置来源都不清晰。

本仓库只承担**前端**角色。DTU Pay 的领域数据、权限判定与持久化由已部署的 SDKWork
application API 提供；本仓库不含 Rust 后端、数据库或桌面/平板原生宿主
（`MODULE_SPEC.md` §4.3）。

## 2. Target Users

| 角色 | 目标 |
| --- | --- |
| DTU Pay 终端用户 | 通过浏览器进入门户，查看并管理自己的支付相关资源。 |
| 租户/组织管理者 | 在授权范围内管理所属组织的资源。 |
| 内部运营人员 | 后续阶段的 `backend-admin` 场景；当前版本不交付。 |

## 3. Goals And Non-Goals

Goals:

- 交付一个可在 PC 浏览器运行的 React + Vite 门户渲染器。
- 通过生成的 TypeScript app SDK 消费 SDKWork app-api，不在前端直连数据库或自建 HTTP 封装。
- 同时支持 `standalone` 与 `cloud` 两种部署形态，覆盖五个生命周期环境。
- 保持 app / console / admin 三个表面的包边界清晰，为后续能力包预留位置。

Non-Goals:

- 不自建后端服务、数据库表或 RPC 契约。
- 不交付 Tauri / Electron / Capacitor 桌面宿主或平板打包。
- 不在本仓库实现 IAM 身份提供方；登录依赖 appbase IAM。

## 4. Scope

首个里程碑（当前）交付标准骨架：

1. 标准仓库与 PC 应用根目录结构。
2. 应用清单、`etc/` 部署投影、十个浏览器运行时配置载体。
3. 薄渲染入口：环境解析、运行时文档桥接、路由元数据。
4. 三个包家族骨架：`pc-core`、`pc-commons`、`pc-shell`。
5. 规范门禁脚本 `pnpm check`。

## 5. User Scenarios

- **进入门户**：用户打开门户 URL，引导层从运行时文档解析出环境与 app-api 基地址。
- **切换部署形态**：同一份构建产物在 `standalone` 下以同源根 `/`、在 `cloud` 下以
  `api-<lifecycle>.sdkwork.com` 访问 app-api，前端代码无需改动。

## 6. Success Criteria

- `pnpm check`、`pnpm typecheck`、`pnpm test` 全部通过。
- `pnpm build:pc:prod` 产出 `apps/sdkwork-dtupay-portal-pc/dist/standalone/prod/`。
- 仓库通过 `audit-repository-baseline.mjs` 基线审计。
