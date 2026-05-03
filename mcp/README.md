# MCP Setup

Recommended MCP servers:

1. GitHub MCP
   - Read issues
   - Review PRs
   - Summarize diffs

2. PostgreSQL MCP
   - Inspect schema
   - Run readonly queries
   - Analyze performance

3. Browser / Playwright MCP
   - Test UI flows
   - Inspect pages
   - Capture screenshots

4. Project Docs MCP
   - Search memory-bank
   - Read architecture decisions
   - Return project context

Never allow MCP tools to expose secrets.
Use readonly database credentials when possible.
