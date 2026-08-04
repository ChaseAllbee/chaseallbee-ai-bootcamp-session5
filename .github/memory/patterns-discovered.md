# Patterns Discovered

Recurring code patterns, project-specific conventions, and lessons learned across sessions. Reference this file at the start of a session to prime context before implementing features or fixing bugs.

Add new patterns as they are discovered. Patterns become more valuable as they accumulate.

---

## Pattern Template

Copy this template when adding a new pattern.

```
## [Pattern Name]

**Context**: When does this pattern apply?
**Problem**: What goes wrong without it?
**Solution**: What is the correct approach?
**Example**:
\`\`\`js
// code example
\`\`\`
**Related Files**: Which files are most relevant?
```

---

## Service Initialization: Empty Array vs Null

**Context**: In-memory data stores in the Express backend (`packages/backend/src/app.js`)

**Problem**: Initializing a collection as `null` instead of `[]` causes runtime errors when the service attempts to iterate or call array methods (`.map`, `.filter`, `.find`) before any data has been added. The error surfaces in tests but the root cause is easy to overlook.

**Solution**: Always initialize in-memory collections as empty arrays. Null is appropriate only when the absence of a value is semantically meaningful and the code guards against it explicitly.

**Example**:
```js
// Wrong — causes "Cannot read properties of null" errors
let todos = null;

// Correct — safe to call array methods immediately
let todos = [];
```

**Related Files**:
- `packages/backend/src/app.js` — where the in-memory store lives
- `packages/backend/__tests__/app.test.js` — where initialization errors surface first
