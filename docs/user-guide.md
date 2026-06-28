# User Guide

A tour of every screen. The persistent **left sidebar** navigates between modules; the
**top bar** shows a breadcrumb and a "Synced" indicator. A reusable **right-hand panel**
slides in whenever you inspect an entity, and three **overlays** (Quick Capture, Command
Palette, New Task) appear centered over a dimmed background.

---

## Global chrome

### Sidebar
Top to bottom: the **Hub** logo (click it, or the `«` button, to collapse the sidebar to
icons), **Quick Capture** (sage button, hotkey `C`), **Search** (`⌘K`), the nav list
(Command Center, Needs You with its amber count, Notes, Ideas, Tasks, Agents, People,
Projects, Calendar), and at the bottom **Settings** and your user row.

The active nav item is highlighted. Note the smart mapping: *Agents* stays highlighted on an
Agent Run, *People* on a Person, *Projects* on a Project, *Needs You* on the Outbox, and
*Ideas* on an Idea workspace.

### Top bar
A breadcrumb on the left (e.g. `AGENTS / RESEARCHER RUN`), and on the right a `⌘K` button
plus a sage **Synced** pill.

### Right entity panel
One reusable drawer used everywhere you inspect something. **Task detail** shows priority,
due date, project/person chips, a "Waiting on you" note, description, subtasks, and a source
backlink. **Note detail** shows linked entities, spawned tasks, version history (with
restore), and the capture source. Click the scrim or the `✕` to close.

### Overlays
- **Quick Capture** — a full note composer (not a one-liner). Write freely, file later.
- **Command Palette** (`⌘K`) — "Ask your workspace": a cited answer plus jump-to rows.
- **New Task** — title, description, and chips for Project / Assignee / Due / Priority.

---

## Screens

### Command Center
Your morning cockpit. A dated greeting, a one-paragraph AI summary, then a two-column grid:
**Needs you** (top decisions), **Today's tasks**, and **Inbox to file** on the left; the
italic **Morning briefing**, **While you slept** (overnight agent activity), and **Today**
(calendar) on the right. Every row is a click target into its module.

### Needs You
The heart of the app — one queue for everything waiting on a decision. A list on the left
(agent questions, review drafts, outbox approvals, captures to file); a detail pane on the
right with the right action row (**Approve / Edit / Reject**, or **Answer**). Answering the
agent question confirms with a sage card and decrements the sidebar badge.

### Notes
A three-pane editor, each side pane independently collapsible:
1. **Folders** — Inbox, Starred, a folder tree, and tag chips.
2. **Note list** — the notes in the selected folder; the open note has a sage left border.
3. **Editor** — a sticky AI action bar (Beautify, Summarize, **Extract Tasks**, Find
   related, Details, Ask AI) over a beautifully formatted note: serif headings, entity
   chips, a decisions callout, a comparison table, a checklist, and an image figure.

Clicking **Extract Tasks** reveals an inline "3 tasks created" card; those tasks then appear
in the Tasks board's Triage column.

### Ideas
A board for living, divergent ideas — distinct from Notes (which *record* what happened).
Columns follow the lifecycle: **Spark · Incubating · Developing · Validated · Promoted**.

### Idea workspace
Open an idea to get a two-column workspace: the evolving idea content on the left, and a
**co-development thread** with an AI thinking-partner on the right (with quick chips:
*Develop into one-pager*, *3 variants*, *Devil's advocate*, *How to validate*, *Similar
solutions*). **Develop into one-pager** appends a structured one-pager live. **Promote →
Project / Tasks** turns the idea into a project.

### Tasks
A Kanban board: **Triage · To do · Agent working · Ready for review · Done**. Cards show a
priority dot, chips, due date, and an assignee avatar (person *or* agent). Agent-working
cards animate a progress bar; ready-for-review cards route to Needs You; done cards are faded
and struck through. A **Today** view is also available; By Project / Person / Agent are
stubbed in the switcher.

### Agents (fleet) & Agent Run
The **fleet** lists each agent (Researcher running with a "Needs you" flag; Doc Reviewer,
Email Triage, Note Filer idle) plus recent runs. Opening a run shows the **channel tabs**
(The Ask · Plan · Activity · Questions · Result · Config) — see
[Core Concepts](./concepts.md#3-agents-are-first-class-actors-not-a-chat-box). The **Config**
tab is the transparency centerpiece: agent, model, a Local/Remote/API runtime toggle, tool
chips, the versioned instructions, and a "launch a new run" control.

### Outbox (Word-comments approval)
The Propose → Review → Execute signature screen. A document preview with highlighted spans on
the left; a rail of six drafted comments on the right, each with **Approve / Edit / Reject**.
A live footer counts approved/rejected/pending and lets you **post the approved comments** —
ending in a success state.

### People & Person
A lightweight CRM. The list shows each contact; a **Person** profile aggregates last contact,
notes, tasks, and meetings, with a primary **Start Note** button that opens a new, pre-linked,
dated note.

### Projects & Project
Projects/Areas group notes, tasks, people, and files and give agents scoped context. A
**Project** dashboard shows status, description, open tasks, recent notes, assigned agents,
and people — all cross-linked.

### Calendar
A week grid with today highlighted in sage. The 10:00 Sarah event carries **attached meeting
prep** (last note + open task), and a dashed slot conveys the "drag a task here" affordance.

### Settings
A tabbed shell (Connectors / Agents & permissions / Data & sync / Audit log / Appearance).
The **Connectors** tab is built out: Email, Calendar, and Files connected; Pocket
disconnected.
