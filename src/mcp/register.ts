import type { McpServer } from "@modelcontextprotocol/server";
import { TOOL_DEFS } from "./tools.js";
import { resultToToolContent } from "./result-to-content.js";

export function registerContrastConversionTools(server: McpServer): void {
  for (const def of TOOL_DEFS) {
    server.registerTool(
      def.name,
      {
        description: def.description,
        inputSchema: def.inputSchema,
      },
      async (args) => resultToToolContent(def.run(args)),
    );
  }
}
