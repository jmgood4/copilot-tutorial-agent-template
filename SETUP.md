# Project Setup Guide

Welcome! This is a **template repository** for creating custom Tutorial Generator agents integrated with your project. Follow this guide to customize it for your specific project, language(s), and VS Code setup.

## Quick Start

### 1. Customize the Root Project

First, update the project metadata to reflect your project:

- [ ] Rename the repository to match your project (e.g., `my-project-tutorials`, `godot-learning-hub`)
- [ ] Update this file's contents below
- [ ] Update `package.json` or your project's manifest file

### 2. Update Project Metadata

Edit the files below to reference YOUR project instead of this template:

**In `.github/agents/tutorial-generator.agent.md`:**
- Update the description to reference your project domain
- Modify constraints if you have different code directories (e.g., `/godot/scripts`, `/src/cpp`)
- Add language/framework-specific guidance in the "Approach" section

**In `.github/instructions/tutorials-formatting.instructions.md`:**
- Update code block examples to match your project's language(s)
- Add file extensions for your languages to `applyTo` glob patterns
- Adjust code style guidelines to match your project conventions

**In `.github/prompts/code-review-education.prompt.md`:**
- Customize to reference your project's architecture
- Add framework or domain-specific patterns to analyze

### 3. Create Project-Specific Tutorial Content

Tutorials are organized by topic in `tutorials/`:

```
tutorials/
├── fundamentals/          # Core concepts in your domain
├── design-patterns/       # Patterns used in your project type
├── best-practices/        # Best practices for your tech stack
├── examples/              # Working code examples
└── assets/                # Images, diagrams, reference materials
```

**To add tutorials:**

1. Use the **Tutorial Generator** Copilot agent to create tutorials
2. Or manually create `.md` files following [TUTORIAL_TEMPLATE.md](tutorials/TUTORIAL_TEMPLATE.md)
3. Place code examples in the appropriate subdirectory
4. Store diagrams/images in `tutorials/assets/`

**Example requests for the Tutorial Generator:**

- *"Create a tutorial on singletons in C++ using SFML"*
- *"Write a best practices guide for Godot scene composition"*
- *"Generate code examples for the Observer pattern in Godot GDScript"*

### 4. Configure VS Code Integration

#### Import the Custom Agent

1. Copy `.github/agents/tutorial-generator.agent.md` to your VS Code user profile:
   - **Linux/Mac**: `~/.vscode/extensions/github.copilot-chat-VERSION/assets/prompts/agents/`
   - **Windows**: `%AppData%\Code\User\extensions\github.copilot-chat-VERSION\assets\prompts\agents\`
   
   Or use VS Code Copilot Chat's custom agent import feature.

2. The agent will now appear in Copilot Chat's agent selector.

#### Import Custom Instructions

1. Copy `.github/instructions/tutorials-formatting.instructions.md` to your VS Code folder:
   - **Linux/Mac**: `~/.vscode/extensions/github.copilot-chat-VERSION/assets/prompts/instructions/`
   - **Windows**: `%AppData%\Code\User\extensions\github.copilot-chat-VERSION\assets\prompts\instructions\`

2. The formatting rules will apply to all files matching the `applyTo` patterns.

#### Import Custom Prompts (Optional)

1. Save `.github/prompts/code-review-education.prompt.md` for quick access
2. Reference it when analyzing code with the Tutorial Generator agent

### 5. Customize for Your Language(s)

Update files to match your project's programming language(s):

**For Godot + GDScript:**
- Add `.gd` extension to `tutorials-formatting.instructions.md`
- Update example templates to show GDScript code
- Create `best-practices/godot/` with Godot-specific patterns

**For C++ + SFML:**
- Add `.cpp`, `.h` extensions
- Provide C++ style guidelines in formatting instructions
- Create design pattern examples using your C++ conventions

**For Other Languages:**
- Update the `applyTo` glob patterns in formatting instructions
- Add code style examples in the formatting file
- Create tutorial examples in your language

### 6. Use the Tutorial Generator Agent

Once configured:

1. **In VS Code Copilot Chat**, select the **Tutorial Generator** agent
2. **Request tutorials** for your project:
   - *"Create a tutorial on the Observer Pattern for my Godot project"*
   - *"Write a best practices guide for C++ error handling with SFML"*
   - *"Generate code examples for dependency injection in my project"*

3. **Review code with education focus**:
   - Use the Code Review Education prompt to analyze your codebase
   - Understand patterns and best practices in your existing code

### 7. Organize and Maintain Tutorials

#### Creating Learning Paths

Group related tutorials to guide learners:

```markdown
## Learning Path: Beginner to Intermediate

1. [Variables and Types](fundamentals/variables.md)
2. [Control Flow](fundamentals/control-flow.md)
3. [Functions and Scope](fundamentals/functions.md)
4. [Object-Oriented Design](design-patterns/oop-basics.md)
5. [Common Patterns](design-patterns/common-patterns.md)
```

#### Adding Assets and Diagrams

Store visual aids in `tutorials/assets/`:
- Use descriptive names: `diagram-observer-pattern.png`
- Include PNG, SVG, or Mermaid diagrams
- Reference with relative paths in tutorials

#### Keeping Content Fresh

- Review and update tutorials quarterly
- Incorporate feedback from your team
- Add new tutorials when you discover useful patterns

## Examples of Customization

### Godot + GDScript Template

After setup, your template supports requests like:
- *"Create a tutorial on Godot's signal system"*
- *"Explain the game loop architecture in my Godot project"*
- *"Generate examples of state machines in GDScript"*

### C++ + SFML Template

After setup, requests like:
- *"Create a tutorial on SFML window management"*
- *"Write a best practices guide for C++ memory management in game development"*
- *"Generate examples of entity-component systems in C++"*

## Troubleshooting

### Agent Not Appearing in Copilot Chat
- Ensure the file is in the correct VS Code extensions folder
- Check file name matches `.agent.md` pattern
- Restart VS Code

### Formatting Instructions Not Applied
- Verify `applyTo` glob patterns match your file paths
- Check file extensions are included
- Ensure instructions file is in the correct location

### Custom Prompts Not Available
- Prompts are referenced manually; save them to your VS Code user prompts folder
- Or include them in the `.github/prompts/` directory for team access

## Next Steps

1. ✅ Customize all metadata files in `.github/`
2. ✅ Import agent and instructions into VS Code
3. ✅ Create your first tutorial using the Tutorial Generator agent
4. ✅ Build up your learning materials library
5. ✅ Share the configured template with your team

---

**For Questions**: Refer to [README.md](README.md) for project overview and [tutorials/README.md](tutorials/README.md) for content guidelines.
