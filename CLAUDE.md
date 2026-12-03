# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Constraints
- Plain HTML/CSS/JS only: no npm, build step, framework, CDN or anything that needs installing. The app must work by double-clicking `index.html` (`app.js` is a classic script, not a module).
- Notes live in `localStorage` under the key `"notlarim"` as a JSON array of `{ id, title, content, pinned, createdAt, updatedAt }`. Never rename the key or break this shape; if you add fields, keep reading old notes (treat missing fields safely) so the user never loses notes.
- Export/import (JSON backup) must keep working with old backup files. Import currently doesn't validate notes: a note missing `content`/`title` crashes `renderList`, so normalise imported notes when touching that code.
- Render user text with `textContent`/`createElement`, never `innerHTML` with data.

## Style
- Identifiers in English; code comments and all UI text in Turkish.
- 2-space indent, double quotes, semicolons, `const`/`let`, function declarations for named functions, `// ---------- Section ----------` headers.

## Workflow
- No tests or linter. A hook runs `node --check` on edited `.js` files; after a feature or fix, run `/kontrol` to verify.
- After each completed change, commit and push to `origin main` without asking. Commit messages in English.
