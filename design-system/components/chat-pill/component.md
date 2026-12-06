# Chat pill

A row of pills above a chat's composer that says what the chat has going on:
its live sub-agents, the agent's task list, its pull request, what it left
running, and the messages scheduled into it. A last pill says where its
knowledge base is. Each pill is drawn only while it has something to say, and
opens one card above the row. The right-hand panel keeps the full detail; a
pill is the glance.

What the chat can use, its MCP servers and its skills, is not a pill. Each is
a quiet **tool button** beside the composer's "+" (owner, 2026-12-05), which
opens its card above the row.

The same entry owns the **minimise button**: one round button with a chevron,
the only minimise control in the chat (owner, 2026-12-03, round 11). Pointing
down it hides the pills, minimises the composer tray and closes a pill's card;
the minimised tray's line ends in the same button pointing up.

## Anatomy

| Part            | Class                                                                                                                            | Required                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Row             | `.ds-chat-pill-row`                                                                                                              | yes: one line of pills, then the minimise button                                      |
| Pill            | `.ds-chat-pill` + a hue modifier (`--agents`, `--tasks`, `--pr`, `--running`, `--scheduled`, `--mcp`, `--skills`, `--knowledge`) | yes: a button                                                                         |
| Glyph           | `.ds-chat-pill__glyph`                                                                                                           | no: the pill's own glyph, in its hue; the Agents pill wears the harness logos instead |
| Label           | `.ds-chat-pill__label`                                                                                                           | no: the words, dropped when the row is tight                                          |
| Count           | `.ds-chat-pill__count`                                                                                                           | no: a number or a fraction, in muted ink, or in the tone while the pill needs the person |
| Card            | `.ds-chat-pill-card`, `__head`, `__sub`, `__body`                                                                                | when a pill is open                                                                   |
| Search          | `.ds-chat-pill-card__search`                                                                                                     | no: a card you search through puts its field in the head, in the title's place        |
| Minimise button | `.ds-minimise-button`                                                                                                            | yes, at the end of the row and in the card's head                                     |
| Tool button     | `.ds-chat-tool-button`, `--warn`                                                                                                 | beside the composer's "+": MCP and Skills, what the chat can use                      |

## Variants

- **Hue.** Every pill has a hue of its own (`sem.color.pill.*`): agents green,
  tasks blue, pull request copper, running teal, scheduled lime, MCP indigo,
  skills pink, knowledge purple, workflow sand. Copper, lime and sand rather
  than amber, because amber means a warning. Only the glyph takes the hue.
  A pill is otherwise calm (owner, 2026-12-05): a neutral fill and hairline,
  the words in text ink and the count in muted ink, so a row of live work
  reads as one quiet line rather than a row of colours.
- **Needs the person (`--warn`, `--error`).** Strong colour is kept for a
  state that needs the person. A sub-agent waiting on an answer wears the
  warning tone. A workflow agent that failed, or a scheduled message that did
  not send, wears the error tone. The pill takes the tone's wash and hairline
  and its count takes the tone, and its accessible name and tooltip say why
  ("2 sub-agents working, 1 waiting on you"). While the row is hidden, the
  small pill that brings it back wears the same tone and says the same. The
  pull request has no such state yet, because the list it reads says only
  whether it is open, merged or closed, not whether it conflicts or its
  checks failed. Nothing is shown on hover alone: live activity stays in
  sight.
- **`.ds-chat-pill-row--tight`.** A row that would overflow drops every
  pill's label, keeping the glyph or logos and the count. It never wraps to a
  second line.

## The Workflow pill and its board

The Workflow pill stands after Agents while a workflow the chat's agent ran
is still running: its glyph, "Workflow" and how many of its agents are done
of those known (`4/21`), or nothing to count where the runtime gave no agent
list. It opens no card. It opens the workflow's board in place of the chat,
as a stop on the window's history, so Back, Esc and the link above the
board's title return to the chat (owner, 2026-12-03).

- The board's header is the workflow's glyph on a sand tile, its name in
  monospace, its description, then one line: its phases (the one in hand on a
  sand edge and wash), its counts, its time and its tokens; Stop workflow at
  the end. Under it, the progress bar: a segment per agent, done ones in
  sand, running ones at half strength breathing once per
  `sem.motion.duration.progress-pulse`, and still under reduced motion.
- Three columns: Queued (agents waiting for a slot, then dashed cards for the
  phases not reached), Running and Done. A card is its title, one line from
  its agent (its latest step, what it said, or why it failed; a queued card
  is its title alone), and the agents that worked on it as logos with the
  time. No labels and no filler (owner, 2026-12-03).
- A card opens a pop-out beside it, on the side with room: its title, its
  line in full, and one row per agent, each opening that agent as a chat. A
  workflow's own agent shows a box that says it cannot take messages.

## States

| State                         | Treatment                                                    |
| ----------------------------- | ------------------------------------------------------------ |
| Rest                          | `bg.hover` fill and `border.default` hairline; a state that needs the person takes its tone's 11% wash and 34% hairline |
| Hover                         | `bg.active`, or the tone's 19% wash. Nothing moves or grows (owner ruling 2026-11-30)                                 |
| Open (`aria-expanded="true"`) | `bg.active` and `border.strong`, or the tone's 26% wash and 62% hairline, while its card is up                         |
| Focus                         | The shared focus ring                                                                                                  |

