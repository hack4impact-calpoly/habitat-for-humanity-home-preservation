import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

try {
  const server = JSON.parse(readFileSync(".mcp.json", "utf8")).mcpServers?.["playwright-pilot"];
  if (!server || server.type !== "stdio" || server.command !== "npx") throw new Error("Invalid server or transport");
  if (
    !Array.isArray(server.args) ||
    server.args.length !== 3 ||
    server.args[0] !== "-y" ||
    !/^@playwright\/mcp@\d+\.\d+\.\d+$/.test(server.args[1]) ||
    server.args[2] !== "--isolated"
  ) {
    throw new Error("Expected a pinned Playwright MCP version and isolated browser profile");
  }
  if (!isDeepStrictEqual(server.tools, ["*"])) throw new Error("Unexpected tool selection");
  console.log("Shared Playwright MCP configuration is valid.");
} catch (error) {
  console.error(`MCP configuration check failed: ${error.message}`);
  process.exitCode = 1;
}
