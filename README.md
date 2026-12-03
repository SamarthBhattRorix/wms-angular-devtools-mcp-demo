# Warehouse Stock Dashboard: Angular Bug Hunt with AI

A small Angular app with **3 planted bugs**, built to practise debugging with an AI coding assistant using two MCP servers:

- **Angular CLI MCP**: lets the AI start the dev server, build the app, and run tests.
- **Chrome DevTools MCP**: lets the AI open the app in a real Chrome browser, read console errors and network requests, and record performance traces.

All data is **fake**. There is no login, no backend, and no database.

This repo goes with the blog post *Debugging Angular Apps with AI: Chrome DevTools MCP + Angular CLI MCP in Practice* on the [Rorix Technologies blog](https://www.rorixtech.com/blogs).

---

## What you need

| Tool | Version we tested |
| --- | --- |
| Node.js | 24.21.0 |
| Angular CLI | 22.3.0 |
| Google Chrome | Stable channel |
| Claude Code | 2.1.333 |

Claude Code needs a paid Claude plan. Any other AI tool that supports MCP servers should also work, but we only tested with Claude Code.

---

## Run the app

```bash
npm install
npm start
```

Open **http://localhost:4200**. You should see 10,000 fake stock items.

The data file is already included. To create it again, run:

```bash
node scripts/generate-stock.mjs
```

---

## Connect the MCP servers

This repo includes a `.mcp.json` file for **Windows**. Open Claude Code in the project folder and approve both servers when it asks:

```bash
claude
```

Then type `/mcp` and check that **angular-cli** and **chrome-devtools** both show a green tick.

### On macOS or Linux

Windows needs `cmd /c` to start `npx`. On macOS and Linux, replace the contents of `.mcp.json` with:

```json
{
  "mcpServers": {
    "angular-cli": {
      "command": "npx",
      "args": ["-y", "@angular/cli", "mcp"]
    },
    "chrome-devtools": {
      "command": "npx",
      "args": [
        "-y",
        "chrome-devtools-mcp@latest",
        "--isolated",
        "--performanceCrux=false",
        "--usageStatistics=false"
      ]
    }
  }
}
```

### What the Chrome DevTools options do

- `--isolated` opens a separate Chrome window with a temporary profile, so the AI cannot see your normal tabs, sign-ins, or saved passwords.
- `--performanceCrux=false` stops page URLs from being sent to Google's CrUX service during performance traces.
- `--usageStatistics=false` turns off Google's usage statistics for the tool.

### If a server times out

The first start can be slow while `npx` downloads the packages. Start Claude Code with a longer startup time:

```powershell
# Windows PowerShell
$env:MCP_TIMEOUT=60000; claude
```

```bash
# macOS / Linux
MCP_TIMEOUT=60000 claude
```

---

## The 3 bugs

Each bug is described the way a user would report it. The causes are not written here, so you can let the AI find them.

### Bug 1: The page feels slow

Typing in the search box feels laggy.

```text
Users say the stock dashboard feels slow when typing in the search box. Use the angular-cli MCP tools to start the dev server if it isn't running, then use the chrome-devtools MCP tools to open the app. Wait until the table has loaded, then record a short performance trace while typing just the letter "z" in the search box, and stop the trace right after. Find out what is causing the slowness and explain it with the numbers you measured. Don't change any code yet.
```

**Tip:** type only one letter during the trace. When we asked the AI to type a whole word, the Chrome tab ran out of memory.

### Bug 2: The warehouse box never loads

The grey box under the title always says "Loading warehouse info...".

```text
Users say the grey box under the dashboard title always shows "Loading warehouse info..." and never shows the warehouse details. Use the angular-cli MCP tools to start the dev server, then use the chrome-devtools MCP tools to open the app, check the console messages and network requests, and find out why. Explain the cause, but don't change any code yet.
```

### Bug 3: The low stock numbers don't match

The "Low stock" card shows 1902, but ticking "Show low stock only" lists only 981 items.

```text
Users say the "Low stock" card shows 1902, but when they tick "Show low stock only" the list shows only 981 items. Use the angular-cli MCP tools to start the dev server if it isn't running, and use the chrome-devtools MCP tools to open the app and confirm the problem in the browser. Then find the cause, fix it with the smallest change, and add a unit test that would catch this problem. Run the tests with the angular-cli MCP tools. Finally, check in the browser again that the filtered list now matches the card. Only fix this problem; don't change anything else, even if you notice other issues.
```

**Spoiler:** the AI's fix and test for Bug 3 are on the `fix/low-stock-filter` branch.

---

## Before you use this on a real project

- Use the `--isolated` option, or a separate Chrome profile, so the AI never works in a browser signed in to real accounts.
- Point the AI at a local or test environment, not production.
- Review every code change before you commit it.

---

## License

MIT
