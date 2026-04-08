# Generating Project-Specific Tutorial Agents

This template can be used in two different ways:

## Option 1: Fork & Customize (Traditional)
Clone this template as a starting point for your project's tutorial repository. Follow [SETUP.md](../SETUP.md) to customize it.

## Option 2: Generate with the Meta-Agent ⭐ (Recommended)
Use the **agent-generator.prompt** to automatically generate a project-specific Tutorial Agent. This is faster and more accurate.

---

## Option 2: Using the Agent Generator

### What is the Agent Generator?

The agent-generator is a special prompt (`.github/agent-generator.prompt.md`) that:

1. **Analyzes your project** — Examines your code structure, languages, frameworks
2. **Asks clarifying questions** — Understands your needs and preferences
3. **Generates three files** for your project:
   - `tutorial-generator-custom.agent.md` — Your custom Copilot agent
   - `tutorials-formatting-custom.instructions.md` — Formatting rules for your languages
   - `.tutorial-config.json` — Configuration documenting your project setup

### When to Use the Agent Generator

✅ **Use this when you have:**
- A project directory (even if just a basic structure)
- An idea of what programming language(s) you're using
- A clear purpose/domain for the project

✅ **Fastest if you:**
- Have existing source code to analyze
- Can answer questions about your tech stack
- Want a completely customized agent in one go

### How to Generate Your Project Agent

**Step 1: Prepare Your Project**

Make sure your project directory exists with at least:
- A `README.md` explaining the project
- Some source code or directory structure
- (Optional) A `package.json`, `project.godot`, etc.

Example minimal structure:
```
my-project/
├── README.md
├── src/
│   └── main.py
└── examples/
```

**Step 2: Open Copilot Chat (Requires GitHub Copilot)**

In VS Code, open the Copilot Chat sidebar.

**Step 3: Reference the Agent Generator Prompt**

Use one of these approaches:

**Approach A: Direct GitHub link**

```
@workspace Use the agent generator from this template to create a custom Tutorial Generator agent for my project:
https://github.com/your-org/copilot-tutorial-agent-template/blob/main/.github/agent-generator.prompt.md

Analyze my project and generate:
1. A custom Tutorial Generator agent (.agent.md)
2. Formatting instructions (.instructions.md)
3. A configuration file (.tutorial-config.json)
```

**Approach B: Local template copy**

If you have a local copy of this template:

```
Use the agent generator prompt at: ./copilot-tutorial-agent-template/.github/agent-generator.prompt.md

Generate a custom Tutorial Generator agent for my current project.
```

**Approach C: Copilot Skills/Agents**

If installed as a skill or agent:

```
@AgentGenerator Create a tutorial agent for my project
```

**Step 4: Answer the Agent's Questions**

The agent will ask you about:
- Your project's purpose and domain
- Programming languages and frameworks
- Code organization and style preferences
- Target audience for tutorials
- Specific topics you want tutorials on

**Step 5: Review Generated Files**

The agent will provide:
1. **tutorial-generator-custom.agent.md** — Ready to use as your custom agent
2. **tutorials-formatting-custom.instructions.md** — Formatting rules for your project
3. **.tutorial-config.json** — Documents your choices

**Step 6: Save Files to Your Project**

Copy the generated files to your project:

```bash
# Create the directories if they don't exist
mkdir -p .github/agents
mkdir -p .github/instructions

# Place generated files
cp tutorial-generator-custom.agent.md .github/agents/
cp tutorials-formatting-custom.instructions.md .github/instructions/
cp .tutorial-config.json ./
```

**Step 7: Start Using Your Agent**

In Copilot Chat, select your custom Tutorial Generator agent and request tutorials:

```
"Create a tutorial on dependency injection patterns for my project"
"Write a best practices guide for error handling in Python"
"Generate examples of the factory pattern using my project's code style"
```

---

## What Gets Generated?

### `.tutorial-config.json`

A configuration file documenting your project setup. Example:

```json
{
  "projectName": "My Godot Game",
  "technologies": {
    "languages": ["GDScript"],
    "frameworks": ["Godot 4.0"]
  },
  "targetAudience": "Intermediate developers",
  "projectStructure": {
    "sourceDirectory": "res://scripts/",
    "tutorialsDirectory": "docs/tutorials/"
  },
  "desiredTopics": [
    "Scene composition patterns",
    "Signal best practices"
  ]
}
```

See [CONFIG_SCHEMA.json](CONFIG_SCHEMA.json) for the full schema.

### `tutorial-generator-custom.agent.md`

Your project-specific Copilot agent. Example excerpt:

```markdown
---
description: "Tutorial Generator for My Godot Game. Creates GDScript tutorials and best practices guides for 2D game development with Godot 4.0."
name: "My Godot Tutorial Generator"
---

## Project-Specific Customization

This agent generates tutorials for **My Godot Game**, a 2D roguelike built in GDScript.

- **Languages**: GDScript
- **Framework**: Godot 4.0
- **Key Patterns**: Scene composition, signals, resource pooling

## Constraints

- NEVER modify files in: `res://scripts/`, `res://scenes/` (production code)
- ONLY create tutorials in: `docs/tutorials/`
- Use GDScript syntax and Godot best practices
```

### `tutorials-formatting-custom.instructions.md`

Formatting rules for your project's languages/style. Example:

```markdown
---
description: "Formatting standards for GDScript tutorials in My Godot Game"
applyTo: ["docs/tutorials/**/*.md", "docs/tutorials/**/*.gd"]
---

# Tutorial Documentation Standards

## GDScript Code Style

- Indentation: 2 spaces (per Godot convention)
- Snake_case for functions and variables
- No semicolons
- Comments using # for single-line
```

---

## Comparison: Fork vs. Generate

| Aspect | Fork Template | Generate with Agent |
|--------|---------------|-------------------|
| **Setup time** | 15-20 minutes | 2-3 minutes |
| **Customization** | Manual editing | Agent asks questions |
| **Accuracy** | Depends on you | Scans your actual code |
| **Best for** | Learning how it works | Quick, accurate setup |
| **Learning curve** | Higher | Lower |
| **Flexibility** | Can edit anything | Generate, then customize |

---

## Troubleshooting

### "The agent doesn't understand my project structure"

Ensure your project has:
- A `README.md` in the project root
- Clear directory names (`src/`, `scripts/`, `lib/`, etc.)
- Some source code files the agent can analyze

### "The generated agent doesn't match my preferences"

You can manually edit the generated `.agent.md` and `.instructions.md` files. They're yours to customize!

### "I want to regenerate with different answers"

Simply run the agent generator prompt again. You'll get fresh files based on your new answers.

### "Can I use this without Copilot Chat?"

Not directly, but you can:
1. Fork the template and manually customize (Option 1)
2. Use the `.github/agent-generator.prompt.md` as a guide to manually create files
3. Use the `CONFIG_SCHEMA.json` to document your project setup manually

---

## Next Steps

Once your custom agent is generated:

1. ✅ Use it to create your first tutorial
2. ✅ Review formatting and customizations
3. ✅ Share the config file with your team
4. ✅ Iterate and improve prompts based on generated content
5. ✅ Commit `.tutorial-config.json` to version control

---

## References

- [agent-generator.prompt.md](agent-generator.prompt.md) — The meta-prompt that generates agents
- [CONFIG_SCHEMA.json](CONFIG_SCHEMA.json) — Schema for `.tutorial-config.json`
- [Tutorial Generator Template](tutorial-generator.agent.md) — The template being customized
- [SETUP.md](../SETUP.md) — Traditional fork-and-customize approach
