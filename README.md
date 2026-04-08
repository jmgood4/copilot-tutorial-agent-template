# Copilot Tutorial Agent Template

A template repository for creating **custom VS Code Copilot agents** that generate project-specific tutorials, learning modules, design pattern explanations, and best practices guides.

Perfect for:
- 🎮 Game development projects (Godot, Unreal, custom engines)
- 💻 Multi-language projects (C++, GDScript, Python, TypeScript, etc.)
- 📚 When you want team-specific learning materials
- 🤖 Building custom Copilot agents tuned to your codebase

## What This Template Provides

### Tutorial Generator Agent
A VS Code Copilot agent specialized in creating educational content. Request tutorials like:
- *"Create a tutorial on the Observer Pattern"*
- *"Write a best practices guide for error handling in my project"*
- *"Generate learning modules on SOLID principles"*

### Smart Formatting Rules
Automated formatting standards for all tutorials ensure:
- Clear structure (Overview → Concepts → Examples → Exercises)
- Consistent code examples with helpful comments
- Professional markdown formatting
- Multi-language support

### Custom VS Code Integration
- Import the agent into your Copilot Chat
- Apply formatting instructions automatically
- Create context-aware prompts for code analysis

### Learning Material Organization
Pre-built structure for tutorials:
- `fundamentals/` — Core concepts
- `design-patterns/` — Pattern explanations
- `best-practices/` — Guidelines and antipatterns
- `examples/` — Runnable code samples
- `assets/` — Diagrams and supporting media

## Quick Start — Choose Your Path

### ⭐ **Option 1: Auto-Generate for Your Project (Recommended)**

Use the **Agent Generator** to automatically create a customized Tutorial Agent for your existing project:

```
1. Have your project ready (any stage of development)
2. Open Copilot Chat and reference: .github/agent-generator.prompt.md
3. Answer questions about your tech stack and preferences
4. Receive customized agent files for your project
5. Start creating tutorials immediately
```

**Takes ~2-3 minutes. See [.github/AGENT_GENERATION.md](.github/AGENT_GENERATION.md) for full instructions.**

---

### **Option 2: Fork & Customize as a New Repository**

Use this as a template for a new tutorial repository:

```bash
git clone https://github.com/your-username/copilot-tutorial-agent-template.git my-project-tutorials
cd my-project-tutorials
```

Then follow [SETUP.md](SETUP.md) for comprehensive customization.

**Best for:** Building a dedicated tutorials repository; learning how the system works.

---

### **Option 1 (Recommended) — Get Started Now**

1. **Prepare your project** — Have source code or at least a basic structure
2. **Open Copilot Chat** — Use GitHub Copilot in VS Code
3. **Reference the Agent Generator** — Use prompt from `.github/agent-generator.prompt.md`
4. **Answer questions** — Tell it about your tech stack, style, and preferences
5. **Get your custom agent** — Receive three customized files in seconds
6. **Start creating tutorials** — Use your new agent immediately

👉 **Full guide: [.github/AGENT_GENERATION.md](.github/AGENT_GENERATION.md)**

## Project Structure

```
copilot-tutorial-agent-template/
├── .github/
│   ├── agents/
│   │   └── tutorial-generator.agent.md         # Template Copilot agent
│   ├── instructions/
│   │   └── tutorials-formatting.instructions.md # Formatting standards template
│   ├── prompts/
│   │   └── code-review-education.prompt.md    # Code analysis prompt template
│   ├── agent-generator.prompt.md               # ⭐ Meta-prompt to generate custom agents
│   ├── AGENT_GENERATION.md                     # ⭐ How to use the agent generator
│   └── CONFIG_SCHEMA.json                      # ⭐ Configuration file schema
├── tutorials/
│   ├── fundamentals/          # Core concept tutorials
│   ├── design-patterns/       # Design pattern guides
│   ├── best-practices/        # Best practices & guidelines
│   ├── examples/              # Runnable code examples
│   ├── assets/                # Images and diagrams
│   ├── README.md              # Tutorial guidelines
│   ├── TUTORIAL_TEMPLATE.md   # Template for new tutorials
│   └── EXAMPLE_TEMPLATE.js    # Template for code examples
├── SETUP.md                   # Manual setup and customization guide
└── README.md                  # This file
```

**⭐ = New meta-agent generation files**

## How It Works

### The Meta-Agent Approach

This template includes a **meta-agent** that can generate project-specific tutorial agents. Instead of manually forking and customizing, you can:

