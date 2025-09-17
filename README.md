# VSCodeVIM Auto Esc

A Visual Studio Code extension that automatically escapes Insert mode when changes between pages/tabs.

## Prerequisites

-   **Node.js**: Version 20.x or higher (LTS recommended)
-   **Visual Studio Code**: Latest stable version

## Local Extension Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/vscode-auto-esc.git
cd vscode-auto-esc
```

### 2. Install VSCode Extension CLI (if not already installed)

```bash
npm install -g @vscode/vsce
```

### 3. Create VSIX Package

```bash
vsce package
```

This will create a `.vsix` file that can be installed manually.

### 4. Install Packaged Extension

```bash
code --install-extension vscode-auto-esc-*.vsix
```

or

`F1 -> Install from VSIX --> Select your compiled .vsix package`
