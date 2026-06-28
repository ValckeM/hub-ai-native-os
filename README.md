# Hub — AI-Native Operating Layer (prototype implementation)

**Live preview:** https://valckem.github.io/hub-ai-native-os/

A faithful, clickable recreation of the **Hub** design prototype as a React + TypeScript + Vite SPA.
See `AI-Native-OS_Requirements_v0.1.md` for the product vision and
`design_handoff_hub_ai_native_os/` for the original design reference.

## Run

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # type-check + production build
```

## Documentation

Full user docs live in [`docs/`](./docs/index.md):

- [Getting Started](./docs/getting-started.md) — install, run, first five minutes
- [Core Concepts](./docs/concepts.md) — the mental model
- [User Guide](./docs/user-guide.md) — every screen explained
- [Hero Flows](./docs/hero-flows.md) — the five guided click-throughs
- [Navigation & Interaction](./docs/navigation.md)
- [Data & Storage](./docs/data-and-storage.md) — **where data lives & the path to real persistence**
- [FAQ](./docs/faq.md)

## What's here

A single-page app with a persistent collapsible sidebar, top bar, three overlays
(Quick Capture, Command Palette, New Task) and a reusable right-hand entity panel,
routing between 16 screens held in a small Zustand store — no backend, mock data only.

### Screens
Command Center · Needs You · Notes · Ideas · Idea workspace · promoted Project ·
Tasks · Agents fleet · Agent Run detail · People · Person · Projects · Project ·
Calendar · Outbox (Word-comments approval) · Settings.

### The five clickable hero flows
1. **Start Note from Person** — People → Sarah → *Start Note* → Notes opens a dated, pre-linked note (green banner).
2. **Extract tasks from a note** — Notes → *Extract Tasks* → inline "3 tasks created" → *View in Tasks* → tasks appear in Triage tagged `NEW · FROM NOTE`.
3. **Agent run, reviewed** — open the Researcher run → skim Result, expand Activity trace, open Config (instructions v4 + runtime toggle) → Questions → *Answer in Needs You* → answering decrements the sidebar badge.
4. **Outbox approval** — Needs You → Outbox → approve/reject comments → *Post approved comments* → success state.
5. **Idea → Promote** — Ideas → open "Client onboarding automation" → *Develop into one-pager* (live) → *Promote → Project*.

## Architecture

```
src/
  main.tsx            entry
  App.tsx             layout shell + screen router (switch on store.screen)
  store.ts            Zustand store — all UI state + actions (ports the prototype view-model)
  theme.ts            design tokens (colors + font families)
  index.css           globals, custom scrollbars, keyframes (pulseDot, barGrow, …)
  components/
    Sidebar.tsx       collapsible nav with active-state mapping + Needs You badge
    TopBar.tsx        breadcrumb + Synced pill + ⌘K
    EntityPanel.tsx   reusable right drawer (Task detail / Note detail)
    Overlays.tsx      Quick Capture, New Task composer, Command Palette
    icons.tsx         hand-authored monoline nav SVGs
  screens/            one component per screen (16)
```

State is intentionally a faithful port of the prototype's view-model: navigating a
route resets overlays/panel; flows flip flags (`noteExtracted`, `qAnswered`,
`ideaDeveloped`, comment statuses, …) that drive prepared states. In a real app each
module would be backed by data fetching against the entity graph.

Styling is inline (matching the design tool's output) to keep the recreation pixel-faithful;
fonts are Newsreader / IBM Plex Sans / IBM Plex Mono via Google Fonts.

## Where data lives (developer note)

Nothing is persisted — this is a mock prototype. There are two kinds of "data":

- **Session/UI state** lives in the in-memory Zustand store (`src/store.ts`): `screen`,
  `panel`, the overlay booleans, `needsSel`/`qAnswered`/`needsCount`, `noteExtracted`/`newNote`,
  `runTab`/`traceOpen`/`configOpen`, the Outbox `comments[]`/`posted`, and the Ideas
  `ideaDeveloped`/`ideaPromoted`/`ideaThinking`. It resets on reload.
- **Content** (notes, tasks, people, the memo, the contract text) is hard-coded JSX inside the
  components in `src/screens/` — presentation data, not records.

No localStorage/IndexedDB, no backend, no auth; nothing leaves the browser except the Google
Fonts request.

### Path to real persistence

The store is the natural seam. Rough order (see `AI-Native-OS_Requirements_v0.1.md` §4.1):

1. Introduce a typed entity model + data layer; replace inline content with selectors over
   real collections (Note, Task, Person, Project, Idea, Agent, AgentRun, … with typed links).
2. Add local persistence — embeddable DB (SQLite on desktop) + optional Markdown file mirror
   for notes.
3. Add cloud as source of truth: multi-device sync, offline cache, conflict resolution + history.
4. Wire real agents/connectors (local / API / remote) behind the Outbox approval layer, with
   an immutable audit log and per-agent/per-connector permission scopes.
5. Security: encryption in transit/at rest, secrets in the OS keychain, kill switch, export,
   Memory "forget" controls.

The end-user-facing version of this lives in [docs/data-and-storage.md](./docs/data-and-storage.md).
