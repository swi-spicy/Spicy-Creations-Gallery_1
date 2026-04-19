# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Spicy Creations (إبداعات سبايسي)
- **Path**: `artifacts/spicy-creations/`
- **Type**: React + Vite (frontend-only, no backend)
- **URL**: `/` (root)
- **Description**: A high-end digital museum portfolio gallery with black & red identity.
- **Features**:
  - Bilingual Arabic/English UI (Cairo font for Arabic, Inter for English)
  - RTL support for Arabic content
  - Artist directory with horizontal-scrollable galleries
  - Hidden admin mode (double-click logo → passkey: سبايسي داعس الكل)
  - Full CRUD for designers and images (localStorage persistence)
  - Image upload as Base64
  - Real-time search by designer name
  - Immersive lightbox for image preview with keyboard navigation
  - Responsive, mobile-friendly design

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
