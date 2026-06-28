# Hero Flows

Five end-to-end click-throughs that show how the modules connect. Each one advances through
a prepared sequence of states (this is a prototype — the data is staged, not computed).

> Tip: reload the page (http://localhost:5180) to reset all flows to their starting state.

---

## 1. Start Note from a Person

**People → Sarah Vermeer → Start Note → Notes**

1. Open **People** and click **Sarah Vermeer**.
2. On her profile, click the primary **Start Note** button.
3. You land in **Notes** with a green banner: *"New note started from Sarah Vermeer —
   pre-linked, dated today, Meeting template applied."*

Shows: people as first-class entities and the capture/template pattern.

---

## 2. Extract tasks from a note

**Notes → Extract Tasks → View in Tasks**

1. Open **Notes** (the "Meeting — Sarah Vermeer" note is selected).
2. In the sticky AI action bar, click **⚑ Extract Tasks**.
3. An inline **"3 tasks created"** card appears at the bottom of the note, listing the three
   tasks with their backlink to this note.
4. Click **View in Tasks →**. In the **Tasks** board, the three tasks now sit in the
   **Triage** column tagged `NEW · FROM NOTE`, and the Triage count reflects them.

Shows: the note → task graph link and bidirectional backlinks.

---

## 3. Answer an agent's question (and watch the queue update)

**Agents → Researcher run → Questions → Answer in Needs You**

1. Open **Agents** and click **Researcher** to open the run.
2. Click the **Questions** tab (badge `1`). Read the open question, then click **Answer in
   Needs You →**.
3. In **Needs You**, the agent-question item is selected. Pick a finalist (A / B / C) and
   click **Send answer to Researcher**.
4. A sage confirmation card appears (*"Answered — Meridian Cloud (B)"*) and the **Needs You
   badge in the sidebar drops by one**.

Shows: structured agent output, the question routed to the single human-in-the-loop queue,
and live queue state.

---

## 4. Approve drafted comments (Propose → Review → Execute)

**Needs You → Outbox → approve/reject → Post approved comments**

1. In **Needs You**, select **"6 drafted comments on Contract_v3.docx"** and click **Review
   the comments →** (or use the Command Center / sidebar route to the Outbox).
2. In the **Outbox**, the document is on the left with highlighted spans; the six drafted
   comments are on the right.
3. **Approve** some and **Reject** others — each card tints sage or warm and shows its status.
   The footer's live count updates.
4. Click **Post N approved comments to document**. A success state confirms how many were
   posted and how many rejected drafts were discarded.

Shows: agents never write externally without approval; per-item review; the Outbox.

---

## 5. Develop and promote an idea

**Ideas → Client onboarding automation → Develop → Promote → Project**

1. Open **Ideas** and click the validated **"Client onboarding automation"** card
   (marked `✓ READY TO PROMOTE`).
2. In the workspace, click **Develop into one-pager** in the co-development thread. After a
   brief thinking indicator, a structured **one-pager** card appends to the idea on the left,
   and the AI confirms in the thread.
3. Click **Promote → Project / Tasks** (top right). You land on a new **project dashboard**
   with a green "Promoted to a project" banner, a `↳ from Idea` backlink, four created tasks,
   Sarah added, and a suggested agent.

Shows: ideas as living entities with their own lifecycle, and the promotion path into the
same graph as everything else.
