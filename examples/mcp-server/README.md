# Contrast Conversion MCP server (Cloudflare Worker)

Minimal Worker that registers all Contrast Conversion MCP tools via Agents `createMcpHandler`.

## Setup

From this directory:

```bash
npm install
npm run dev
```

Point [MCP Inspector](https://github.com/modelcontextprotocol/inspector) at the local `/mcp` endpoint Wrangler prints.

## Deploy

```bash
npm run deploy
```

Requires a Cloudflare account authenticated with Wrangler.

## Notes

- Depends on the parent package via `"contrast-conversion": "file:../.."`.
- Peer stack: `@modelcontextprotocol/server`, `zod` ^4, `agents`.
- Tool count matches `TOOL_NAMES` from `contrast-conversion/mcp` (25 tools).
