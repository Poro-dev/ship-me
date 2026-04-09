# ShipMe MCP — Feature Roadmap

## Current Tools (v0.1)
- `shipme_deploy` — Push to GitHub, Vercel auto-deploys
- `shipme_set_secret` — Set local .env, guide to Vercel dashboard for production
- `shipme_status` — Check git/GitHub status

---

## Proposed New Tools

### Context & Memory

#### `shipme_update_context`
**What:** Updates CLAUDE.md with what was built during the session — new files, conventions, dependencies, architecture changes.
**Why:** After a few hours of work, CLAUDE.md gets stale. Next session, Claude doesn't know about the new stuff.
**Priority:** High

#### `shipme_changelog`
**What:** Maintains a human-readable CHANGELOG.md. Every deploy, auto-writes what changed in plain language.
**Why:** Users never remember what they changed. This creates a history in normal words ("Added login page, connected to Neon database").
**Priority:** Medium

#### `shipme_session_summary`
**What:** At end of session, saves a summary of what was done to a file (.shipme/sessions/). Next session, Claude can say "Last time we worked on X. Want to continue?"
**Why:** Continuity between sessions. Users lose context, Claude can bring them back.
**Priority:** Medium

---

### Project Health

#### `shipme_check`
**What:** Runs build, checks for errors, verifies the app starts correctly. Reports issues in plain language.
**Why:** Catch problems before deploying. No one wants a broken live site.
**Priority:** High

#### `shipme_backup`
**What:** Creates a git branch snapshot before big changes. Names it descriptively (e.g., "before-database-migration").
**Why:** Safety net. If something breaks, easy to go back. Users don't know git well enough to do this themselves.
**Priority:** Medium

---

### Simplification

#### `shipme_new_project`
**What:** One command creates everything: folder, Next.js app, CLAUDE.md, git init, GitHub repo, Vercel import link. "Create a new project called restaurant-app" → everything ready.
**Why:** Eliminates Steps 6-9 for subsequent projects. First project follows the guide, every project after is one command.
**Priority:** High

#### `shipme_add_feature`
**What:** Scaffolds common features with best-practice patterns: authentication, database, payments, email, file uploads, etc.
**Why:** Users don't know what packages to use or how to structure things. This gives them a head start.
**Priority:** Low (future)

#### `shipme_env_guide`
**What:** When the user needs an API key (Google Maps, Stripe, Neon, etc.), walks them through getting it step-by-step and stores it locally + guides to Vercel dashboard.
**Why:** Getting API keys is confusing. "Go to this website, click this, copy this, done."
**Priority:** Medium

---

### Learning & Onboarding

#### `shipme_explain`
**What:** "What did we just do?" — explains the last action in simple, non-technical terms. What changed, why, and what it means.
**Why:** Users want to learn, not just have things done for them. This bridges the gap.
**Priority:** Medium

#### `shipme_tour`
**What:** "Show me my project" — walks through the project structure explaining what each folder/file does in plain language.
**Why:** Users open their project and see folders they don't understand. This makes the project feel less intimidating.
**Priority:** Low

---

## Behavior: Ask vs Automatic?

### ALWAYS ask the user first ("Do you want me to do XYZ?"):
- `shipme_update_context` — "I noticed we added X, Y, Z. Do you want me to update your CLAUDE.md?" (ALWAYS ask, never auto-update)
- `shipme_changelog` — "We just deployed. Do you want me to update the CHANGELOG with what changed?" (ALWAYS ask)
- `shipme_backup` — "I'm about to make a big change. Do you want me to save a backup first?"
- `shipme_add_feature` — "Which feature do you want? Auth, database, payments?"
- `shipme_env_guide` — "I need a Google Maps API key. Do you want me to walk you through getting one?"

### Can do automatically (no ask needed):
- `shipme_check` — Always check before deploy. No reason not to. If errors found, report them. If clean, proceed.
- `shipme_session_summary` — Auto-save at end of session. Just a file, doesn't change anything.
- `shipme_new_project` — User explicitly asked for it, just do it.
- `shipme_deploy` — Already works this way.
- `shipme_status` — Already works this way.

### Only when the user asks:
- `shipme_explain` — "What did we just do?" Only runs when asked.
- `shipme_tour` — "Show me my project." Only runs when asked.

---

## Implementation Priority

### Phase 1 (Next)
1. `shipme_update_context` — highest impact, keeps the system smart over time
2. `shipme_check` — safety before deploys
3. `shipme_new_project` — one command for subsequent projects

### Phase 2
4. `shipme_changelog` — auto-generated deploy history
5. `shipme_session_summary` — continuity between sessions
6. `shipme_env_guide` — guided API key setup

### Phase 3
7. `shipme_explain` — learning tool
8. `shipme_backup` — safety net
9. `shipme_tour` — project orientation

### Phase 4 (Future)
10. `shipme_add_feature` — feature scaffolding
