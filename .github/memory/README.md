# Memory System

This directory provides working memory for AI-assisted development sessions — a place to capture discoveries, decisions, and patterns as they emerge.

## Purpose

Development produces knowledge that is valuable beyond a single session: why a decision was made, what a bug turned out to be, which patterns recur. Without a place to record these, future sessions repeat the same exploration.

The memory system separates **foundational knowledge** (stable principles committed to the repo) from **working knowledge** (evolving discoveries captured during active sessions).

---

## Two Types of Memory

### Persistent Memory — `.github/copilot-instructions.md`

Contains the foundational principles and workflows that rarely change:

- Project context and tech stack
- Development principles (TDD, incremental changes)
- Testing scope and approach
- Agent usage guidelines
- Git workflow conventions

Update this file when a practice becomes standard — not during every session.

### Working Memory — `.github/memory/`

Contains discoveries and patterns accumulated across sessions:

- Historical session summaries → `session-notes.md`
- Recurring code patterns → `patterns-discovered.md`
- Active in-progress notes → `scratch/working-notes.md`

---

## Directory Structure

```
.github/memory/
├── README.md                 # This file — how the system works
├── session-notes.md          # Historical summaries of completed sessions (committed)
├── patterns-discovered.md    # Accumulated code patterns and learnings (committed)
└── scratch/
    ├── .gitignore            # Ignores all files — scratch is never committed
    └── working-notes.md      # Active session notes (ephemeral, not committed)
```

---

## When to Use Each File

### `scratch/working-notes.md` — During Active Work

Use this as a scratchpad while working. It is **not committed to git**, so it's safe for rough notes, half-formed ideas, and exploratory findings.

Start each session by clearing it and setting the current task. Update it as you discover things:

- **TDD cycles**: Record which test failed, what the root cause was, and how you fixed it.
- **Linting**: Note which lint rule triggered and whether it was a code issue or a false positive.
- **Debugging**: Track hypotheses, what you tried, and what worked.

At the end of the session, extract the most valuable findings before clearing.

### `session-notes.md` — After a Session Completes

When a session wraps up, summarize the key findings from `scratch/working-notes.md` into a dated entry here. This file **is committed** and becomes a permanent historical record.

Future sessions can reference it to avoid re-discovering known patterns or understand why past decisions were made.

### `patterns-discovered.md` — When a Pattern Recurs

When you notice a recurring code pattern — a gotcha, a convention, a reliable solution — document it here. This file **is committed** and accumulates over time.

Reference it at the start of a session to prime the AI with project-specific knowledge before diving into implementation.

---

## How AI Reads and Applies These Patterns

When starting a session, reference the memory files explicitly:

> "Check `.github/memory/patterns-discovered.md` before implementing this feature."

> "Review the last session in `.github/memory/session-notes.md` for context."

The AI will read these files and apply the patterns to its suggestions — catching known pitfalls, respecting established conventions, and building on prior decisions rather than starting from scratch.

At the end of a session, ask the AI to summarize findings into the appropriate files:

> "Summarize today's findings into `.github/memory/session-notes.md`."

> "Add the pattern we discovered to `.github/memory/patterns-discovered.md`."

---

## Session Lifecycle

```
Session Start
  └─ Read patterns-discovered.md and recent session-notes.md
  └─ Clear scratch/working-notes.md and set current task

During Session
  └─ Update scratch/working-notes.md with findings and decisions

Session End
  └─ Summarize key findings → session-notes.md (commit)
  └─ Extract recurring patterns → patterns-discovered.md (commit)
  └─ scratch/working-notes.md is discarded (not committed)
```
