# Prompts used (Figma MCP, design to code)

## Prompt 1: code v1 (current landing, before design fixes)
> Use the Figma MCP server to read the frame "Landing Page — Desktop" (node 1:4) in the Jol file and generate the page as code. Use the design screenshot as the visual target. Keep the generated code as it is so we can compare it with the design.

Tool call: `get_design_context(fileKey=uvoWOCI1yUoPufBRlQMEE6, nodeId=1:4)` → React + Tailwind + screenshot.
Only post-step: the temporary asset URLs (expire in 7 days) were replaced with SVGs exported from the same layers.

## Prompt 2: code v2 (after fixing the frame in Figma)
> The landing frame was fixed: Auto Layout on the root frame, cards and text set to Fill container with wrap, hero button switched to the Secondary variant, clearer layer names. Read node 1:4 again with the Figma MCP server and regenerate the page the same way, so v1 and v2 can be compared.

Tool call: the same `get_design_context` on node 1:4.

## Prompt for the bonus (code → Figma), to run in VS Code
> Use the Figma MCP server to send my running page at http://localhost:5173 to the Jol Figma file as editable layers.
