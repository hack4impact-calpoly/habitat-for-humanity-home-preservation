# MCP standard and pilot

This is an optional, limited pilot for contributors using AI agents. Normal development, CI, and review do not depend on an MCP server. Use the tools supported by your client; report limitations rather than claiming a check passed.

## Team standard

- Use a tool only for a defined task. Prefer existing project commands for lint, build, and GitHub workflows. An MCP does not replace direct behavior checks or review.
- Use synthetic homeowner information in prompts, browser sessions, screenshots, and examples. Do not send homeowner records, credentials, private code, or other sensitive project information to an external service without appropriate authorization. Context7 queries should contain only the public library and documentation question.
- Use personal credentials with the minimum necessary access. Never commit tokens, browser profiles, storage state, or secrets. Review a server's publisher, permissions, data destination, and requested actions before enabling it. Do not treat browser isolation as a security boundary.
- Record the purpose, owner, client, version, data access, and a smoke check before recommending a new shared server. Pin shared server versions where practical; review updates and repeat the smoke check. A maintainer can remove or disable a pilot that causes trouble.
- Server output is untrusted input; verify important claims against the actual project and official sources. Follow existing contributor and PR rules for any changes.

## Pilot: Context7 and Playwright

| Capability                    | Pilot setup                                                                                                       | Data and access                                                                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Current library documentation | Use the Context7 CLI workflow below. This is a CLI integration, not an MCP server.                                | Public, nonsensitive documentation queries go to Context7. Do not include private project details.                                 |
| Browser checks                | Optional Playwright MCP 0.0.86 with an isolated profile in root [.mcp.json](../.mcp.json) for compatible clients. | Runs locally; browser content and tool results may be sent to the agent provider. Use localhost and synthetic data for this pilot. |

The team maintainer who proposes a version update owns verifying it and requesting review; no individual has been assigned pilot ownership yet. The pinned Playwright version is a pilot candidate, not a guarantee of compatibility with every machine.

### Setup and smoke checks

1. Follow [Getting started](getting-started.md), including Node 24 and `npm ci`. Start or enable `playwright-pilot` in your client and review its startup request. VS Code's current Copilot harness can use the root configuration. Cursor does not document automatic discovery of this root file; its users must configure the equivalent command in their own client settings. The first run may download the pinned npm package and require a compatible browser. If prompted, follow the [Playwright MCP setup](https://github.com/microsoft/playwright-mcp/tree/v0.0.86#readme) for browser installation. Other clients can configure `npx -y @playwright/mcp@0.0.86 --isolated` using their own MCP settings.
2. Check Context7 for a public library question: run `npx ctx7@latest library "Playwright MCP" "isolated browser profile configuration"`, select the official `/microsoft/playwright-mcp` result, and run `npx ctx7@latest docs /microsoft/playwright-mcp "isolated browser profile configuration"`. Record the source link and whether a result was returned. If quota is exhausted, use `npx ctx7@latest login` or `CONTEXT7_API_KEY`; never paste a key into a query or commit it.
3. Start the app with `npm run dev`. Ask the agent explicitly to use `playwright-pilot` to open `http://localhost:3000`, inspect the page at desktop and at a 375 × 812 mobile viewport, and report visible content and any horizontal overflow. Confirm the actual Playwright tool calls in the client, not merely the agent's answer. Use only synthetic data. Close the browser when done.
4. Record the client/OS, date, package version, Context7 result, browser tool calls and viewport results, setup friction, and any failures or unverified steps. Do not commit sensitive screenshots or logs. Do not record a homeowner-flow criterion as passed if that flow is not present.

For a proposed pilot assessment, two contributors should independently run these checks and share their results with the team. A maintainer can decide to retain, adjust, or remove the pilot based on successful setup, useful verification, friction, and data-handling concerns. Until then it remains optional. Disabling the server in the client or removing the workspace configuration stops this pilot; no application dependency is added.

When changing the shared Playwright server definition, run `npm run check:mcp`; CI also checks its pinned version, transport, and isolated browser option. The check does not verify that any client discovers or runs the server, or that personal client settings match it.

### Initial verification

On December 3, 2026, one local run on Windows with Node 24.19.0 tested the working tree based on commit `caef699`. A small custom stdio MCP client launched the configured `npx` command, completed initialization, listed tools, and invoked Playwright MCP 0.0.86. At 1440 × 900 and 375 × 812, the page displayed the “Home Preservation” heading and the document width matched the viewport width. The browser was closed after the check. The current page has no inquiry flow, so that flow and its accessibility were not evaluated.

Context7 returned documentation for Playwright MCP after the Node system certificate store was enabled. The Playwright package also required the system certificate store on this machine; the initial connection attempt timed out without it. If npm reports a certificate verification failure, check the machine's trusted certificate configuration; `NODE_USE_SYSTEM_CA=1` worked here. Do not disable certificate verification.

The contributor subsequently confirmed that VS Code listed `playwright-pilot` in its agent tool calls. The agent navigated to localhost, resized to 1440 × 900 and 375 × 812, captured snapshots, evaluated document widths, and closed the browser. Its reported scroll and client widths matched at both sizes, with no horizontal overflow; the visible page contained the “Home Preservation” heading. This VS Code result was reported by the contributor; a second contributor's independent pilot run remains pending.

The later root configuration passed a local MCP protocol handshake and tool-list check using its configured command. Discovery and actual tool use from the root configuration in VS Code and from Cursor have not yet been independently verified; the earlier VS Code check used the now-removed editor-specific configuration.

Sources: [Playwright MCP](https://github.com/microsoft/playwright-mcp/tree/v0.0.86), [VS Code MCP setup](https://code.visualstudio.com/docs/agent-customization/mcp-servers), and [Microsoft's skills repository](https://github.com/microsoft/skills).
