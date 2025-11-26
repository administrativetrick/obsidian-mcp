# GitHub Repository Setup Guide

This guide will help you publish the Obsidian MCP Server to GitHub.

## Prerequisites

- A GitHub account
- Git installed on your computer
- The obsidian-mcp project folder

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **+** icon in the top right and select **New repository**
3. Fill in the details:
   - **Repository name**: `obsidian-mcp-server` (or your preferred name)
   - **Description**: "MCP server for integrating Obsidian with Claude Desktop"
   - **Visibility**: Choose Public or Private
   - **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **Create repository**

## Step 2: Initialize Git in Your Local Project

Open a terminal in the `obsidian-mcp` folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Obsidian MCP Server v1.0.0"

# Add your GitHub repository as remote (replace with your URL)
git remote add origin https://github.com/yourusername/obsidian-mcp-server.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Customize Your Repository

### Update package.json
Edit `package.json` and replace:
- `"url": "https://github.com/yourusername/obsidian-mcp-server.git"` with your actual GitHub URL
- `"author": "Your Name"` with your name or GitHub username

### Update README.md
Search for `yourusername` in README.md and replace with your actual GitHub username.

### Commit these changes:
```bash
git add package.json README.md
git commit -m "Update repository URLs and author info"
git push
```

## Step 4: Configure GitHub Repository Settings

1. Go to your repository on GitHub
2. Click **Settings**
3. In **General**:
   - Add topics/tags: `mcp`, `obsidian`, `claude`, `ai`, `note-taking`
   - Add a website URL if you have one
4. In **Features**:
   - Enable **Issues**
   - Enable **Discussions** (optional, for community support)

## Step 5: Add a Repository Description

On your repository's main page:
1. Click the **⚙️ gear icon** next to "About"
2. Add a description: "MCP server for integrating Obsidian with Claude Desktop"
3. Add topics: `mcp`, `obsidian`, `claude-desktop`, `knowledge-management`
4. Add the website: `https://modelcontextprotocol.io`
5. Click **Save changes**

## Step 6: Create a Release (Optional)

To create a versioned release:

1. Go to your repository on GitHub
2. Click **Releases** (on the right sidebar)
3. Click **Create a new release**
4. Fill in:
   - **Tag version**: `v1.0.0`
   - **Release title**: `v1.0.0 - Initial Release`
   - **Description**: Copy the content from CHANGELOG.md
5. Click **Publish release**

## Step 7: Share Your Project

Add a badge to your README by adding this at the top:

```markdown
[![GitHub Stars](https://img.shields.io/github/stars/yourusername/obsidian-mcp-server?style=social)](https://github.com/yourusername/obsidian-mcp-server)
```

## Making Future Updates

When you make changes:

```bash
# Make your changes to files

# Stage changes
git add .

# Commit with a descriptive message
git commit -m "Add feature: support for tags"

# Push to GitHub
git push
```

## Best Practices

1. **Write clear commit messages**: Describe what changed and why
2. **Update CHANGELOG.md**: Document all changes
3. **Respond to issues**: Engage with users who report bugs or request features
4. **Tag releases**: Use semantic versioning (v1.0.0, v1.1.0, etc.)
5. **Keep README updated**: Ensure instructions are current

## GitHub Actions

The repository includes a basic CI workflow that:
- Tests on multiple OS (Windows, macOS, Linux)
- Tests on multiple Node.js versions (18, 20)
- Runs automatically on push and pull requests

View workflow runs in the **Actions** tab on GitHub.

## Need Help?

- [GitHub Docs](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [Semantic Versioning](https://semver.org/)

## Next Steps

1. Share your repository on social media
2. Submit to MCP server directories
3. Engage with the community
4. Continue improving the project based on feedback

Happy coding! 🚀
