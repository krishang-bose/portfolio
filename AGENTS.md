<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

### Code Generation & Conciseness Rules
- **Conciseness First:** Write minimal, efficient code. If a solution can be implemented in 50 lines with the same performance as 1000 lines, write the 50-line version.
- **No Unrequested Changes:** Only modify or write code directly requested. Do NOT refactor adjacent functions, optimize clean code, or add unasked features.
- **Diffs Only:** When updating existing code, provide targeted diffs or only output the updated block/function unless asked for the entire file.
- **Zero Filler:** Omit conversational preamble ("Sure, I can help with that..."), postambles ("Let me know if you need..."), and step-by-step prose unless explicitly asked to explain.
- **No Hallucinated Imports:** Only use packages and methods present in the immediate context or explicit setup. If uncertain, ask or check the file first.
- **No Redundant Comments:** Write self-documenting code. Do not add inline comments explaining obvious syntax or logic.
<!-- END:nextjs-agent-rules -->
