---
description: "Run UI tests and summarize failures"
agent: test-engineer
tools: ["read", "execute", "todo"]
---

Install Playwright dependencies, ensure the application is running, execute the UI test suite, and triage any failures. Follow the testing conventions in [project instructions](../copilot-instructions.md).

## Instructions

### 1 — Install Playwright Dependencies (REQUIRED)

This step is mandatory before every UI test run, especially after a container rebuild.

```bash
npm run test:ui:install --workspace=frontend
```

This command runs `playwright install --with-deps chromium` and includes automatic remediation for the common Ubuntu Yarn key issue with one retry.

**If the install fails**:
- Stop immediately
- Report an environment blocker with the exact failing command and the key error lines
- Do NOT attempt ad-hoc package hunting or broad OS troubleshooting beyond the automated remediation
- Do NOT proceed to run Playwright tests after a failed dependency install

### 2 — Ensure the Application is Running

Check whether the backend and frontend servers are already running. If not, start them from the repo root:

```bash
npm start
```

Wait for both servers to be ready before proceeding.

### 3 — Run UI Tests

```bash
npm run test:ui --workspace=frontend
```

Capture the full output including any error messages, stack traces, and test names.

### 4 — Summarize Results

Report a clear pass/fail summary:

- Total tests run
- Tests passed
- Tests failed (list each by name)
- Tests skipped (if any)

### 5 — Triage Failures

For each failing test, classify the root cause into one of three categories:

| Category | Meaning | Action |
|---|---|---|
| **Application defect** | Test assertion is correct; application code is wrong | Flag for `tdd-developer` to fix; do not change the test |
| **Test defect** | Application behavior is correct; test selector, wait, or setup is wrong | Fix the test |
| **Environment defect** | Both test and application are correct; infrastructure is the problem | Report blocker; do not attempt a fix |

State the classification and reasoning for each failure before applying any fix.

### 6 — Report and Next Step

After all failures are triaged and addressed:

- Confirm final pass/fail count
- If all tests pass, recommend: `/validate-step {step-number}`
- If failures remain that are application defects, recommend: use `tdd-developer` to fix the application, then re-run `/run-ui-tests`
