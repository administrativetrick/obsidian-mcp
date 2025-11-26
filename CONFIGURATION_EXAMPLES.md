# Example Claude Desktop Configuration

This file shows example configurations for different operating systems.

## macOS Example

```json
{
  "mcpServers": {
    "obsidian": {
      "command": "node",
      "args": [
        "/Users/john/obsidian-mcp-server/index.js"
      ],
      "env": {
        "OBSIDIAN_VAULT_PATH": "/Users/john/Documents/MyVault"
      }
    }
  }
}
```

## Windows Example

```json
{
  "mcpServers": {
    "obsidian": {
      "command": "node",
      "args": [
        "C:/Users/John/obsidian-mcp-server/index.js"
      ],
      "env": {
        "OBSIDIAN_VAULT_PATH": "C:/Users/John/Documents/MyVault"
      }
    }
  }
}
```

## Linux Example

```json
{
  "mcpServers": {
    "obsidian": {
      "command": "node",
      "args": [
        "/home/john/obsidian-mcp-server/index.js"
      ],
      "env": {
        "OBSIDIAN_VAULT_PATH": "/home/john/Documents/MyVault"
      }
    }
  }
}
```

## Multiple Vaults

If you want to access multiple Obsidian vaults, add multiple servers:

```json
{
  "mcpServers": {
    "obsidian-personal": {
      "command": "node",
      "args": [
        "/path/to/obsidian-mcp-server/index.js"
      ],
      "env": {
        "OBSIDIAN_VAULT_PATH": "/path/to/PersonalVault"
      }
    },
    "obsidian-work": {
      "command": "node",
      "args": [
        "/path/to/obsidian-mcp-server/index.js"
      ],
      "env": {
        "OBSIDIAN_VAULT_PATH": "/path/to/WorkVault"
      }
    }
  }
}
```

## Notes

- Always use **full/absolute paths**, not relative paths like `~/` or `./`
- On Windows, you can use forward slashes `/` or escaped backslashes `\\`
- The vault path should point to the root folder of your Obsidian vault
- Make sure Node.js is in your system PATH
