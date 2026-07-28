# Changelog

## 1.1.0

- Migrate schemas and package dependency to Zod 4
- MCP adapter: expand tool surface from 20 → 25 (`assert_core_presentation_ready`, `classify_outcome_pattern`, `create_step`, `set_project_step`, `get_project_progress`)
- Project workflow helpers: `STEP_CREATORS`, `setProjectStep` (draft-gate), `getProjectProgress`, `validateProjectStep`
- Package `files` now includes `CHANGELOG.md` and `docs/TRACEABILITY.md`
- Add CI workflow (`npm ci`, typecheck, build, test on Node 20)
- Add `prepublishOnly` build gate
- Node workflow example: `examples/node-workflow.ts`
- Document MCP Worker example under `examples/mcp-server/README.md`

## 1.0.0

- Initial public SDK: Zod schemas for Builder steps 1–14 and System rubrics
- Result-shaped validators/scorers, inlined catalogs, project create/serialize/parse/validate
- Draft vs strict validation modes
