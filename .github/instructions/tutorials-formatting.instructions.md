---
description: "Apply consistent formatting to all tutorial and learning example files across the tutorials/ directory. Ensures clear, professional documentation structure and well-formatted code examples. Customize applyTo patterns and code examples for your project's specific language(s)."
applyTo: ["tutorials/**/*.md", "tutorials/**/*.js", "tutorials/**/*.ts", "tutorials/**/*.tsx", "tutorials/**/*.py", "tutorials/**/*.java", "tutorials/**/*.cpp", "tutorials/**/*.c", "tutorials/**/*.h", "tutorials/**/*.gd", "tutorials/**/*.rs", "tutorials/**/*.go", "tutorials/**/*.cs"]
---

# Tutorial Documentation Formatting Standards

## Markdown Files (.md)

### Structure
- **Use H1 (#)** only for the main title at the very top
- **Use H2 (##)** for major sections (Overview, Prerequisites, Concepts, Examples, Exercises, etc.)
- **Use H3 (###)** for subsections and detailed topics
- **Use H4 (####)** or lower only for nested details

### Format Requirements

```markdown
# Tutorial Title

## Overview
Brief 2-3 sentence summary of what will be learned.

## Prerequisites
- Concept or skill required
- Any setup needed

## Core Concepts
### Concept Name
Clear explanation with context.

## Code Examples
### Example Title
Brief description of what this demonstrates.

\`\`\`language
code here
\`\`\`

## Common Pitfalls
- Mistake to avoid
- Why it matters

## Practice Exercise
Description of hands-on task to reinforce learning.

## Further Reading
- [Resource Title](url)
- [Another Resource](url)
```

### Lists & Formatting
- Use **bold** for emphasis on key terms or important concepts
- Use `inline code` for variable names, function names, file paths
- Use `-` for unordered lists, `1.` for ordered lists
- Maintain consistent spacing: one blank line between sections

## Code Example Files

### File Naming
- `example-<concept>.<ext>` (e.g., `example-factory-pattern.js`)
- `sample-<use-case>.<ext>` (e.g., `sample-async-error-handling.py`)

### Structure
1. **File-level comment** explaining the example's purpose
2. **Comments before each section** explaining what it demonstrates
3. **Comments inline** for non-obvious logic (but keep code self-documenting)
4. **Trailing comment** with learning objectives or key takeaways

### Code Style
- Follow your project's existing code conventions and linting rules
- Maintain consistent indentation (match project settings)
- Use clear, descriptive variable and function names
- Include one fully-working example that can be learned from

### Example Templates

**JavaScript/TypeScript:**

```javascript
/**
 * Demonstrates the Factory Pattern for creating database connections.
 * 
 * Learning Objectives:
 * - Understand how factories encapsulate object creation
 * - Learn when to use factories vs constructors
 * - See how factories reduce dependency coupling
 */

// ==================== Base Factory ====================
// The factory function is the creator; clients don't instantiate directly
function connectionFactory(type, config) {
  // Each type determines creation logic
  switch (type) {
    case 'mysql':
      return new MySQLConnection(config);
    case 'postgres':
      return new PostgreSQLConnection(config);
    default:
      throw new Error(`Unknown connection type: ${type}`);
  }
}

// ==================== Usage Example ====================
// Notice: We request what we need, not how to create it
const dbConnection = connectionFactory('postgres', { host: 'localhost' });
```

**Python:**

```python
"""
Demonstrates the Factory Pattern for creating database connections.

Learning Objectives:
- Understand how factories encapsulate object creation
- Learn when to use factories vs constructors
- See how factories reduce dependency coupling
"""

# ==================== Base Factory ====================
# The factory function is the creator; clients don't instantiate directly
def connection_factory(conn_type, config):
    """Factory for creating different database connections."""
    # Each type determines creation logic
    if conn_type == 'mysql':
        return MySQLConnection(config)
    elif conn_type == 'postgres':
        return PostgreSQLConnection(config)
    else:
        raise ValueError(f"Unknown connection type: {conn_type}")

# ==================== Usage Example ====================
# Notice: We request what we need, not how to create it
db_connection = connection_factory('postgres', {'host': 'localhost'})
```

**C++:**

```cpp
/**
 * Demonstrates the Factory Pattern for creating database connections.
 * 
 * Learning Objectives:
 * - Understand how factories encapsulate object creation
 * - Learn when to use factories vs constructors
 * - See how factories reduce dependency coupling
 */

// ==================== Base Factory ====================
// The factory class creates the appropriate connection type
class ConnectionFactory {
public:
    static std::unique_ptr<Connection> create(
        const std::string& type, 
        const Config& config) {
        // Each type determines creation logic
        if (type == "mysql") {
            return std::make_unique<MySQLConnection>(config);
        } else if (type == "postgres") {
            return std::make_unique<PostgreSQLConnection>(config);
        }
        throw std::invalid_argument("Unknown connection type: " + type);
    }
};

// ==================== Usage Example ====================
// Notice: We request what we need, not how to create it
auto db_connection = ConnectionFactory::create("postgres", config);
```

**GDScript (Godot):**

```gdscript
## Demonstrates the Factory Pattern for creating game entities.
##
## Learning Objectives:
## - Understand how factories encapsulate object creation
## - Learn when to use factories vs direct instantiation
## - See how factories reduce dependency coupling

# ==================== Base Factory ====================
# The factory class creates the appropriate entity type
class_name EntityFactory
extends Node

# Factory method creates the appropriate entity
static func create(entity_type: String, parent: Node) -> Node:
	# Each type determines creation logic
	match entity_type:
		"player":
			return _create_player(parent)
		"enemy":
			return _create_enemy(parent)
		_:
			push_error("Unknown entity type: " + entity_type)
			return null

static func _create_player(parent: Node) -> Player:
	var player = Player.new()
	parent.add_child(player)
	return player

# ==================== Usage Example ====================
# Notice: We request what we need, not how to create it
var player = EntityFactory.create("player", self)
```

**Customize these examples** for your project's specific language and style conventions.

## Images & Diagrams
- Place images in `tutorials/assets/` with descriptive names
- Reference with relative paths: `![Description](assets/diagram-pattern.png)`
- Include alt text for accessibility

## Multi-Language Customization

This template is designed to work with multiple programming languages. To customize for your project:

1. **Update the `applyTo` patterns** at the top of this file to include your language extensions
2. **Replace code examples** with examples in your primary language(s)
3. **Adjust naming conventions** to match your language's style (snake_case vs camelCase, etc.)
4. **Reference your framework/engine** where relevant (Godot, SFML, Django, React, etc.)

Common file extensions to consider:
- Web: `.js`, `.ts`, `.jsx`, `.tsx`
- Python: `.py`
- C/C++: `.cpp`, `.c`, `.h`, `.hpp`
- C#: `.cs`
- Java: `.java`
- Go: `.go`
- Rust: `.rs`
- GDScript: `.gd`

## Consistency Checks
- [ ] All titles follow capitalization rules (Title Case for H1/H2)
- [ ] Code blocks specify language syntax highlighting
- [ ] No orphaned headings (every H3 has an H2 parent)
- [ ] Links are tested and use relative paths when possible
- [ ] Examples are runnable and tested before committing
- [ ] Code examples match your project's language and style conventions
