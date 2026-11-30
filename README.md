# TAEWOONG LEE Portfolio

이태웅의 개인 포트폴리오입니다. 디자인에서 출발해 콘텐츠, 커머스, 서비스 기획까지 확장해 온 실무 경험을 프로젝트 중심으로 소개합니다.

## Stack

- Next.js (App Router), React, TypeScript
- CSS variables 기반 design token
- GitHub에 보관하는 정적 콘텐츠 데이터 (`src/data`, `src/content/seed.ts`)

## Local development

```bash
npm install
npm run dev
```

`http://localhost:3000`에서 확인합니다.

공개 사이트는 Supabase, GitHub API, 토큰 없이 저장소에 포함된 콘텐츠와 이미지로 동작합니다. 온라인 관리자 저장 및 업로드 API는 비활성화되어 있습니다. 기존 Supabase 프로젝트의 데이터를 대조하기 전까지 삭제하지 마세요.

## Quality commands

```bash
npm run lint
npm run typecheck
npm run build
```

## Directories

| Path | Purpose |
| --- | --- |
| `src/app` | routes, global styles, metadata |
| `src/components` | layout, home, project, reusable UI components |
| `src/data` | projects, works, career data |
| `src/types` | shared content types |
| `content` | 공개 페이지의 기본 snapshot과 데이터 형식 |
| `public/images` | optimized visual assets by project |
| `docs` | this portfolio's canonical operating documents |

## Canonical documents

- [Portfolio brief](docs/PORTFOLIO_BRIEF.md) — intent, audience, IA, content priorities
- [Design system](docs/DESIGN_SYSTEM.md) — tokens and layout primitives
- [Content guide](docs/CONTENT_GUIDE.md) — writing rules and content maintenance
- [Interaction spec](docs/INTERACTION_SPEC.md) — motion and interaction constraints
- [Project schema](docs/PROJECT_SCHEMA.md) — shared case-study data contract
- [Asset workflow](docs/ASSET_WORKFLOW.md) — source selection, privacy review, and local asset rules
- [QA checklist](docs/QA_CHECKLIST.md) — release verification criteria

Before making a visual or structural change, read the brief and the document that owns the relevant rule. The documents intentionally do not repeat each other.

## Adding a project

1. Add its original media to `public/images/<project-slug>/` and commit it to the PR branch.
2. Add a `Project` entry in `src/data/projects.ts`, following [the project schema](docs/PROJECT_SCHEMA.md).
3. Use the branch Preview at `/projects/<slug>` to review the generated detail template.
4. Add long-form material under `content/projects/` when it grows beyond the data entry.

For introductions and career, edit `src/content/seed.ts` and `src/data/career.ts`. Change project or work order using their existing `sortOrder` or array order. Keep original image paths intact when replacing content.

## Adding a visual work

1. Follow [the asset workflow](docs/ASSET_WORKFLOW.md), then put an approved optimized preview in `public/images/selected-works/`.
2. Add a `VisualWork` entry in `src/data/works.ts` with meaningful alt text. The site is rebuilt on GitHub push.
3. Assign one of the existing editorial sizes. Do not create a new visual category page for an individual work.
