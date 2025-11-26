# Quick Start Guide

## Installation in 3 Steps

### 1. Install Dependencies
```bash
cd obsidian-mcp
npm install
```

### 2. Configure Claude Desktop

Edit your Claude Desktop config file and add:

**Find your config file:**
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

**Add this configuration:**
```json
{
  "mcpServers": {
    "obsidian": {
      "command": "node",
      "args": [
        "/FULL/PATH/TO/obsidian-mcp/index.js"
      ],
      "env": {
        "OBSIDIAN_VAULT_PATH": "/FULL/PATH/TO/YOUR/OBSIDIAN/VAULT"
      }
    }
  }
}
```

⚠️ **Replace both paths with your actual full paths!**

### 3. Restart Claude Desktop

Completely quit and restart Claude Desktop.

## Test It

Try asking Claude:
- "List all the notes in my Obsidian vault"
- "Read my latest note"
- "Create a test note called 'Hello.md' with the content 'Hello from Claude!'"

## Need Help?

See the full README.md for detailed troubleshooting and usage examples.
