# Navigation & Interaction

## Moving around

- **Sidebar** — click any nav item to switch modules. Collapse the sidebar to icon-only with
  the `«` button or by clicking the **Hub** logo; expand it the same way.
- **In-content links** — almost everything is a click target. Rows on the Command Center jump
  into their module; entity chips open the related person/project; "← Back" links return to
  the list above.
- **Breadcrumb** — the top bar shows where you are (e.g. `IDEAS / CLIENT ONBOARDING
  AUTOMATION`).

## Opening and closing things

- **Quick Capture** — the sage button in the sidebar (or the "+ New note" button in Notes).
- **Command Palette** — the `⌘K` button in the sidebar or top bar.
- **New Task** — the "+ New task" button in Tasks, or "+ Add task" in a column.
- **Entity panel** — opens from the "Details" button in the Notes editor and from task cards.
- **Close overlays/panels** — click the dimmed background (scrim) or the `✕` button.

## About the hotkey labels (`C`, `⌘K`, `esc`)

You'll see keyboard hints throughout the UI — `C` on Quick Capture, `⌘K` on Search, `esc`
on overlays. In this prototype these are **visual affordances**: they communicate intended
shortcuts but the key handlers are **not yet wired**. Use the buttons to trigger the same
actions. Wiring real keyboard shortcuts (open palette on `⌘K`, capture on `C`, close on
`Esc`, list navigation with arrow keys) is a planned enhancement — see
[the FAQ](./faq.md#whats-not-built-yet).

## Resetting state

Navigating between routes clears any open overlay or panel. A full **page reload** returns
the entire app to its initial mock state.
