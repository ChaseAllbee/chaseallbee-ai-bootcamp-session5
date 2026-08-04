---
description: "Execute instructions from the current GitHub Issue step"
agent: tdd-developer
tools: ["search", "read", "edit", "execute", "web", "todo"]
---

Execute the current step from the exercise GitHub Issue using the Workflow Utilities in [project instructions](../copilot-instructions.md).

## Instructions

**Issue number** (optional): `${input:issue-number:Leave blank to auto-detect the exercise issue}`

### 1 — Find the Issue

If no issue number was provided, run:

```bash
gh issue list --state open
```

Find the issue with "Exercise:" in the title. Then fetch its full content with comments:

```bash
gh issue view <issue-number> --comments
```

### 2 — Parse the Current Step

Read through the issue comments to find the latest step that has not been completed yet. Look for `:keyboard: Activity:` sections — these are the tasks to execute.

### 3 — Execute Each Activity

Work through every `:keyboard: Activity:` section in the current step, one at a time:

- Follow each instruction precisely and in order
- Run tests after each meaningful change to verify progress
- Apply TDD principles: if the activity involves new code, write tests first
- Refer to [project instructions](../copilot-instructions.md) for development principles, testing scope, and conventions

**Scope boundary**: Do NOT create or run Playwright UI tests in this prompt. Hand off UI test work using the prompts below.

### 4 — Do Not Commit

Stop after completing all activities. Do not run `git add`, `git commit`, or `git push`. That is handled by `/commit-and-push`.

### 5 — Report Next Steps

After completing activities, report what was done and provide the next command in this exact order:

- **If the current step requires UI workflow**:
  1. `/create-ui-tests` — auto-switches to `test-engineer` to author Playwright tests
  2. `/run-ui-tests` — auto-switches to `test-engineer` to execute and triage
  3. `/validate-step {step-number}` — auto-switches to `code-reviewer` to verify success criteria

- **If UI workflow is not required**:
  1. `/validate-step {step-number}` — auto-switches to `code-reviewer` to verify success criteria

Never recommend `/validate-step` before required UI prompts have been completed.