1. **Point the meta-agent at your project**
2. **It scans your code** and asks clarifying questions
3. **It generates three customized files** for your project:
   - `tutorial-generator-custom.agent.md` — Your project-specific agent
   - `tutorials-formatting-custom.instructions.md` — Your project's formatting rules
   - `.tutorial-config.json` — Configuration documenting your setup

### Two Approaches

| Need | Approach | Time | Best For |
|------|----------|------|----------|
| Quick custom agent | **Auto-generate** ⭐ | 2-3 min | Your actual project |
| Learn how it works | Fork & customize | 15-20 min | Creating tutorials repository |

Both approaches support the same tutorial generation capabilities. Choose based on your workflow.

## What Makes These Tutorials Different

The Tutorial Generator creates educational materials designed for genuine learning, not just documentation reference:

- **Starts with the "why"** — Tutorials explain the motivation and real-world context before diving into code
- **Theory meets practice** — Design principles and architectural reasoning are grounded in working examples
- **Prevents common mistakes** — A dedicated section explains pitfalls and why they fail, building error-resistant understanding
- **Hands-on practice exercises** — Each tutorial includes exercises with clear acceptance criteria to reinforce learning
- **Structured progression** — Concepts build progressively to manage cognitive load and avoid overwhelming readers
- **Integrated with your architecture** — Examples reference actual project systems and patterns, making learning immediately applicable

This educational approach means tutorials serve both as a learning resource *and* as reliable reference documentation.

## Using the Agent

### Create Tutorials

**In VS Code Copilot Chat**, with the Tutorial Generator agent selected:

```
User: "Create a tutorial on dependency injection patterns for C++"
Agent: Generates a well-structured .md file in tutorials/design-patterns/

User: "Write a best practices guide for my Godot project"
Agent: Creates content tailored to Godot GDScript with examples
```

### Analyze Existing Code

Use the included Code Review Education prompt:

```
User: "Review this code for design patterns and best practices"
Agent: Explains what patterns are used, why they matter, and key takeaways
```

### Generate Code Examples

```
User: "Generate an example of the Factory pattern in Python"
Agent: Creates a well-commented, runnable example file
```

## Customization

This template is designed to be customized for your project:

### Supported Languages
- JavaScript / TypeScript
- Python
- C++ / C
- Java
- GDScript (Godot)
- Rust
- Go
- Any language — just configure it!

### Customizable Components

1. **Agent behavior** — Modify agent constraints and approach for your domain
2. **Formatting rules** — Set code style guidelines for your project
3. **Tutorial content** — Organize by your project's architecture
4. **Code examples** — Use your project's style conventions
5. **Prompts** — Add domain-specific analysis prompts

See [SETUP.md](SETUP.md) for detailed customization instructions.

## Examples

### Godot + GDScript
```
Request: "Create a tutorial on Godot's signal system"
Result: Generates tutorial with GDScript examples in tutorials/fundamentals/
```

### C++ Game Engine
```
Request: "Write a best practices guide for entity-component systems in C++"
Result: Creates content with C++ examples matching your code style
```

### General Web Development
```
Request: "Generate a learning module on async/await patterns"
Result: Creates TypeScript/JavaScript examples in tutorials/
```

## Features

✅ **Pre-configured agent** — Ready-to-use Tutorial Generator  
✅ **Formatting automation** — Consistent style across all tutorials  
✅ **Multi-language support** — Works with any programming language  
✅ **Team sharing** — Include custom agents in your `.github/` configuration  
✅ **No code modifications** — Agent only creates tutorials, never touches production code  
✅ **Extensible** — Easy to add custom prompts and instructions  
✅ **VS Code integrated** — Works seamlessly with Copilot Chat  

## Getting Help

- **Setup issues?** → See [SETUP.md](SETUP.md)
- **Tutorial guidelines** → See [tutorials/README.md](tutorials/README.md)
- **Reference templates** → See [tutorials/TUTORIAL_TEMPLATE.md](tutorials/TUTORIAL_TEMPLATE.md)
- **Code example format** → See [tutorials/EXAMPLE_TEMPLATE.js](tutorials/EXAMPLE_TEMPLATE.js)

## Contributing

When using this template:
1. Customize it for your project (see SETUP.md)
2. Build your tutorial library
3. Consider sharing your customizations with the community

## License

MIT — Feel free to use, modify, and distribute this template for your own projects.

---

**Ready to get started?** → [Read SETUP.md](SETUP.md)
