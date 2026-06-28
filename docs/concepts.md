# Core Concepts

Five ideas explain almost everything about how Hub behaves.

## 1. One graph, many views

Every object in Hub — a Note, Task, Person, Project, Idea, Agent, or agent Run — is an
**entity** with typed links to other entities. Folders, tags, dates, people, and projects
are just different *lenses* onto the same connected data.

- A task knows the note it was extracted from.
- A note knows the person it's about.
- An agent run knows the project it acted on.

So a person's profile can show every related note and open task, and a note can show the
tasks it spawned — because they're the same underlying graph, not separate silos. In the
prototype these links are shown as clickable chips and backlinks; in a real build they'd be
real edges in a database.

## 2. Capture first, organize later

Friction-free capture is a first-class action. The **Quick Capture** button (sidebar, or
the hotkey affordance `C`) opens a *full note composer* — write as much as you like now and
decide which folder it belongs in later. Captures land in the **Inbox** and can be filed
manually or by an agent.

## 3. Agents are first-class actors, not a chat box

An agent isn't a chat window — it's a worker with structured output. Every **Agent Run**
exposes distinct, separately-viewable channels:

1. **The Ask** — what you requested
2. **Plan** — what it intends to do
3. **Activity** — the full step-by-step trace (collapsed by default)
4. **Questions** — anything it needs from you (routed to Needs You)
5. **Result** — the clean deliverable
6. **Config** — the agent, model, runtime, tools, and the *exact* instructions used

You glance at the Ask and the Result; you expand Activity only when curious. Nothing is
hidden — you can always see precisely what the agent was told to do.

## 4. Propose → Review → Execute

Agents never silently touch the outside world. They **draft** an external action, show it as
a structured preview, and only **on your approval** is it written back where others can see
it. This is the **Outbox** pattern.

The signature example is the **Word-comments approval** screen: an agent drafts six comments
anchored to spans in a contract; you approve or reject each one; only the approved comments
get posted to the document.

## 5. Calm surface, deep on demand

Default views are minimal and quiet. Detail — full agent traces, version history, the
underlying instructions — is always one click away but never in your face. Color is used
sparingly (a single sage accent), and the human-vs-agent distinction is encoded visually:

- **People** have round, tan avatars (e.g. `SV`).
- **Agents** have rounded-square, sage avatars marked `◆`.

This is a load-bearing pattern: at a glance you always know whether a human or an agent owns
something.
