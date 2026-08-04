---
description: "Validate that all success criteria for the current step are met"
agent: code-reviewer
tools: ["search", "read", "execute", "web", "todo"]
---

Validate the success criteria for a specific exercise step. Use the Workflow Utilities in [project instructions](../copilot-instructions.md) to locate the issue.

## Instructions

**Step number** (REQUIRED, e.g., `5-0`, `5-1`): `${input:step-number:Enter the step number to validate, e.g. 5-0}`

> The step number is required. If it was not provided, stop and ask the user before proceeding.

### 1 — Find the Exercise Issue

```bash
gh issue list --state open
```

Identify the issue with "Exercise:" in the title, then fetch it with all comments:

```bash
gh issue view <issue-number> --comments
```

### 2 — Locate the Step

Search through the issue body and comments for:

```
# Step ${input:step-number}:
```

Extract the full content of that step, including its **Success Criteria** section.

### 3 — Check Each Criterion

For every item listed under Success Criteria, verify the current workspace state:

- Read relevant source files to confirm implementation
- Run tests to confirm they pass
- Check for required files, functions, or behaviors
- Run the linter if code quality is part of the criteria

```bash
# Run all tests
npm test

# Run lint if needed
cd packages/backend && npx eslint . && cd ../frontend && npx eslint src/
```

### 4 — Report Results

Produce a clear validation report:

- **PASS** — criterion met, with brief evidence
- **FAIL** — criterion not met, with specific guidance on what is missing or incorrect

If all criteria pass, confirm the step is complete and recommend:

```
/commit-and-push
```

If any criteria fail, list exactly what needs to be fixed before the step can be considered complete. Do not recommend committing until all criteria pass.
