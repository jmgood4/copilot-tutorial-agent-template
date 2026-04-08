# GitHub Setup & Repository Template Configuration

This guide walks you through setting up this repository on GitHub as a **repository template**. This allows others to generate new repositories using your template.

## 1. Create the GitHub Repository

### On GitHub.com:

1. **Click "New"** in the top-left corner (when logged in)
2. **Fill in the details:**
   - **Repository name:** `copilot-tutorial-agent-template`
   - **Description:** *"A template repository for generating project-specific VS Code Copilot agents that create custom tutorials, learning modules, and code examples."*
   - **Visibility:** Public (so others can find and use it)
   - **Initialize repository:** Leave unchecked (you'll push existing code)

3. **Click "Create repository"**

### Or: Use GitHub CLI

```bash
gh repo create copilot-tutorial-agent-template \
  --public \
  --description "A template repository for generating project-specific VS Code Copilot agents" \
  --source=. \
  --remote=origin \
  --push
```

---

## 2. Push Your Code

Once the repository exists on GitHub:

```bash
cd /home/jmgood/Documents/Projects/copilot-tutorial-agent-template

# Add the remote (if not already done)
git remote add origin https://github.com/YOUR_USERNAME/copilot-tutorial-agent-template.git

# Create and push to main branch
git branch -M main
git push -u origin main
```

---

## 3. Configure as a Repository Template

This is the key step that makes your repo a **template** others can use.

### Via GitHub Web Interface:

1. **Go to your repository** → Settings (⚙️ icon, top-right)
2. **Look near the top** of the General settings tab
3. **Check the box:** "Template repository"
4. **It auto-saves** — no need to click Save

![Template Repository Checkbox](https://docs.github.com/assets/cb-25515/images/help/repository/template-repository-checkbox.png)

### Result:
- Your repository will now show a **"Use this template"** button instead of just "Fork"
- Users can click it to create a new repository with your files pre-populated
- Their new repo is independent and doesn't show fork relationships

---

## 4. Add Important Repository Files

### Topics (Tags)

Add topics to make your template discoverable. As of 2026, GitHub has restructured topic discovery:

**Note:** The old "Tags" tab is deprecated. Topics can now be added via:

1. **Go to Settings** → Look for topic/keyword options in repository details
2. **Or add them via the README** and let users discover through search
3. **Recommended topics for discoverability:**
   - `copilot`
   - `vscode`
   - `tutorial`
   - `agent`
   - `template`
   - `generator`
   - `learning-materials`

If you find the topics interface, add these. Otherwise, the README visibility and search keywords are sufficient.

### README Best Practices

Your README is what people see first. Make sure it has:
- ✅ Clear description of what it does
- ✅ Quick start / usage instructions
- ✅ Example of the template in action
- ✅ Link to detailed documentation

**Current README:** ✅ Already good!

---

## 5. Add Issue Templates (Optional but Recommended)

Issue templates help users report problems or request features consistently.

### Create `.github/ISSUE_TEMPLATE/` Files

**`.github/ISSUE_TEMPLATE/bug_report.md`:**

```markdown
---
name: Bug Report
about: Report an issue with the template or agent generator
title: "[BUG] "
labels: bug
assignees: ''

---

## Description
Brief description of the issue.

## Steps to Reproduce
1. 
2. 
3. 

## Expected Behavior
What should happen?

## Actual Behavior
What actually happened?

## Environment
- OS: [e.g., macOS, Windows, Linux]
- VS Code version: 
- Copilot version:
- Python version (if relevant):

## Additional Context
Any other relevant information?
```

**`.github/ISSUE_TEMPLATE/feature_request.md`:**

```markdown
---
name: Feature Request
about: Suggest an improvement to the template
title: "[FEATURE] "
labels: enhancement
assignees: ''

---

## Description
What feature would you like to see?

## Use Case
Why do you need this feature?

## Possible Solution
Any ideas on how to implement it?

## Alternatives
Other approaches you've considered?
```

**`.github/ISSUE_TEMPLATE/tutorial_request.md`:**

```markdown
---
name: Tutorial Request
about: Request a tutorial topic
title: "[TUTORIAL] Subject of tutorial"
labels: tutorial-request
assignees: ''

---

## Topic
What should the tutorial cover?

## Language/Framework
What programming language or framework should it use?

## Level
- [ ] Beginner
- [ ] Intermediate
- [ ] Advanced

## Context
Why would this tutorial be useful? Any specific use cases?

## Related Topics
Any related tutorials or patterns?
```

---

## 6. Add GitHub Actions (Optional)

You could add a workflow to validate configuration files. Create `.github/workflows/validate.yml`:

```yaml
name: Validate Configuration

on: [push, pull_request]

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Validate JSON
        run: |
          python3 -m json.tool .github/CONFIG_SCHEMA.json > /dev/null
          python3 -m json.tool .tutorial-config.example.json > /dev/null
          python3 -m json.tool .tutorial-config.example2.json > /dev/null
```

---

## 7. Create a Release (Optional but Nice)

Tag your initial release:

```bash
git tag -a v1.0.0 -m "Initial release of Copilot Tutorial Agent Template"
git push origin v1.0.0
```

Then on GitHub:
1. **Go to Releases** (right sidebar)
2. **Click "Draft a new release"**
3. **Tag version:** `v1.0.0`
4. **Title:** `v1.0.0 - Initial Release`
5. **Description:** Summarize what's included
6. **Publish release**

---

## 8. Document for Users

Add a section to your README about how users will discover and use your template:

Add to README:

```markdown
## Using This as a Template

### Option 1: Create a Repository from This Template

On GitHub:
1. Click the **"Use this template"** button
2. Name your new repository (e.g., `my-project-tutorial-agent`)
3. Click "Create repository from template"
4. Clone and get started!

### Option 2: Auto-Generate for Existing Project

See [.github/AGENT_GENERATION.md](.github/AGENT_GENERATION.md) for the recommended workflow.
```

---

## Checklist Before Going Live

- [ ] Repository is public
- [ ] All files are pushed to GitHub
- [ ] "Template repository" checkbox is checked in Settings
- [ ] Topics/tags are added
- [ ] README is clear and complete
- [ ] LICENSE is properly set (✅ Done)
- [ ] CONTRIBUTING.md is present (✅ Done)
- [ ] Example config files exist (✅ Done)
- [ ] Initial tags/releases are set (optional)
- [ ] Issue templates are configured (optional but recommended)

---

## After Going Live

**Promote your template:**
- Share on VS Code marketplace discussions
- Post on relevant communities (game dev, web dev, etc.)
- Update your GitHub profile to feature it
- Consider packaging as a VS Code extension for easier discovery

---
 near the top of General tab
- Wait a few seconds and refresh the page

**"Use this template" button isn't showing?**
- Go to Settings → Check "Template repository" checkbox
- Wait a few seconds and refresh

**Can I edit the template after it's live?**
- Yes! Users who've already used it are unaffected
- Your ongoing improvements help future users

**How do I know who's using my template?**
- GitHub shows template usage statistics
- Go to Insights → Network to see forks and usage
- Check discussions/issues for feedback

---

## What Happens When Someone Uses Your Template

1. User creates a repository from your template
2. They get a copy of all your files (without fork history)
3. Their repo is independent
4. They customize the files for their project
5. They can improve and contribute back via issues/PRs

That's it! You're helping the community. 🎉