## Usage

- A pill appears only while it has something to say, and goes when it has
  nothing. No pill is a placeholder.
- One card at a time. Clicking the open pill, the card's minimise button or
  Esc closes it.
- The same card carries the Actions card the composer's "+" opens ("All
  actions for this chat…"), in the same place: actions have no pill (owner,
  2026-12-03), and opening either card closes the other. Its rows are the
  chat's actions, each a glyph, a name and what it does; a choice of message
  (Fork from…, Rewind to…) goes back to the "+" menu's page for it, since a
  card never holds a sliding menu.
- The Skills button stands beside the composer's "+", not in the row: it
  says what the chat can use rather than what it has going on, so it is
  there whenever the chat has skills, with their count once it is known. It
  is quiet grey, its glyph, word and count all in muted ink, with no ground
  until the pointer is on it, as the "+" beside it (owner, 2026-12-05). Its
  card is searched rather than read, so its head is a search field, with Add
  skills beside it; then the skills used lately on this machine as chips, then
  every skill by where it comes from, each with its mark. The "+" menu's
  "Skills, plugins & MCPs" row opens the same card in an open chat (owner,
  2026-12-03), and opening it closes any other card.
- The MCP button stands beside the "+", before Skills, while the chat's agent
  has any MCP server. It says "MCP" and the count of connected servers, in the
  same quiet grey; a server waiting on a sign-in is neither counted nor named
  on it (owner, 2026-12-03). While a server failed or waits on a sign-in, the
  button wears the warning tone, glyph, word and fill, and its accessible name
  says how many need attention, because that needs the person to act (owner,
  2026-12-05). Its card's head is a search over servers
  and tools, with Add a server beside it. Its body is two columns that scroll
  on their own (`ChatPillCard`'s `columns`): the servers on the left, each
  with its state in words, and the selected one on the right. A connected
  server shows the skills its plugin brings and its tools, each tool's name in
  monospace with a read-only micro chip or a destructive badge; one that is
  not connected says why in words, with Sign in or Retry where the chat's CLI
  can do it. A tool's name and description are the server's own words, shown
  as one line of plain text. How many tools a server brought is said once, on
  its row on the left; the right-hand column's line under the name says only
  which plugin it came from. The Skills card's "MCP servers" link opens the
  same card.
- The pills and the composer share the conversation's left edge.
- A card that holds a few short rows is as wide as its content needs, between
  280 and 440 pixels and never wider than the conversation, and stands over
  its own pill (owner, 2026-12-04): Actions, Tasks, Running, the pull request,
  Scheduled, Knowledge and Agents (`ChatPillCard`'s `fit`, `.ds-chat-pill-card--fit`).
  A pill in the row's left half lines the card's left edge up with its own; one
  in the right half (Knowledge) lines up the right edges. The card moves in as
  far as it must to stay inside the conversation. The Actions card has no pill
  and stands over the "+" at the left edge. The MCP and Skills cards are
  searched and hold long lists or two columns, so they keep the conversation's
  width.
- The card floats over the transcript and takes `shadow.popover`. The row
  floats too, on the top edge of the composer area, and takes no shadow. The
  transcript scrolls on beneath it, so its text shows between the pills and
  down to the composer, and only the pills cover it (owner, 2026-12-05). The
  space between the pills belongs to the transcript, to scroll and to select
  text in. The transcript's foot grows by the row's height, so its last line
  still comes to rest clear of the pills.
- Over the transcript a pill and the minimise button are opaque. A calm
  pill's fill is opaque already. The wash of a pill that needs the person is
  mixed toward the chat's own ground (`--pill-ground`) rather than toward
  transparent, so it looks as it does on the bare ground and the text under
  it does not show through its words.
- No status dots. A state is said in words, a lifecycle glyph or the working
  mark.
- The Knowledge pill stands at the row's far end. It shows while the chat's project has a knowledge base,
  with the knowledge glyph and the word, and no count. Its card names where
  the knowledge base is (a folder, a repository or an MCP server) and nothing
  else (owner, 2026-12-03); changing it is "+" ▸ Knowledge base.
- The minimise button is the only minimise or close-downwards control in the
  chat. A dash, an ×, or a text button doing the same job is a second idiom.

## Accessibility

- Each pill is a `<button>` with `aria-expanded` and `aria-controls` naming
  its card, and an accessible name in words ("3 sub-agents working", "Tasks,
  3 of 7 done"), since a tight pill shows only a glyph and a number.
- The card is a `role="dialog"` named after its pill. Esc closes it and
  returns focus to the pill.
- The minimise button has a label that says what it does ("Hide agent activity",
  "Minimise the tray", "Close").
- The hue is never the only carrier: each pill's words or glyph say what it
  is, and the count is real text.

## Shipped implementation

`src/renderer/src/components/ui/ChatPill.tsx`, exporting `ChatPill`,
`ChatPillRow`, `ChatPillCard`, `ChatToolButton` and `MinimiseButton` through
the kit barrel (`ui/index.ts`). The phone draws the same row with its own
primitives (`mobile/src/features/conversations/ChatPills.tsx`), and the tool
buttons in its composer (`mobile/src/features/conversations/ChatToolButtons.tsx`).
