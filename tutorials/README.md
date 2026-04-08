# Learning Tutorials

A collection of tutorials, design pattern explanations, code examples, and best practices guides organized for your project. This directory is where the Tutorial Generator agent creates learning materials.

## Directory Structure

```
tutorials/
├── fundamentals/          # Core concepts and foundational knowledge
├── design-patterns/       # Detailed explanations of design patterns with examples
├── best-practices/        # Best practices, guidelines, and anti-patterns
├── examples/              # Runnable code examples and sample implementations
├── assets/                # Images, diagrams, and supporting media
├── README.md              # This file
├── TUTORIAL_TEMPLATE.md   # Template for creating new tutorials
└── EXAMPLE_TEMPLATE.*     # Template for code examples
```

## Creating Tutorials

### Using the Tutorial Generator Agent

Use the **Tutorial Generator** agent in VS Code Copilot Chat to create learning materials:

1. Open VS Code Copilot Chat
2. Select the **Tutorial Generator** agent from the agent selector
3. Request a tutorial:
   - *"Create a tutorial on the Observer Pattern"*
   - *"Write a best practices guide for error handling in [your language]"*
   - *"Generate a learning module on [pattern/concept]"*
   - *"Create examples of [design pattern] in [language]"*

### Manual Creation

If you prefer to write tutorials manually:

1. Copy [TUTORIAL_TEMPLATE.md](TUTORIAL_TEMPLATE.md) to the appropriate subdirectory
2. Follow the structure: Overview → Prerequisites → Concepts → Examples → Exercises → Further Reading
3. Use consistent formatting (enforced by formatting instructions in `.github/`)
4. Store code examples in the `examples/` folder

### Organizing Your Tutorials

Place tutorials in the appropriate category:

- **fundamentals/** — Core language/framework concepts
  - Variables, functions, scope, async patterns, language features, etc.
  
- **design-patterns/** — Gang of Four and architectural patterns
  - Factory, Observer, Strategy, Singleton, MVC, Command, State, etc.
  
- **best-practices/** — Guidelines, conventions, and proven approaches
  - Code organization, error handling, testing, documentation, performance
  
- **examples/** — Full, working code samples
  - Runnable implementations of patterns and concepts
  - One file per concept/pattern; follow EXAMPLE_TEMPLATE

- **assets/** — Diagrams, images, and reference materials
  - Save with descriptive names: `diagram-pattern-name.png`
  - Reference with relative paths: `assets/diagram.png`

## Content Guidelines

### Formatting Standards

All tutorials follow consistent formatting:
- **Structure**: Overview → Prerequisites → Core Concepts → Code Examples → Common Pitfalls → Practice Exercise → Summary → Further Reading
- **Code blocks**: Must specify language for syntax highlighting
- **Well-commented**: Self-documenting code with explanations for non-obvious logic
- **Project conventions**: Follow your project's coding style and naming

See [EXAMPLE_TEMPLATE.*](#) and [TUTORIAL_TEMPLATE.md](TUTORIAL_TEMPLATE.md) for examples.

### Multi-Language Support

This template supports tutorials in any programming language:

- **JavaScript/TypeScript** — Web and Node.js projects
- **Python** — Data science, scripting, backend
- **C++ / C** — Performance-critical systems, game engines
- **GDScript** — Godot game development
- **Java** — Enterprise and Android
- **Rust, Go, C#** — Or any other language

Each tutorial should specify its language clearly.

## Using These Tutorials

### Learning Paths

Suggested progression for different skill levels:

**Beginners:**
1. Read `fundamentals/` tutorials for core language concepts
2. Study `design-patterns/` for architectural understanding
3. Review `best-practices/` for professional standards

**Intermediate Developers:**
1. Focus on `design-patterns/` to strengthen architectural skills
2. Deep-dive into `best-practices/` to refine code quality
3. Study `examples/` to learn from well-implemented patterns

**Advanced Developers:**
1. Use `Code Review Education` prompt to analyze your codebase
2. Contribute new tutorials and patterns you discover
3. Create project-specific variations on common patterns

### Code Review and Learning

Use the **Code Review Education** prompt (in `.github/prompts/`) to:
- Analyze your existing code and learn what patterns you're already using
- Understand why certain practices are important in your context
- Identify improvement opportunities

## Tips for Learning

- **Practice actively**: Don't just read—implement the concepts
- **Revisit tutorials**: Re-read after building something with the concept
- **Use exercises**: Complete practice exercises to reinforce learning
- **Combine resources**: Connect related tutorials for deeper understanding
- **Share knowledge**: Create tutorials on patterns you discover in your codebase

## Maintaining Your Tutorials

- Keep tutorials synchronized with your project's current conventions
- Update examples when your project's style changes
- Remove outdated patterns and practices
- Add tutorials for new patterns your team discovers
- Get team feedback on tutorial clarity

## Questions?

- **Setup and configuration** → See [../SETUP.md](../SETUP.md)
- **Tutorial format and structure** → See [TUTORIAL_TEMPLATE.md](TUTORIAL_TEMPLATE.md)
- **Code example format** → See [EXAMPLE_TEMPLATE.*](EXAMPLE_TEMPLATE.js)
- **Formatting rules** → See [../.github/instructions/tutorials-formatting.instructions.md](../.github/instructions/tutorials-formatting.instructions.md)

---

**Build rich learning materials for your project!**
