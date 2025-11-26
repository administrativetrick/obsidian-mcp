# Contributing to Obsidian MCP Server

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue on GitHub with:
- A clear, descriptive title
- Steps to reproduce the issue
- Expected behavior vs actual behavior
- Your environment (OS, Node.js version, Claude Desktop version)
- Relevant logs from `~/Library/Logs/Claude/` or `%APPDATA%\Claude\logs\`

### Suggesting Features

Feature suggestions are welcome! Please create an issue with:
- A clear description of the feature
- Why this feature would be useful
- Any implementation ideas you have

### Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test your changes thoroughly
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Development Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/obsidian-mcp-server.git
cd obsidian-mcp-server

# Install dependencies
npm install

# Test locally
OBSIDIAN_VAULT_PATH="/path/to/vault" node index.js
```

### Code Style

- Use ES6+ syntax
- Follow existing code formatting
- Add comments for complex logic
- Keep functions focused and single-purpose

### Testing

Before submitting a PR:
- Test all CRUD operations (read, write, append, delete)
- Test search functionality
- Test with different vault structures
- Verify security constraints (can't access files outside vault)

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## Questions?

Feel free to open an issue for any questions about contributing!
