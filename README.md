# Interactive Script Launcher

**Category**: CLI Tool

An interactive terminal-based launcher for browsing and executing Python scripts with a beautiful TUI.

## Features (Planned)
- Interactive menu navigation
- Category-based script browsing
- Script preview and documentation
- Argument input with validation
- Execution history
- Favorites and recent scripts
- Fuzzy search

## Installation

```bash
npm install -g interactive-script-launcher
```

## Usage

```bash
isl              # Launch interactive menu
isl --category   # Browse by category
isl --recent     # Show recent scripts
isl --favorites  # Show favorited scripts
```

## Tech Stack
- Node.js + Inquirer.js
- Blessed/Ink for TUI
- Chalk for colors
- Fuse.js for fuzzy search

## Project Structure

```
ISL/
├── src/
│   ├── prompts/        # Inquirer prompts
│   ├── utils/          # Utilities
│   └── index.js        # Entry point
├── bin/
│   └── isl             # Executable
└── package.json
```

## License

MIT
