#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get vault path from environment variable
const VAULT_PATH = process.env.OBSIDIAN_VAULT_PATH;

if (!VAULT_PATH) {
  console.error("Error: OBSIDIAN_VAULT_PATH environment variable is not set");
  process.exit(1);
}

// Verify vault exists
try {
  await fs.access(VAULT_PATH);
} catch (error) {
  console.error(`Error: Vault path does not exist: ${VAULT_PATH}`);
  process.exit(1);
}

const server = new Server(
  {
    name: "obsidian-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Helper function to resolve vault path
function resolveVaultPath(filePath) {
  const resolved = path.resolve(VAULT_PATH, filePath);
  // Security check: ensure path is within vault
  if (!resolved.startsWith(path.resolve(VAULT_PATH))) {
    throw new Error("Path must be within the Obsidian vault");
  }
  return resolved;
}

// Helper function to get relative path from vault root
function getRelativePath(absolutePath) {
  return path.relative(VAULT_PATH, absolutePath);
}

// Helper function to recursively search files
async function searchFiles(dir, query, results = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    // Skip hidden files and folders
    if (entry.name.startsWith('.')) continue;
    
    if (entry.isDirectory()) {
      await searchFiles(fullPath, query, results);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      try {
        const content = await fs.readFile(fullPath, 'utf-8');
        const fileName = entry.name;
        
        // Search in filename or content
        if (fileName.toLowerCase().includes(query.toLowerCase()) ||
            content.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            path: getRelativePath(fullPath),
            name: fileName,
            excerpt: content.substring(0, 200)
          });
        }
      } catch (error) {
        // Skip files that can't be read
        continue;
      }
    }
  }
  
  return results;
}

// Helper function to list all notes
async function listAllNotes(dir, notes = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    // Skip hidden files and folders
    if (entry.name.startsWith('.')) continue;
    
    if (entry.isDirectory()) {
      await listAllNotes(fullPath, notes);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      const stats = await fs.stat(fullPath);
      notes.push({
        path: getRelativePath(fullPath),
        name: entry.name,
        modified: stats.mtime.toISOString()
      });
    }
  }
  
  return notes;
}

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "read_note",
        description: "Read the contents of a note in the Obsidian vault. Provide the path relative to the vault root (e.g., 'Daily Notes/2024-01-01.md' or 'Projects/MyProject.md').",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              description: "Path to the note relative to vault root",
            },
          },
          required: ["path"],
        },
      },
      {
        name: "write_note",
        description: "Create a new note or overwrite an existing note in the Obsidian vault. Provide the path relative to the vault root. Parent directories will be created if they don't exist.",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              description: "Path to the note relative to vault root",
            },
            content: {
              type: "string",
              description: "Content to write to the note",
            },
          },
          required: ["path", "content"],
        },
      },
      {
        name: "append_note",
        description: "Append content to an existing note in the Obsidian vault. If the note doesn't exist, it will be created.",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              description: "Path to the note relative to vault root",
            },
            content: {
              type: "string",
              description: "Content to append to the note",
            },
          },
          required: ["path", "content"],
        },
      },
      {
        name: "search_notes",
        description: "Search for notes in the Obsidian vault by filename or content. Returns matching notes with excerpts.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Search query to match against note names and content",
            },
          },
          required: ["query"],
        },
      },
      {
        name: "list_notes",
        description: "List all notes in the Obsidian vault with their paths and last modified dates.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "delete_note",
        description: "Delete a note from the Obsidian vault. Use with caution as this cannot be undone.",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              description: "Path to the note relative to vault root",
            },
          },
          required: ["path"],
        },
      },
      {
        name: "create_folder",
        description: "Create a new folder in the Obsidian vault. Parent directories will be created if they don't exist.",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              description: "Path to the folder relative to vault root",
            },
          },
          required: ["path"],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    const { name, arguments: args } = request.params;

    switch (name) {
      case "read_note": {
        const notePath = resolveVaultPath(args.path);
        const content = await fs.readFile(notePath, "utf-8");
        return {
          content: [
            {
              type: "text",
              text: content,
            },
          ],
        };
      }

      case "write_note": {
        const notePath = resolveVaultPath(args.path);
        // Create parent directories if they don't exist
        await fs.mkdir(path.dirname(notePath), { recursive: true });
        await fs.writeFile(notePath, args.content, "utf-8");
        return {
          content: [
            {
              type: "text",
              text: `Successfully wrote to ${args.path}`,
            },
          ],
        };
      }

      case "append_note": {
        const notePath = resolveVaultPath(args.path);
        // Create parent directories if they don't exist
        await fs.mkdir(path.dirname(notePath), { recursive: true });
        
        let existingContent = "";
        try {
          existingContent = await fs.readFile(notePath, "utf-8");
        } catch (error) {
          // File doesn't exist, will create new
        }
        
        const newContent = existingContent + (existingContent ? "\n" : "") + args.content;
        await fs.writeFile(notePath, newContent, "utf-8");
        
        return {
          content: [
            {
              type: "text",
              text: `Successfully appended to ${args.path}`,
            },
          ],
        };
      }

      case "search_notes": {
        const results = await searchFiles(VAULT_PATH, args.query);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(results, null, 2),
            },
          ],
        };
      }

      case "list_notes": {
        const notes = await listAllNotes(VAULT_PATH);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(notes, null, 2),
            },
          ],
        };
      }

      case "delete_note": {
        const notePath = resolveVaultPath(args.path);
        await fs.unlink(notePath);
        return {
          content: [
            {
              type: "text",
              text: `Successfully deleted ${args.path}`,
            },
          ],
        };
      }

      case "create_folder": {
        const folderPath = resolveVaultPath(args.path);
        await fs.mkdir(folderPath, { recursive: true });
        return {
          content: [
            {
              type: "text",
              text: `Successfully created folder ${args.path}`,
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Obsidian MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
