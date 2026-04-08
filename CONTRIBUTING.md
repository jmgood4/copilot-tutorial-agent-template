# Contributing to Copilot Tutorial Agent Template

Thank you for your interest in improving this template! This document describes how to contribute.

## How to Contribute

### For Template Improvements

If you'd like to improve the template itself (agent definitions, formatting instructions, example templates):

1. **Fork** the repository
2. **Create a branch** for your improvement
3. **Make changes** to the relevant files in `.github/` or `tutorials/`
4. **Test** your changes with the agent generator
5. **Submit a pull request** with a clear description of improvements

### For New Examples or Tutorials

The `tutorials/` directory contains example tutorials and templates. You can:

1. **Add new tutorials** following the structure in `tutorials/TUTORIAL_TEMPLATE.md`
2. **Contribute code examples** in the appropriate subdirectory (`fundamentals/`, `design-patterns/`, etc.)
3. **Improve existing documentation**
4. **Add language-specific examples** (we support all languages!)

### For New Features

Have an idea for a new feature? 

1. **Open an issue** describing the feature
2. **Discuss** the design with maintainers
3. **Implement** following the project's patterns
4. **Submit a pull request** referencing the issue

## Development Guidelines

### Agent File Improvements

- Follow the YAML frontmatter format in existing agents
- Keep descriptions clear and concise
- Test constraints to ensure they're accurate and helpful
- Reference actual template capabilities

### Formatting Instructions

- Add language support by extending `applyTo` patterns
- Include code examples in each supported language
- Keep style guidelines consistent with industry standards
- Document breaking changes clearly

### Documentation

- Use clear, beginner-friendly language
- Include code examples and screenshots where helpful
- Keep file structure consistent
- Link to related documentation

## Testing Your Changes

### If modifying the agent:

1. Copy the modified `.agent.md` to your VS Code extensions
2. Test it with the Tutorial Generator
3. Generate a tutorial and verify output quality
4. Check that constraints are enforced

### If modifying formatting instructions:

1. Copy the modified `.instructions.md` to your VS Code
2. Create test tutorial files in each supported language
3. Verify formatting is applied correctly
4. Ensure code style guidelines are followed

### If modifying the agent generator:

1. Run through the agent generator flow
2. Verify it generates valid agent and instructions files
3. Check the generated `.tutorial-config.json` is valid JSON
4. Test with different project types

## Code of Conduct

Please be respectful and constructive in all interactions. We welcome diverse perspectives and experiences.

## Questions?

- **Open an issue** for questions or discussions
- **Check existing issues** — your question may already be answered
- **Review SETUP.md** for common customization questions

## Process

1. One of us reviews your pull request
2. We may request changes or ask clarifying questions
3. Once approved, we'll merge and you're done! (Your contribution will be credited)

Thank you for contributing to making tutorial agent generation better for everyone! 🎉
