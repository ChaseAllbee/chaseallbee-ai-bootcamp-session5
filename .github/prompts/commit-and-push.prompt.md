---
description: "Analyze changes, generate commit message, and push to feature branch"
tools: ["read", "execute", "todo"]
---

Commit all staged changes and push to a feature branch. Follow the Git Workflow in [project instructions](../copilot-instructions.md) for conventional commit format and branch conventions.

## Instructions

**Branch name** (REQUIRED): `${input:branch-name:Enter the feature branch name, e.g. feature/add-todo-filter}`

> If no branch name was provided, stop here and ask the user for one before proceeding.

### 1 — UI Test Gate (if applicable)

If the current step includes required UI workflow, confirm that `/run-ui-tests` has been completed successfully in this session before proceeding. Do not commit if UI tests have not been run and passed.

### 2 — Review Changes

Inspect what has changed:

```bash
git diff
git status
```

Understand the scope and intent of each changed file before writing the commit message.

### 3 — Generate Commit Message

Write a conventional commit message based on the changes:

- Format: `<type>(<scope>): <short description>`
- Types: `feat`, `fix`, `chore`, `docs`, `test`, `refactor`, `style`
- Keep the subject line under 72 characters
- Add a body if the change needs explanation beyond the subject

Examples:
- `feat(todos): add filter by completion status`
- `fix(api): return 404 when todo id not found`
- `test(app): add integration tests for delete endpoint`

### 4 — Branch and Commit

```bash
# Create the branch if it doesn't exist, or switch to it if it does
git checkout -b <branch-name> 2>/dev/null || git checkout <branch-name>

# Stage all changes
git add .

# Commit with the generated message
git commit -m "<generated message>"
```

**CRITICAL**: Only use the branch name provided by the user. Never commit to `main` or any other branch.

### 5 — Push

```bash
git push origin <branch-name>
```

### 6 — Report

Confirm what was committed and pushed:
- Branch name
- Commit message used
- Files included in the commit
- Push result
