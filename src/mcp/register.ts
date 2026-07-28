import type { McpServer } from "@modelcontextprotocol/server";
import { TOOL_DEFS, runTool } from "./tools.js";

export function registerContrastConversionTools(server: McpServer): void {
  for (const def of TOOL_DEFS) {
    server.registerTool(
      def.name,
      {
        description: def.description,
        inputSchema: def.inputSchema,
      },
      async (args) => runTool(def.name, args),
    );
  }
}
