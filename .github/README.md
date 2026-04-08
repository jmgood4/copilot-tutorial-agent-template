# GitHub Configuration Files

This directory contains all the VS Code Copilot agent, instruction, and prompt files for the tutorial template.

## Files

### **Agent Files** (`agents/`)

- **`tutorial-generator.agent.md`** — Template for a Tutorial Generator agent
  - Specifies agent behavior, constraints, and approach
  - Used as the basis for project-specific agent generation
  - Copy and customize for your use case

### **Instruction Files** (`instructions/`)

- **`tutorials-formatting.instructions.md`** — Template for formatting instructions
  - Defines code style and markdown formatting rules
  - Syntax highlighting and code example templates
  - Applied automatically by VS Code to matching files
  - Supports multiple programming languages

### **Prompt Files** (`prompts/`)

- **`code-review-education.prompt.md`** — Educational code review prompt
  - Analyzes code and explains patterns and best practices
  - Useful for learning-focused code reviews
  - Can be used alongside the Tutorial Generator agent

### **Meta-Agent Files** (⭐ New)

- **`agent-generator.prompt.md`** — The meta-prompt for generating project-specific agents
  - Analyzes your project and creates customized agent files
  - Main entry point for the meta-agent workflow
  - Reference this when you want to create a tutorial agent for your project
  - See `AGENT_GENERATION.md` for instructions

- **`AGENT_GENERATION.md`** — Complete guide to the agent generation workflow
  - Explains both the fork-and-customize approach and the auto-generate approach
  - Step-by-step instructions for using the agent generator
  - Troubleshooting and examples

- **`CONFIG_SCHEMA.json`** — JSON schema for `.tutorial-config.json`
  - Defines the structure of generated configuration files
  - Used by IDEs for validation and autocompletion
  - Includes examples of valid configurations

## How Files Are Used

### For Users Following Option 1 (Auto-Generate)

1. User references `agent-generator.prompt.md` in Copilot Chat
2. That prompt generates customized versions of:
   - `agents/tutorial-generator.agent.md` → `tutorial-generator-custom.agent.md`
   - `instructions/tutorials-formatting.instructions.md` → `tutorials-formatting-custom.instructions.md`
3. User also gets `.tutorial-config.json` documenting their project

### For Users Following Option 2 (Fork & Customize)

1. User clones this template to their own project
2. User manually customizes these files directly:
   - `agents/tutorial-generator.agent.md`
   - `instructions/tutorials-formatting.instructions.md`
3. User imports customized files into VS Code
4. User creates tutorials using the customized agent

## Integration with VS Code

### Importing Agents
1. Copy `.agent.md` file to: `~/.vscode/extensions/github.copilot-chat-VERSION/assets/prompts/agents/`
2. Agent appears in VS Code Copilot Chat's agent selector

### Importing Instructions
1. Copy `.instructions.md` file to: `~/.vscode/extensions/github.copilot-chat-VERSION/assets/prompts/instructions/`
2. Formatting rules apply automatically to matching files

### Importing Prompts
1. Save `.prompt.md` file locally for reference
2. Reference in Copilot Chat as needed

See [../SETUP.md](../SETUP.md) for detailed VS Code integration instructions.

## File Naming Conventions

- **`.agent.md`** — Copilot agent definition
- **`.instructions.md`** — Formatting and style instructions
- **`.prompt.md`** — Standalone prompt or educational guide
- **`DESCRIPTION.md`** — Documentation and guides
- **`.json`** — Configuration and schema files

## References

- [Agent Template](agents/tutorial-generator.agent.md)
- [Formatting Instructions Template](instructions/tutorials-formatting.instructions.md)
- [Agent Generation Guide](AGENT_GENERATION.md)
- [Main README](../README.md)
- [Setup Guide](../SETUP.md)
