import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { registerContrastConversionTools } from "contrast-conversion/mcp";

function createServer() {
  const server = new McpServer({
    name: "contrast-conversion",
    version: "1.0.0",
  });
  registerContrastConversionTools(server);
  return server;
}

export default {
  fetch(request: Request, env: unknown, ctx: ExecutionContext) {
    return createMcpHandler(createServer)(request, env, ctx);
  },
};
