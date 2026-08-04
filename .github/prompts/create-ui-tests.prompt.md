---
description: "Create UI tests for required critical user journeys"
agent: test-engineer
tools: ["search", "read", "edit", "execute", "todo"]
---

Author Playwright UI tests for critical user journeys. Follow the testing conventions in [project instructions](../copilot-instructions.md) and the `test-engineer` agent guidelines.

## Instructions

**Journeys to cover** (optional): `${input:journeys:Leave blank for defaults: create, edit, toggle, delete, error-state}`

### 1 — Determine Scope

If no journeys were provided, use the default set:
- Create a todo
- Edit a todo
- Toggle a todo (complete/incomplete)
- Delete a todo
- Core error-state handling (e.g., API failure, empty state)

**Hard limit: author a maximum of 5 Playwright tests total for this run (target 3–5).**

If more than 5 candidate scenarios exist, select the 5 highest-risk ones and list the deferred scenarios in the report — do not exceed the limit.

At least 1 of the 5 tests must cover an error path.

### 2 — Review Existing Tests

Before writing anything, read the current test file:

```
packages/frontend/tests/ui/e2e.spec.js
```

Identify what is already covered to avoid duplication.

### 3 — Author Tests

Write or update tests following these rules:

**Selectors** (in priority order):
1. `getByRole` / `getByLabel` — accessibility-first
2. `getByText` — visible text
3. `data-testid` — explicit test hooks when no semantic selector works
4. CSS selectors — avoid entirely

**Waits**: Use state-based waits only (`expect(locator).toBeVisible()`, `waitFor`). Never `page.waitForTimeout`.

**Page Object Model**: Place reusable selectors and interaction methods in page objects under `packages/frontend/tests/ui/pages/`. Keep test files focused on scenario intent and assertions — no duplicated selectors across tests.

**Isolation**: Each test must be fully independent. Use `beforeEach` to navigate and reset state. No shared mutable state between tests.

### 4 — Verify Count

Before finishing, count every `test(...)` and `it(...)` block that was created or updated in this run. If the total exceeds 5, remove the lowest-priority scenarios until the count is at or below 5.

Do not claim "small scope" if the final count is greater than 5.

### 5 — Report

Summarize:
- Files created or modified
- Scenarios covered (list each test name)
- Scenarios deferred (if any were over the limit)
- Next step: `/run-ui-tests`
