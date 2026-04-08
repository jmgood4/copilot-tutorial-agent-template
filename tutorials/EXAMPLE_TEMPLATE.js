/**
 * EXAMPLE TEMPLATE (JavaScript/TypeScript version)
 * 
 * This is a template for creating code examples. Customize the language
 * and syntax for your project (Python, C++, GDScript, etc.).
 * 
 * USAGE:
 * 1. Copy this file to examples/example-[concept].js (or your language)
 * 2. Replace [Concept Name] with your specific concept
 * 3. Follow the structure below
 * 4. Use language appropriate syntax (switch to .py, .cpp, .gd, etc. as needed)
 */

/**
 * Example: [Concept Name]
 * 
 * This file demonstrates [what this example teaches].
 * 
 * Learning Objectives:
 * - Understand [concept 1]
 * - Learn when to use [this pattern/approach]
 * - See how [concept] improves code quality
 * 
 * Key Takeaways:
 * - [Main learning point 1]
 * - [Main learning point 2]
 * - [Main learning point 3]
 */

// ==================== SECTION 1: BASIC CONCEPT ====================
// This section introduces the fundamental idea

/**
 * A simple, clear example of the core concept.
 * 
 * Why this approach:
 * - Solves [specific problem]
 * - Makes code more [readable/maintainable/efficient]
 * - Follows [principle or pattern] best practices
 */
function basicExample() {
  // Implementation with clear comments for non-obvious parts
  const result = 'example';
  return result;
}

// ==================== SECTION 2: PRACTICAL USAGE ====================
// Real-world application of the concept

/**
 * How you would actually use this in your code.
 * This is closer to production-ready usage.
 */
class PracticalImplementation {
  constructor(config) {
    this.config = config;
  }

  // Method demonstrates the pattern in a realistic scenario
  process(data) {
    // Implementation details
    return data;
  }
}

// ==================== SECTION 3: COMMON MISTAKES ====================
// What NOT to do and why

/**
 * ❌ AVOID THIS - This demonstrates a common pitfall
 * 
 * Problem: [Why this approach is problematic]
 * Impact: [What goes wrong in production]
 * Solution: See the correctExample() function below
 */
function pitfallExample() {
  // This code works but violates [principle]
  // Example of what NOT to do
  return 'bad approach';
}

/**
 * ✅ CORRECT APPROACH - The right way to handle this
 * 
 * Why this works:
 * - [Benefit 1]
 * - [Benefit 2]
 */
function correctExample() {
  // This is the recommended approach
  return 'good approach';
}

// ==================== SECTION 4: FULL EXAMPLE ====================
// A complete, runnable example demonstrating everything together

/**
 * Complete example bringing together all concepts.
 * This should be fully functional and demonstrate the pattern end-to-end.
 */
class CompleteExample {
  constructor(name, options = {}) {
    this.name = name;
    this.options = options;
  }

  // Core functionality
  execute(input) {
    // Step 1: Validate
    if (!input) {
      throw new Error('Input is required');
    }

    // Step 2: Process
    const processed = this.process(input);

    // Step 3: Return
    return processed;
  }

  // Helper method
  process(data) {
    // Implementation follows best practices
    return data;
  }
}

// ==================== USAGE & TESTING ====================
// How to use this example

// Create an instance
const example = new CompleteExample('MyExample', { verbose: true });

// Use it
try {
  const result = example.execute('test data');
  console.log('Success:', result);
} catch (error) {
  console.error('Error:', error.message);
}

// ==================== LEARNING POINTS ====================
/*
 * KEY TAKEAWAYS FROM THIS EXAMPLE:
 * 
 * 1. Structure: The pattern is organized into clear sections for readability
 * 2. Comments: Non-obvious logic is explained; obvious code is not
 * 3. Error Handling: Always validate input and handle errors gracefully
 * 4. Clarity: Code is written for humans to read, machines to execute
 * 5. Best Practices: Follows [naming conventions, SOLID principles, etc.]
 * 
 * WHEN TO USE THIS PATTERN:
 * - [Scenario 1]
 * - [Scenario 2]
 * - [Scenario 3]
 * 
 * FURTHER EXPLORATION:
 * - Study examples/ folder for variations on this pattern
 * - Read design-patterns/ for theoretical background
 * - Check best-practices/ for related guidelines
 */
