# Feature map

Where each feature a person meets lives in the code: the main entry points
on the server side (the BuildDog core, in `src/server/` and `src/main/`), in
the window (`src/renderer/src/`), on the wire (`packages/studio-protocol`,
`packages/conversation-protocol`, and the capability a client asks for), and
the tests to start from. It points; it does not explain. Where a doc already
says how a feature works, the entry names it. A path here is the place to
start reading, not the whole of a feature.

When you add a feature, or move one, update its entry in the same change.
`node scripts/check-feature-map.mjs` checks that every path written here is
there.

How the pieces fit: every client (the desktop's own window, a paired desktop,
a browser tab, the phone) is a client of a BuildDog over the BuildDog protocol;
the window has IPC only for the desktop shell (`src/shared/ipc-inventory.ts`).
See `CONTRIBUTING.md` and `docs/compatibility.md` first.

## Chats and conversations

**Chat view** (the transcript of one chat): `src/renderer/src/components/panels/AgentChatView.tsx`,
the rows in `src/renderer/src/components/panels/agentChat/timelineRows.tsx`, the projection and
folds in `packages/conversation-timeline/src/` (`conversationProjection.ts`, `turnFolds.ts`). Runtime:
`src/main/conversation-runtime.ts`, providers in `src/main/providers/`. Transport (where the view's
calls go, for every machine): `src/renderer/src/components/panels/agentChat/conversationTransport.ts`
and `studioChat.ts`. Wire: `conversation.*`, `session.*` (`packages/studio-protocol/src/chat.ts`).
Doc: `docs/conversations.md`. Tests: `src/main/conversation-runtime.test.ts`,
`packages/conversation-timeline/test/`, `src/seams/studioRpcSeam.test.ts`.

**Composer** (the box a message is typed in): `src/renderer/src/components/panels/agentChat/ComposerField.tsx`,
`composerControls.tsx`, `composerContextPicker.tsx`; the slash commands in `src/main/conversation-commands/`.
Its draft, and how each conversation was left, are kept on this device by the chat's address
(`src/renderer/src/components/panels/agentChat/draftStore.ts`, `conversationViewState.ts`, keyed in
`chatMemoryKeys.ts`; what was filed before addresses is moved by `chatMemory.ts`).
Tests: `src/renderer/src/components/panels/agentChat/ComposerField.test.tsx`, `draftStore.test.ts`,
`chatMemoryKeys.test.ts`.
Its "+" menu, the same in New chat and in a chat: `src/renderer/src/components/workspace/agentComposer/ComposerPlusMenu.tsx`
(its rows in `ComposerOptionsMenu.tsx`), on the kit's sliding menu (`src/renderer/src/components/ui/SlidingMenu.tsx`,
`design-system/components/sliding-menu/`). Tests: `src/renderer/src/components/workspace/agentComposer/ComposerPlusMenu.test.tsx`,
`src/renderer/src/components/ui/SlidingMenu.test.tsx`.

**Pills above the composer** (a chat's live sub-agents, task list, pull request, running work and scheduled
messages, one card each; the tray's minimise): `src/renderer/src/components/panels/agentChat/chatPills.tsx` on
`src/renderer/src/components/ui/ChatPill.tsx` (spec `design-system/components/chat-pill/component.md`), the tray in
`src/renderer/src/components/panels/agentChat/composerTray.tsx`; which pill shows is
`packages/conversation-timeline/src/chatPills.ts`, which the phone reads too
(`mobile/src/features/conversations/chatPillsLogic.ts`, `ChatPills.tsx`). Remembered in Settings ▸ Appearance
(`appearance.chatPills`, `appearance.composerTrayMinimised`). Tests:
`src/renderer/src/components/panels/agentChat/chatPills.test.tsx`, `composerTray.test.tsx`,
`packages/conversation-timeline/test/chatPills.test.ts`, `mobile/src/features/conversations/chatPills.regression.test.js`.

**The Skills button** (beside the composer's "+"; every skill a chat can use, used lately first, then grouped by
where each comes from, searchable; a click puts it in the box; the "+" menu's "Skills, plugins & MCPs" row opens the
same card in an open chat): `src/renderer/src/components/panels/agentChat/chatSkills.tsx` on the pills' card and
`ChatToolButton` (`src/renderer/src/components/ui/ChatPill.tsx`), wired in `AgentChatView.tsx`
from the chat's `/` list (`useConversationCommands`) and the app's skill inventory. The ordering, grouping, search,
record of use and insertion are `packages/conversation-timeline/src/chatSkills.ts`, which the phone reads too
(`mobile/src/features/conversations/ChatSkillsSheet.tsx` and `ChatToolButtons.tsx`, through
`conversation.listCommands`). Tests:
`src/renderer/src/components/panels/agentChat/chatSkills.test.tsx`, `AgentChatView.paired.test.tsx`,
`packages/conversation-timeline/test/chatSkills.test.ts`, `mobile/src/features/conversations/chatSkills.regression.test.js`.

**The MCP button** (beside the composer's "+"; the MCP servers a chat's agent has, the connected ones counted, in
the warning tone while one failed or waits on a sign-in; its card lists each server's state in words and, for the one selected, its tools with read-only and destructive marked and the skills its plugin
brings, with Sign in or Retry where the chat's CLI can): `src/renderer/src/components/panels/agentChat/chatMcp.tsx` on
the pills' card, wired in `AgentChatView.tsx`. The servers come from `agentCapabilities.resolve` for a chat here and
`workspaces.extensions` for one on a paired machine, named by the chat so that machine reads where the chat runs (its
worktree when it has one, `src/server/workspaces/studio-workspace-reads.ts`), both answered from `src/main/mcp-server-status/registry.ts`,
which keeps each connected server's tools as the Claude and Codex runtimes report them
(`claude-agent-provider.ts`, `codex-conversation-provider.ts`). The ordering, search and the reading of a tool's
untrusted words are `packages/conversation-timeline/src/chatMcp.ts`, which the phone reads too
(`mobile/src/features/conversations/ChatMcpSheet.tsx`, `chatMcpLogic.ts`, `ChatToolButtons.tsx`). Tests:
`src/renderer/src/components/panels/agentChat/chatMcp.test.tsx`, `AgentChatView.paired.test.tsx`,
`src/main/mcp-server-status/registry.test.ts`, `packages/conversation-timeline/test/chatMcp.test.ts`,
`mobile/src/features/conversations/chatMcp.regression.test.js`.

**Workflows** (a Claude Code workflow the chat's agent ran: a sand Workflow pill while it runs, and its board in
place of the chat, a stop on the window's history, with its phases, counts, time, tokens and Stop, then its agents
queued, running and done; a card opens a pop-out whose agents open as chats; the Agents pill lists every live
sub-agent, tagged with its workflow or with the agent that started it): what the SDK reports, read by
`src/main/providers/claude-workflows.ts` (the `workflow_progress` list on the workflow's task frames, and each
agent's transcript in the run's folder, as lanes under the Workflow call) and carried as `workflow_updated`. The
merge, the board's columns and the pill are `packages/conversation-timeline/src/workflows.ts`, which the phone
reads too. The desktop's board is `src/renderer/src/components/panels/agentChat/workflowBoard.tsx`, opened through
`subagentViewStack.ts` (`boardLocation` for the history); the phone's is
`mobile/src/features/conversations/ConversationWorkflowScreen.tsx`. Tests:
`src/main/providers/claude-workflows.test.ts`, `claude-agent-provider-workflows.test.ts`,
`packages/conversation-timeline/test/workflows.test.ts`, `src/renderer/src/components/panels/agentChat/workflowBoard.test.tsx`,
`src/renderer/src/components/workspace/windowNavigationBoard.test.ts`,
`mobile/src/features/conversations/chatPills.regression.test.js`.

**Actions for a chat** (the "+" menu's This chat group: Compact, Hand off, Fork from…, Rewind to…, and the
Actions card behind "All actions for this chat…"): `src/renderer/src/components/panels/agentChat/chatActions.tsx`,
on the pills' card (`ChatPillCard`) and the "+" menu's `thisChat` section; each runs its older door's code
(`editFromHere.tsx`, `forkFromHere.tsx`, and the chat view's compact and hand-off). Which actions a chat has is
`packages/conversation-timeline/src/chatActions.ts`, which the phone reads too
(`mobile/src/features/conversations/chatActionsLogic.ts`, `ChatActionsSheet.tsx`, pages of its "+" sheet). Tests:
`src/renderer/src/components/panels/agentChat/chatActions.test.tsx`, `AgentChatView.paired.test.tsx`,
`packages/conversation-timeline/test/chatActions.test.ts`, `mobile/src/features/conversations/chatActions.regression.test.js`.

**The Knowledge pill** (shows while the chat's project has a knowledge base; its card names where it is):
`ChatPillsRow` in `src/renderer/src/components/panels/agentChat/chatPills.tsx`, read in `AgentChatView.tsx` through
`useKnowledgeBase` (`knowledgeBase.get` on the machine that runs the chat), which every reader in the window reads
again when one of them sets it. The phone draws it in `mobile/src/features/conversations/ChatPills.tsx` from
`usePhoneKnowledgeBase`. Tests: `src/renderer/src/components/panels/agentChat/chatPills.test.tsx`,
`KnowledgeBaseMenu.test.tsx`, `AgentChatView.paired.test.tsx`, `mobile/src/features/conversations/chatPills.regression.test.js`.

**New chat**: `src/renderer/src/components/workspace/agentComposer/NewAgentPanel.tsx`, its machine picker
over the one environment list (`src/renderer/src/hooks/useEnvironments.ts`), and the start on another
machine in `src/renderer/src/studio/environmentDiscovery.ts`; the launch in
`src/main/conversation-launch-service.ts`. Wire: `conversation.create` (capabilities `conversation-create`,
`new-chat-folder`, `new-chat-mode`).
Its project and machine chips are sliding menus: the project chip in
`src/renderer/src/components/workspace/agentComposer/ProjectSourceMenu.tsx` (Import from Git and New project slide
to their own pages), the machine chip in `src/renderer/src/components/workspace/agentComposer/MachineScopePicker.tsx`,
where another machine slides to the folders on it, `MachineFolders` in
`src/renderer/src/components/workspace/agentComposer/RemoteProjectPicker.tsx`.
Tests: `src/main/conversation-launch-service.test.ts`, `src/renderer/src/components/workspace/agentComposer/NewAgentPanel.test.tsx`,
`src/renderer/src/components/workspace/agentComposer/ProjectSourceMenu.test.tsx`.
Its Worktree switch opens where the project's New chat last left it, kept per project in the launch settings
of the machine that runs the chats (`projectNewChatWorktree`, `src/shared/new-chat-memory.ts`): the server's
side is `src/server/agent-setup/new-chat-memory.ts`, the window's is
`src/renderer/src/components/workspace/agentComposer/useNewChatWorktreeMemory.ts` over
`src/renderer/src/studio/newChatMemory.ts`, and the phone's is `mobile/src/features/conversations/NewChatScreen.tsx`
over `mobile/src/api/tailnetWorkspaces.ts`. Wire: `newChatMemory.get` and `.set` (capability `new-chat-memory`).
Tests: `src/shared/new-chat-memory.test.ts`, `src/server/agent-setup/new-chat-memory.test.ts`,
`src/server/rpc/studio-agent-setup.test.ts`, `mobile/src/features/conversations/launchLogic.regression.test.js`.

**Chat list and a chat's rest** (sidebar, settle, snooze, mark unread, star): `src/renderer/src/components/workspace/WorkspaceSidebar.tsx`,
`src/renderer/src/components/workspace/sidebar/`; the decisions in `src/main/automation/conversation-lifecycle.ts`
and the rest sweep in `src/main/automation/workspace-settlement-sweep.ts`. Wire: `chat-lifecycle`
(`packages/studio-protocol/src/chat-lifecycle.ts`). Tests: `src/main/automation/conversation-lifecycle.test.ts`.

**Auto compact and self-compaction**: `src/main/conversation-auto-compact.ts` wired in
`src/server/core/studio-auto-compact.ts`; an agent's own `conversation.compact` in
`src/main/automation/conversation-self-compact.ts`. The default for chats left unset is Settings ▸ Agents
(`src/renderer/src/components/settings/AutoCompactChatsSetting.tsx`); a chat's own switch is in its menu
(`src/renderer/src/components/workspace/sidebar/contextMenus.tsx`). Whether a chat compacts by itself, which turns
its prompt cache mark blue (`src/renderer/src/components/workspace/PromptCacheMark.tsx`) and its cache notice calm,
is `src/renderer/src/components/workspace/chatAutoCompact.ts`; the phone's notice reads the listed chat's
`autoCompact` (`mobile/src/features/conversations/promptCache.ts`). Tests: `src/main/conversation-auto-compact.test.ts`,
`src/main/automation/conversation-self-compact.test.ts`, `src/renderer/src/components/workspace/chatAutoCompact.test.ts`,
`src/renderer/src/components/workspace/PromptCacheMark.test.tsx`.

**Files shown in a chat** (`file.view`, the inline editor): tool and ledger in `src/server/file-views/`,
card in `src/renderer/src/components/panels/agentChat/fileView/FileViewCard.tsx`; the phone's read-only
card in `mobile/src/features/conversations/ShownStepCards.tsx`. Wire: `fileViews.*`
(capability `file-views`, `packages/studio-protocol/src/file-views.ts`). Doc: `docs/conversations.md`
("Files shown in the chat"). Tests: `src/server/file-views/file-views.test.ts`,
`src/renderer/src/components/panels/agentChat/fileView/FileViewCard.test.tsx`,
`mobile/src/features/conversations/shownSteps.regression.test.js`.

**Sub-agents** (a chat's agents as chats of their own): `src/main/subagent-lifecycle.ts`,
`src/main/automation/subagent-tools.ts`; in the view `src/renderer/src/components/panels/agentChat/SubagentChatHost.tsx`
and `subagentStatus.tsx`; the list's rows in `chatSubagents.tsx`. A finished one is given another
task in its same CLI session with `subagent.resume`, and its row counts the rounds. Doc: `docs/conversations.md`
("Subagents as full chats"). Tests: `src/main/automation/subagent-tools.test.ts`,
`src/server/core/subagent-resume.test.ts` (a resume end to end, through the host and the runtime).

**Plugin offers in a chat** (`plugin.offer`): `src/main/automation/plugin-tools.ts`,
`src/renderer/src/components/panels/agentChat/pluginOffer/PluginOfferCard.tsx`; the phone's card, which
says to install it on the desktop, in `mobile/src/features/conversations/ShownStepCards.tsx`.
Tests: `src/main/automation/plugin-tools.test.ts`, `mobile/src/features/conversations/shownSteps.regression.test.js`.

**Scheduled messages and usage-limit resumes**: `src/main/scheduled-messages/scheduled-messages.ts`,
`src/server/core/studio-scheduled-messages.ts`, `src/main/usage-limits/`.

**Schedule on the composer's "+"** (quick times, recent repeats, Custom…; a message sent later in a chat, a New chat
started later): `src/renderer/src/components/workspace/agentComposer/schedule/ScheduleMenu.tsx`, the times in
`src/renderer/src/components/workspace/agentComposer/schedule/sendTime.ts`; the phone's page in
`mobile/src/features/scheduled/schedulePage.ts` and `mobile/src/features/scheduled/SchedulePageView.tsx`.
Tests: `src/renderer/src/components/workspace/agentComposer/schedule/ScheduleMenu.test.tsx`,
`src/renderer/src/components/workspace/agentComposer/schedule/sendTime.test.ts`, `mobile/src/features/scheduled/schedule.regression.test.js`.

**Importing CLI sessions**: `src/main/conversation-import/conversation-import-service.ts`,
`src/renderer/src/components/onboarding/ConversationImportPicker.tsx`.
Tests: `src/main/conversation-import/conversation-import-service.test.ts`.

**Chat export**: `src/main/chat-export/`.

## Agents in terminals

**Terminal agents and terminals**: `src/server/terminals/studio-terminals.ts`, `src/main/agent-launch-service.ts`,
the view `src/renderer/src/components/panels/TerminalView.tsx`. Wire: `terminals.*` (owners only,
`packages/studio-protocol/src/terminals.ts`). Tests: `src/main/agent-launch-service.test.ts`.
A first message the CLI never read (`src/main/deferred-prompt-delivery.ts`, taken with
`terminal.takeUndeliveredPrompts`) is kept in its agent's pane with Copy message
(`src/renderer/src/components/panels/terminalAgent/ReturnedPromptRows.tsx`, `src/renderer/src/store/returnedPromptStore.ts`,
`src/renderer/src/utils/undeliveredPrompt.ts`). Tests: `src/renderer/src/components/panels/terminalAgent/ReturnedPromptRows.test.tsx`,
`src/renderer/src/utils/undeliveredPrompt.test.ts`.

**Project knowledge base** (Settings ▸ Knowledge, "+" ▸ Knowledge base in New chat and in a chat, and
New chat's knowledge chip): a folder, a GitHub repository kept as a local copy, or an MCP server, per
project, on the machine that runs the chat. The setting is `projectKnowledgeRoots`; its kinds, the
one line a chat's agent is told and how a folder kept before the kinds is read are
`src/shared/knowledge-base.ts`. The server's side is `src/server/agent-setup/knowledge-bases.ts` (read,
set, the repository's copy and pull in `src/main/knowledge-repositories.ts`, and what each starting
chat is given), asked by `src/main/conversation-runtime.ts` (`knowledgeBaseFor`) and handed to the
providers as `knowledgeBase`: Claude's system-prompt append and an extra directory, Codex's developer
instructions, an ACP agent's first message and reads. The pages are
`src/renderer/src/components/workspace/agentComposer/KnowledgeBaseMenu.tsx` and `KnowledgeBaseChip.tsx`
over `src/renderer/src/studio/knowledgeBases.ts`; Settings is
`src/renderer/src/components/settings/ProjectKnowledgeList.tsx`; the phone's "+" sheet pages are
`mobile/src/features/conversations/KnowledgeBaseSheet.tsx`. A terminal launch still names a folder kind
in the host-context document's knowledge section (`src/shared/project-knowledge.ts`,
`src/shared/host-context/document.ts`). In the conversation, the runtime marks each step that reads
inside the knowledge folder, or calls its MCP server, as it starts (`knowledge` on `tool_started`,
classified by `packages/conversation-protocol/src/knowledgeSteps.ts`); a run of reads is one row with
the knowledge glyph and a search is its question and sources, cut from the turn's folds by
`packages/conversation-timeline/src/knowledgeRuns.ts` and drawn by
`src/renderer/src/components/panels/agentChat/toolRows/KnowledgeRows.tsx` and the phone's
`mobile/src/features/conversations/KnowledgeStepRows.tsx`. Wire: `knowledgeBase.get`, `.set` and
`.repositories` (`knowledge-base`) and `knowledge.resolveRoot` (`agent-setup`), both in
`packages/studio-protocol/src/agent-setup.ts`. Tests: `src/shared/knowledge-base.test.ts`,
`packages/conversation-protocol/test/knowledge-steps.test.ts`,
`packages/conversation-timeline/test/knowledgeRuns.test.ts`,
`src/renderer/src/components/panels/agentChat/toolRows/KnowledgeRows.test.tsx`,
`mobile/src/features/conversations/knowledgeStepLogic.regression.test.js`,
`src/server/agent-setup/knowledge-bases.test.ts`, `src/main/conversation-runtime-knowledge.test.ts`,
`src/server/rpc/studio-agent-setup.test.ts`,
`src/renderer/src/components/workspace/agentComposer/KnowledgeBaseMenu.test.tsx`,
`src/renderer/src/components/panels/agentChat/AgentChatView.paired.test.tsx`.

## The MCP gateway (agents' tools)

**BuildDog's MCP server**: dispatch in `src/main/automation/mcp-dispatch.ts`, the socket in
`src/main/automation/mcp-socket-server.ts`, the core's tools composed in `src/server/core/studio-gateway.ts`,
the desktop's in `src/main/automation/desktop-gateway-tools.ts`; mutation classes in
`src/main/automation/studio-gateway-tools.ts`, what a paired device may call in
`src/main/automation/tailnet/tailnet-scopes.ts`. The listed tools are recorded in
`src/main/automation/__fixtures__/gateway-tools-list.json` (`UPDATE_GATEWAY_TOOLS_FIXTURE=1`). Doc:
`docs/connecting-an-mcp-client.md`. Tests: `src/main/automation/gateway-tools-parity.test.ts`,
`src/main/automation/tailnet/tailnet-device-mcp-reach.test.ts`.

**Agent-to-chat tools** (`conversation.send`, `.read`, `.wait`, `.interrupt`): `src/main/automation/conversation-chat-tools.ts`;
`conversation.create`, `.settle` and the rest in `src/main/automation/conversation-tools.ts`.
Tests: `src/main/automation/conversation-chat-tools.test.ts`, `src/main/automation/conversation-tools.test.ts`.

## Worktrees

**Worktree pool** (`worktree.lease`, Settings ▸ Worktrees): `src/main/worktree-pool/worktree-pool-service.ts`
(lease `pool-lease.ts`, return `pool-return.ts`, give-back `pool-idle.ts`), wired in
`src/server/core/studio-worktree-pool.ts`; the agent worktree cleanup in `src/main/agent-worktree-cleanup.ts`,
scheduled by `src/renderer/src/hooks/useAgentWorktreeCleanup.ts`; Settings in
`src/renderer/src/components/settings/WorktreesSettingsTab.tsx`. Wire: `worktrees.*`
(`packages/studio-protocol/src/worktrees.ts`). Doc: `docs/design/worktree-pool.md`.
Tests: `src/main/worktree-pool/worktree-pool-service.test.ts`, `src/main/agent-worktree-cleanup.test.ts`.

## Other machines

**Paired machines and devices over the tailnet**: `src/main/automation/tailnet/` (gateway server, devices,
mesh), the window's side in `src/renderer/src/components/remote/` and
`src/renderer/src/components/settings/RemoteTailnetSettingsTab.tsx`; a paired desktop's chats through
`src/renderer/src/components/panels/agentChat/pairedChat.ts`. What the window keeps of other machines while they are
away: each machine's last-known chat list in `src/renderer/src/studio/environmentChatsCache.ts`, and each chat's
last-known conversation, drawn read only while its machine is not connected, in
`src/renderer/src/studio/environmentChatSnapshots.ts` (tests beside each). Doc: `docs/conversations.md` ("Remote
connection over the tailnet"), `docs/compatibility.md`. Tests: `src/main/automation/tailnet/tailnet-device-reach.test.ts`,
`tests/cross-client/`.

**SSH machines**: `src/main/environments/ssh/` (`ssh-environments.ts`, `ssh-connect-script.ts`), Settings in
`src/renderer/src/components/settings/SshMachinesSection.tsx`. Doc: `docs/ssh-machines-checklist.md`.

**Containers** (a machine reached with `docker exec`): `src/main/environments/container/`, Settings in
`src/renderer/src/components/settings/ContainerMachinesSection.tsx`. In New chat, "+" ▸ Container slides to where
the chat runs and to New container… (`src/renderer/src/components/workspace/agentComposer/ContainerMenu.tsx`), and
the cube takes the machine chip's place once one is picked
(`src/renderer/src/components/workspace/agentComposer/ContainerChip.tsx`). Doc: `docs/design/container-chats.md`.
Tests: `src/renderer/src/components/workspace/agentComposer/ContainerMenu.test.tsx`,
`src/renderer/src/components/workspace/agentComposer/NewAgentPanel.launch.test.tsx`,
`src/renderer/src/components/settings/ContainerMachinesSection.test.tsx`.

**WSL distributions**: `src/main/hosts/` (`wsl-host.ts`, `wsl-install.ts`), `src/server/wsl/`. Doc:
`docs/wsl-server-checklist.md`, `docs/conversations.md` ("Chats on a WSL machine").

**Environments** (another BuildDog's chats shown here): `src/main/environments/environment-registry.ts`,
`src/server/environment/`. Tests: `tests/cross-client/`.

**The phone app**: its own package in `mobile/` (`mobile/README.md`), chats in
`mobile/src/features/conversations/`, the protocol client in `mobile/src/api/`. Gate: `npm run ci` inside `mobile/`.

**Web client** (a browser tab on a BuildDog): served by `src/server/web/` (`web-front-door.ts`, `web-listener.ts`),
the browser build's shims in `src/renderer/src/web/`; embedded chats in `src/renderer/src/web/embed/`
(doc `docs/embedding-a-conversation.md`).

## The BuildDog server and protocol

**BuildDog core and server**: `src/server/core/studio-core.ts` (what a BuildDog holds), `src/server/core/studio-rpc.ts`
(what it serves), the router `src/server/rpc/studio-rpc-router.ts` and welcome `src/server/rpc/studio-rpc-server.ts`;
methods, scopes and capabilities in `packages/studio-protocol/src/` (`methods.ts`, `handshake.ts`, `scopes.ts`).
Doc: `docs/design/studio-server.md`, `docs/compatibility.md`. Tests: `src/seams/studioRpcSeam.test.ts`,
`src/server/studio-server.smoke.test.ts`, the cross-client gate (`scripts/cross-client-gate.mjs`).

**Files by path** (Files pane, editor, palette): `src/server/files/studio-file-system.ts`,
`src/server/rpc/studio-file-system.ts`, the window's client `src/renderer/src/studio/files.ts`.
Wire: `files.*` (`packages/studio-protocol/src/file-system.ts`).

**Git and pull requests**: `src/server/git/studio-git.ts`, `src/server/pull-requests/`, the panel
`src/renderer/src/components/panels/GitPanel.tsx`. Doc: `docs/design/agent-changes.md`.

**The data folder's database** (`studio.sqlite` in each data folder): opening, the worker connections and the damaged-file and
folder errors in `src/server/db/database.ts`, chat history (logs and receipts) in
`src/server/db/chat-logs.ts`, the chat records (the workspace registry's rows) and the windows' views of chats (`chat_views`)
in `src/main/workspace-registry-store.ts`,
stores kept whole as one row (schedules, scheduled messages, usage-limit resumes) in `src/server/db/snapshot-storage.ts`,
the layout in `src/server/db/migrations.ts`. Doc: `docs/data-folder.md`. Tests: `src/server/db/database.test.ts`,
`src/server/db/chat-logs.test.ts`.

**The data folder's format** (`format.json`): a folder an older build wrote is set aside whole, beside it under a dated
name, and the start goes on with an empty one; a newer build's folder is refused. The rule in
`src/server/environment/data-format.ts`, taken by a server in `src/server/core/take-data-dir.ts` and by the desktop's shell
before any of its services reads `userData` in `src/server/core/desktop-data-folder.ts` and
`src/main/data-folder-set-aside.ts`, and said in the diagnostics log. Doc: `docs/data-folder.md`. Tests:
`src/server/environment/data-format.test.ts`, `src/server/core/take-data-dir.test.ts`,
`src/main/data-folder-set-aside.test.ts`.

## Panes beside the chat

**Windows and the chats they hold** (a window arranges chats by address: its views, layouts, pane tabs, active chat):
the view and its key in `src/shared/chat-views.ts`, the registry's views and the sync commands (`chat_view.open`,
`chat_view.close`, `chat_view.place`, `chat_view.forget`, `workspace.update_layout {chat}`) in
`src/main/workspace-registry-service.ts` and `src/shared/workspace-sync.ts`, the window's store in
`src/renderer/src/store/windowChatViews.ts` (a view no record stands for is a layer by its key, `layerIdOfChatView`) and
`src/renderer/src/store/slices/workspacesSlice.ts` (`openChatInWindow`, `closeChatAtAddress`), waiting views placed in
`src/renderer/src/store/chatViewPlacement.ts`. A removed machine's route is decided in the shell against every route
(`src/main/environments/environment-removals.ts`, fed by the mesh's `onConnectionRemoved` and the SSH machines'
`onRemoved`), recorded by `forgetChatViews` in `src/main/workspace-sync-service.ts` (kept in the snapshot's
`removedEnvironments`), and each window lets go of what it keeps of those Studios' chats (`forgetRemovedMachine` and
`reconcileRemovedEnvironments` in `src/renderer/src/studio/environmentOwnedData.ts`). Opening any machine's chat by its address:
`openEnvironmentChatAt` in `src/renderer/src/components/workspace/WorkspaceManager.tsx`; a view's tabs from the agents its
machine lists in `src/renderer/src/components/workspace/otherMachines/listedChatAgents.ts`, and the heal of a paired view's
own panes into agent tabs (`layoutHealedOwnChatTabs`) in `src/renderer/src/utils/modelRegistry.ts`. Doc:
`docs/data-folder.md`. Tests: `src/shared/chat-views.test.ts`,
`src/main/workspace-sync-service.test.ts`, `src/renderer/src/store/workspaceSyncClient.test.ts`,
`src/renderer/src/components/workspace/WorkspaceLayout.pairedView.test.tsx`.

**Editor pane** (and `editor.open`): `src/renderer/src/components/panels/EditorPanel.tsx`,
`src/main/automation/editor-tools.ts`. Tests: `src/renderer/src/components/panels/EditorPanel.diskSync.test.tsx`,
`src/main/automation/editor-tools.test.ts`.

**Editor window** (a file beside its folder's tree, in a window of its own): `src/renderer/src/components/auxWindows/ExternalEditorWindow.tsx`,
its tree `src/renderer/src/components/auxWindows/EditorFileTree.tsx`, opened by
`src/renderer/src/utils/openFileSurface.ts`. **Open file…** (any one file on this computer, in a workspace or not; the
window's button and ⌘O, and the palette's `file.open`): `src/renderer/src/utils/openAnyFile.ts`, the dialog
`fs:dialog:open-file` in `src/main/ipc/menu-dialog-ipc.ts`. Tests:
`src/renderer/src/components/auxWindows/ExternalEditorWindow.diskSync.test.tsx`,
`src/renderer/src/components/auxWindows/EditorFileTree.test.tsx`, `src/renderer/src/utils/openAnyFile.test.ts`.

**Workspace pane** (tabs, browser, canvas, documents): `src/renderer/src/components/workspace/pane/WorkspacePane.tsx`.

**Browser pane**: `src/main/browser/`, agents' tools in `src/main/automation/browser-tools.ts`.
Doc: `docs/design/browser-recording.md`.

**Canvas boards**: `src/main/canvas/canvas-service.ts`, `src/server/canvas/canvas-domain.ts`,
`src/main/automation/canvas-tools.ts`. Doc: `docs/design/canvas-pane.md`.

**Backlog**: `src/main/backlog-service.ts`, `src/server/backlog/backlog-domain.ts`, the panel
`src/renderer/src/components/panels/BacklogPanel.tsx`. Doc: `docs/backlog-item-schema.md`.

## Running on its own

**Processes agents started** (dev servers, headless browsers, anything left running): read from the machine's
processes by the identity agents pass down, in `src/server/processes/` (`agent-process-scan.ts` says what is a row,
`agent-process-reader.ts` reads `ps` and `lsof`, or the proc filesystem on Linux, `agent-process-domain.ts` lists and stops). Wire:
`processes.*` (`packages/studio-protocol/src/processes.ts`). Tests: `src/server/processes/agent-process-scan.test.ts`,
`src/server/processes/agent-process-domain.test.ts`, `src/server/rpc/studio-processes.test.ts`.
Built-in browser tabs in the same list (`browserTabs.*`): listed and closed by `src/main/browser/browser-manager.ts`
(`listAllTabs`, `requestClose`), served through `src/server/processes/browser-tabs.ts`; tabs unused for a day are closed
by `src/main/browser/browser-tab-auto-close.ts`. Tests: `src/main/browser/browser-tab-auto-close.test.ts`,
`src/main/browser/browser-manager-tab-list.test.ts`.

**Scheduled agents**: `src/main/scheduled-agents/` (`scheduler.ts`, `service.ts`), `src/server/schedules/schedules-domain.ts`.
Wire: `schedules.*`. Tests: `src/main/scheduled-agents/scheduled-agents.test.ts`.

## Extending BuildDog

**Extensions** (installing, switching on, the door): `src/main/modules/`, `src/main/module-host/`,
`src/server/extensions/extensions-domain.ts`, the door
`src/renderer/src/components/workspace/globalSurface/extensions/ExtensionsGlobalSurface.tsx`; the SDK in
`packages/extension-sdk/` (CLI, templates, guide). Wire: `extension.*` (`packages/studio-protocol/src/modules.ts`,
capability `extension-host`). Doc: `docs/extension-authors/`, `docs/compatibility.md` ("The extension host API").

**The manifest** (`extension.json`: id, tier, permissions, `main`, `contributes`): the one validator
`packages/extension-sdk/src/extension-manifest.ts` (the field table, tiers in `manifest-schema.ts`), the
shipped `packages/extension-sdk/extension.schema.json`, the guide's `packages/extension-sdk/guide/manifest.md`;
BuildDog reads it through `src/shared/modules/third-party-manifest.ts`. Tests:
`packages/extension-sdk/test/extension-manifest.test.ts`.

**Approvals and the host gate** (what an extension may call, and who for): every call an extension makes
into BuildDog passes `src/main/module-host/extension-host-gate.ts`, against the table in
`packages/extension-sdk/src/services.ts` (permissions in `permissions.ts`) and the invoker in
`src/main/module-host/extension-invocation.ts`. Approvals: `src/main/modules/extension-approvals.ts` (an installed extension's bound to its files, a development folder's to
its folder and access), the review `src/renderer/src/components/settings/ApprovalReviewDialog.tsx`. Wire: `extension.approve`. Doc:
`docs/extension-authors/permissions.md`. Tests: `src/main/module-host/main-host.gate.test.ts`,
`src/main/modules/extension-approvals.test.ts`.

**Extension frames** (a panel, door, settings section or custom editor drawn in a sandboxed frame, on every client): the
document in `src/server/extensions/frames/` (`frame-document.ts`, `frame-bootstrap.ts`, the web listener's
`frame-route.ts`), the desktop shell's `src/main/extension-frames/extension-frame-shell.ts`, the window's bridge
`src/renderer/src/modules/extension-frame-host.ts` and mount
`src/renderer/src/components/extensions/ExtensionSurfaceMount.tsx`; a frame's host calls in
`src/main/module-host/extension-frame-calls.ts`; the entry contract in `packages/extension-sdk/src/frame.ts`.
Wire: `extension.frame`, `extension.call`, `extension.contributions` (capability `extension-frames`). Tests:
`src/server/extensions/frames/frame-document.test.ts`, `src/renderer/src/modules/extension-frame-host.test.ts`,
`src/main/module-host/extension-frame-calls.test.ts`.

**Components panels** (a panel with `"ui": "components"`: its module renders a tree of BuildDog's components, which the
window checks and draws with its own controls, on every client but the phone): the module a panel imports,
`packages/extension-sdk/src/components/` (atoms, `setup`, the host facades, the catalogue and its limits in
`catalog.ts`, the tree check in `tree.ts`, the guest's `ui.*` messages in `messages.ts`); bundled for the frame by
`scripts/build-components-runtime.mjs` into `src/server/extensions/frames/components-runtime.generated.ts` and booted
by `src/server/extensions/frames/frame-bootstrap.ts`; drawn by the window's
`src/renderer/src/components/extensions/components/` (`ComponentsPanelHost.tsx`, the run in
`componentsPanelSession.ts`, the edit protocol in `componentValue.ts`, the stationary rule in `componentGestures.ts`);
persisted atoms kept by `src/main/module-host/extension-panel-atoms.ts` behind the frame methods `atoms.read`,
`atoms.write` (`src/main/module-host/extension-frame-calls.ts`). The testing kit
`packages/extension-sdk/src/testing-components.ts` (`mountPanel`, `defineCheck`), `check`'s child
`packages/extension-sdk/src/check-panel.ts`, and a shot drawn by `src/main/extension-frames/extension-shot.ts`
(the window's side of the run in `components-shot-exchange.ts`, the tree drawn by
`src/renderer/src/components/extensions/components/ComponentsShotApp.tsx`). Wire:
`extension.frame`, `extension.call` (capability `extension-frames`). Guide
`packages/extension-sdk/guide/components.md`; template `packages/extension-sdk/templates/components/`; sample
`packages/extension-sdk/examples/components-sample/`. Tests: `packages/extension-sdk/test/components-runtime.test.ts`,
`packages/extension-sdk/test/components-tree.test.ts`, `packages/extension-sdk/test/components-testing.test.ts`,
`packages/extension-sdk/test/components-sample.test.ts`, `src/server/extensions/frames/components-frame.test.ts`,
`src/main/module-host/extension-panel-atoms.test.ts`,
`src/renderer/src/components/extensions/components/componentsPanelSession.test.ts`,
`src/renderer/src/components/extensions/components/componentGestures.test.ts`.

**Custom editors** (an extension's editor for files of a type, in the file's tab, with a document session): the
contribution in `packages/extension-sdk/src/extension-manifest.ts` and which editor takes a file in
`packages/extension-sdk/src/custom-editors.ts`; the frame's `studio.document` in
`packages/extension-sdk/src/editor-document-script.ts` (inlined by `src/server/extensions/frames/frame-bootstrap.ts`);
the window's choice of editor `src/renderer/src/modules/extension-editors.ts`, its document session
`src/renderer/src/modules/extension-editor-session.ts`, drawn by
`src/renderer/src/components/extensions/ExtensionEditorView.tsx` and
`src/renderer/src/components/extensions/EditorViewPicker.tsx` from
`src/renderer/src/components/panels/EditorPanel.tsx`; reads and saves through `files.*` in
`src/main/module-host/extension-files.ts`. Wire: `extension.frame` (`point: customEditors`), `extension.call`
(capability `extension-editors`). Sample: `packages/extension-sdk/examples/todo-editor/`; template
`packages/extension-sdk/templates/editor/`. Tests: `packages/extension-sdk/test/custom-editors.test.ts`,
`src/renderer/src/modules/extension-editor-session.test.ts`, `src/renderer/src/modules/extension-editors.test.ts`.

**What extensions hand agents** (an extension's skills, MCP servers and model providers, `contributes.skills`,
`.mcpServers`, `.providers`): the points and their shared rules in `packages/extension-sdk/src/extension-manifest.ts`
and `packages/extension-sdk/src/agent-contributions.ts`; checked at install in
`src/server/extensions/agent-contributions/install-checks.ts`; projected (skill copies, servers, providers, restart-safe)
by `src/server/extensions/agent-contributions/projection.ts`, reconciled from `src/main/modules/module-lifecycle.ts`
after every install, approval, switch and uninstall and at every start; what a local server or a provider asks for in
`src/main/modules/extension-approvals.ts`. Reach: terminal launches in `src/main/integrations/launch-integration.ts`,
Claude Code and Codex chats in `src/main/providers/claude-agent-provider.ts` and
`src/main/providers/codex-conversation-provider.ts` (through `src/main/conversation-runtime.ts`), providers in
`src/main/plugin-registry.ts` and `src/main/plugin-registry-instance.ts`, their keys in `src/main/secret-store.ts`, their
requests held to the base URL's origin in `src/main/providers/openai-compatible-provider.ts`. Review:
`src/renderer/src/components/settings/ApprovalReviewDialog.tsx` and `ExtensionRow.tsx`, through
`src/renderer/src/components/settings/extensionContributions.ts`. Template `packages/extension-sdk/templates/agent-kit/`.
Tests: `src/server/extensions/agent-contributions/projection.test.ts`, `packages/extension-sdk/test/agent-contributions.test.ts`,
`src/main/integrations/launch-integration.test.ts`, `src/main/providers/extension-provider-key.test.ts`,
`src/main/modules/extension-approvals.test.ts`.

**Extension workers** (an extension's `main`, in a process of its own): `src/server/extensions/workers/`
(`worker-manager.ts`, `worker-process.ts`, the fork's own `worker-entry.ts`, its environment in
`worker-env.ts`; its TypeScript loaded as written by `packages/extension-sdk/src/source-hooks.ts`). Tests: `src/server/extensions/workers/worker-lifecycle.test.ts`,
`src/server/extensions/workers/worker-invocations.test.ts`.

**BuildDog's events for extensions** (a worker's `contributes.events` and `studio.events.on`, a surface's `studio.on`):
the events, their permissions and payloads in `packages/extension-sdk/src/events.ts` (the manifest field in
`packages/extension-sdk/src/extension-manifest.ts`); read off BuildDog's workspaces, terminals and agents by
`src/server/extensions/events/studio-events.ts` and carried by `src/server/extensions/events/extension-events.ts`
(wired in `src/server/core/studio-core.ts`, bound to the workers in `src/server/desktop/server-modules.ts` and
`src/main/app-main.ts`); delivered to a worker by `src/server/extensions/workers/worker-manager.ts` (`deliverEvent`)
and `worker-entry.ts`; to a surface through the frame method `events.subscribe`
(`src/main/module-host/extension-frame-calls.ts`), the window's `src/renderer/src/modules/extension-frame-host.ts`
and `src/renderer/src/components/extensions/ExtensionSurfaceMount.tsx`, and the connection's
`extension.studioEvents` (`src/server/rpc/studio-rpc-connection.ts`); the window's own typography in
`src/renderer/src/modules/extension-editor-typography.ts`. Wire: `extension.studioEvents`
(`packages/studio-protocol/src/modules.ts`); the dev loop fires one at a development folder's extension with
`extension.dev.studioEvent` (`src/main/automation/extension-dev-tools.ts`). Guide
`packages/extension-sdk/guide/events.md`. Tests:
`src/server/extensions/events/extension-events.test.ts`, `src/server/rpc/studio-modules.test.ts`,
`src/main/module-host/main-host.gate.test.ts`, `src/renderer/src/modules/extension-frame-host.test.ts`.

**Terminals for extensions** (`terminals:send`, `terminals:read`, a worker's `getTerminalService`): the SDK's
`packages/extension-sdk/src/terminals.ts`; the host's `src/main/module-host/extension-terminals.ts` (built over the
core's terminals in `src/server/core/studio-core.ts`, provided by `src/main/modules/agent-runtime-module.ts`), its
gate rows in `packages/extension-sdk/src/services.ts`; closed on uninstall and kill by
`src/main/modules/module-lifecycle.ts` (`removing`), let go on switch-off by the workers' `released`. Guide
`packages/extension-sdk/guide/events.md`. Tests: `src/main/module-host/extension-terminals.test.ts`,
`src/main/module-host/main-host.gate.test.ts`, `src/server/extensions/worker-revocation.test.ts`,
`src/server/rpc/studio-extension-browser.test.ts` (an owner's browser tab is refused them).

**The extension dev loop** (no build step; a development folder loaded where it is and again on every save; the
`sprintengine-extension` CLI): source as written in `packages/extension-sdk/src/source-modules.ts` (a surface's
types, JSX and relative imports, gathered by `src/main/modules/extension-surface-entries.ts` `readSurfaceModules`
into the frame document of `src/server/extensions/frames/frame-bootstrap.ts`) and
`packages/extension-sdk/src/source-hooks.ts` (a worker's types, installed by
`src/server/extensions/workers/worker-entry.ts`). Development folders in `src/main/modules/extension-dev-folders.ts`,
loaded after the installed extensions by `src/main/modules/user-module-registry.ts` and registered through
`src/main/modules/module-lifecycle.ts` (`devLoad`, `devUnload`, `devFolders`); a save heard by
`src/server/extensions/dev/dev-folder-watch.ts`, read once per change by
`src/server/extensions/extension-discovery.ts` (that folder alone on a save), and loaded live, as an install or an
approval is, by `src/server/extensions/extension-reload.ts`; what happened kept in `src/server/extensions/dev/dev-events.ts`. Their
approval: `devFolderApprovalFingerprint` in `src/main/modules/extension-approvals.ts` and
`classifyDevelopmentExtension` in `src/main/modules/module-signature.ts`; asked of the person by the window's
`src/renderer/src/components/settings/DevFolderApprovalHost.tsx` and shown by
`src/renderer/src/components/settings/ThirdPartyModuleList.tsx` and
`src/renderer/src/components/settings/ApprovalReviewDialog.tsx`, added from
`src/renderer/src/components/settings/addThirdPartyModuleFromFolder.ts`; surfaces redrawn on a `revision` by
`src/renderer/src/modules/extension-contributions.tsx`. The CLI: `packages/extension-sdk/src/cli.ts` (usage),
`cli-commands.ts`, `cli-authoring.ts` (`validate`, `inspect`, `test`, `check`, with `check-worker.ts`), `cli-dev.ts`
(`dev …`, `shot`), `cli-output.ts` (`--json`, error and exit codes) and `cli-studio.ts` (the gateway's local socket).
Installing, updating and opening a published extension from outside the window: the CLI's
`packages/extension-sdk/src/cli-install.ts` (`install`, `update`, `open`), sources read by
`packages/extension-sdk/src/install-source.ts`, the tools in `src/main/automation/extension-install-tools.ts`
(`extension.install`, `extension.update`, `extension.open`) over the catalogue's `installKey`, `installFrom` and
`updateNow` (`src/server/extensions/catalogue/extension-catalogue.ts`); a waiting install asked of the person by
`DevFolderApprovalHost.tsx` (`reviewAsked`); a panel or an editor shown in a window (`src/shared/extension-open.ts`)
by `src/main/extension-open-broker.ts` (one window at a time, never raised), over the control channel out of
process (`src/server/extensions/extension-open-bridge.ts`), and in the window by
`src/renderer/src/hooks/useExtensionOpenRequests.ts` (`src/renderer/src/modules/extension-open-plan.ts`). Tests:
`src/main/extension-open-broker.test.ts`, `src/server/extensions/extension-open-bridge.test.ts`,
`src/renderer/src/modules/extension-open-plan.test.ts`, `packages/extension-sdk/test/cli-install.test.ts`,
`packages/extension-sdk/test/install-source.test.ts`, `src/main/automation/extension-install-tools.test.ts`,
`src/server/extensions/catalogue/extension-catalogue.test.ts`.
Agents' tools: `src/main/automation/extension-dev-tools.ts` (`extension.dev.*`, held to their caller by
`bindDevToolsToCaller`, bound in `src/server/core/studio-gateway.ts`) and
`src/main/automation/extension-shot-tool.ts` (`visual.extension_shot`), drawn by
`src/main/extension-frames/extension-shot.ts`. Wire: `extension.devFolders`, `extension.devLoad`,
`extension.devUnload` (an owner's), a contribution's `revision`, an installed view's `development`
(`packages/studio-protocol/src/modules.ts`). Templates `packages/extension-sdk/templates/`; guide
`packages/extension-sdk/guide/dev-loop.md` and `packages/extension-sdk/guide/start.md`; the agents' skill
`resources/studio-plugin/sprintengine-studio/skills/studio-extensions/SKILL.md`. Tests:
`packages/extension-sdk/test/source-modules.test.ts`, `packages/extension-sdk/test/cli-authoring.test.ts`,
`packages/extension-sdk/test/cli-dev.test.ts`, `src/server/extensions/extension-discovery.test.ts`,
`src/main/modules/extension-dev-folders.test.ts`, `src/server/extensions/extension-reload.test.ts`,
`src/main/automation/extension-dev-tools.test.ts`, `src/main/modules/extension-surface-entries.test.ts`,
`src/server/extensions/workers/worker-entry.test.ts`.

**The extension catalogue** (browsing, installing from a catalogue entry or a git URL, updates, the kill
list, install links): the format, its schema and the release entry in
`packages/extension-sdk/src/catalogue.ts` (`catalogue.schema.json`, guide `packages/extension-sdk/guide/catalogue.md`),
a commit's folder written out in `packages/extension-sdk/src/git-source.ts`, the CLI's
`packages/extension-sdk/src/release-entry.ts`. BuildDog's side in `src/server/extensions/catalogue/`:
`extension-catalogue.ts` (the checks, installs, updates and views, hung off the lifecycle in
`src/main/modules/module-lifecycle.ts`), `catalogue-checkout.ts`, `catalogue-fetch.ts` (the addresses BuildDog
reads, `EXTENSION_CATALOGUE_BASE`), `catalogue-files.ts` (what it keeps in the data folder), `kill-list.ts`
and `claude-plugin-extension.ts`; a killed version is held back in `src/main/modules/module-signature.ts`. The
page: `src/renderer/src/components/settings/ExtensionCatalogueBrowse.tsx` and the git URL dialog
`src/renderer/src/components/settings/GitInstallDialog.tsx`, from
`src/renderer/src/components/settings/ModulesSettingsTab.tsx`, over `windowCatalogueLifecycle` in
`src/renderer/src/studio/moduleLifecycle.ts` (a browser tab too); notices kept for a client that was away in
`src/server/rpc/studio-modules.ts`; install links in
`src/shared/extension-install-link.ts` and `src/main/extension-link-router.ts`. Wire: `extension.catalogues`,
`extension.catalogueEntry`, `extension.catalogueImage`, `extension.catalogueAdd`, `extension.catalogueRemove`,
`extension.installFrom`, `extension.update` (`packages/studio-protocol/src/modules.ts`). Tests:
`packages/extension-sdk/test/catalogue.test.ts`, `src/server/extensions/catalogue/extension-catalogue.test.ts`,
`src/shared/extension-install-link.test.ts`, `src/main/extension-link-router.test.ts`,
`src/renderer/src/components/settings/ModulesSettingsTab.test.tsx`, `src/renderer/src/studio/moduleLifecycle.test.ts`.

**Agent hooks** (an extension's worker checks, changes or refuses what agents and BuildDog are about to do): the
points in `packages/extension-sdk/src/hooks.ts`, the chain in `src/server/extensions/hooks/extension-hooks.ts`
(who each runs as in `hook-invokers.ts`), served by `src/server/extensions/workers/worker-manager.ts` (`runHook`);
wired at a Claude Code chat's tool calls (`src/main/providers/claude-agent-provider.ts`, through
`src/main/conversation-runtime.ts`), launches at one door per runtime (a chat's first session in
`src/main/conversation-runtime.ts`, a terminal's spawn in `src/server/extensions/hooks/launch-hooks.ts`), every
message nobody typed at the runtime's `sendTurn` (`hookAs`, set by each of BuildDog's own senders), terminal agents'
prompts and raw writes (`src/server/extensions/hooks/control-plane-hooks.ts`) and a tour's prompt
(`src/main/tours/tour-service.ts`), new workspaces (`src/main/conversation-launch-service.ts`, before a new chat's
worktree is cut, and `src/server/extensions/hooks/workspace-hooks.ts`) and editor saves
(`src/server/rpc/studio-file-system.ts`). Wire: `files.writeText` `save`. Sample:
`packages/extension-sdk/examples/tool-guard/`; template `packages/extension-sdk/templates/hook-guard/`; guide
`packages/extension-sdk/guide/hooks.md`. Tests: `src/server/extensions/hooks/extension-hooks.test.ts`,
`src/server/extensions/hooks/launch-hooks.test.ts`, `src/main/conversation-runtime-hooks.test.ts`,
`src/main/providers/claude-agent-provider-extension-hooks.test.ts` (and its opt-in `.live.test.ts` against the real
CLI).

**Content contributions** (syntaxes, keybindings, status bar items, settings; no approval needed): checked by
`packages/extension-sdk/src/content-syntaxes.ts`, served by `src/main/modules/extension-content.ts` and
`src/main/modules/extension-declared-settings.ts`; drawn by `src/renderer/src/lib/highlight/contributedSyntaxes.ts`,
`src/renderer/src/modules/extension-contributions.tsx` (keybindings, status bar items) and
`src/renderer/src/components/extensions/ExtensionSettingsForm.tsx`. Wire: `extension.content`,
`extension.settings`, `extension.setSetting`. Sample: `packages/extension-sdk/examples/content-sample/`. Tests:
`packages/extension-sdk/test/content-contributions.test.ts`, `src/main/modules/extension-content.test.ts`.

**A command that takes over a BuildDog action** (`replaces` in `contributes.commands`): the field and its action list
in `packages/extension-sdk/src/extension-manifest.ts`; counted as access in `src/main/modules/extension-approvals.ts`;
which extension wins, and the loser's log line, in `src/main/modules/extension-replacement-log.ts`; run in the window,
with BuildDog's own after 2 s or a failure, by `src/renderer/src/modules/extension-replacements.ts`, from the command
paths of `src/renderer/src/components/workspace/WorkspaceManager.tsx`; shown in
`src/renderer/src/components/settings/ApprovalReviewDialog.tsx`. Tests:
`src/renderer/src/modules/extension-replacements.test.ts`, `src/main/modules/extension-replacement-log.test.ts`,
`src/main/modules/extension-approvals.test.ts`, `packages/extension-sdk/test/extension-manifest.test.ts`.

**Skills and plugins**: `src/main/skills/`, `src/server/agent-setup/`, `src/main/marketplace/` (Claude Code
plugins from the marketplace). Doc: `resources/marketplace/README.md`.

**Skill marks** (the mark beside every skill: its plugin's logo, else a glyph a word in its name picks, else
a shape its name hashes to): the picking and the drawings in `packages/conversation-timeline/src/skillGlyphs.ts`,
shared by every client; the desktop's `src/renderer/src/components/ui/SkillMark.tsx` and the phone's
`mobile/src/components/glyphs/SkillMark.tsx`; a skill's plugin logo, found on the skill's machine and carried
as `pluginArtwork` on installed skills and on a CLI's skill commands, in `src/shared/skill-plugin-artwork.ts` and
`src/server/core/studio-skill-artwork.ts`, checked and picked by `packages/conversation-protocol/src/skillArtwork.ts`.
Spec: `design-system/components/skill-mark/component.md`, assets `design-system/glyphs/` (`skill-<glyph>.svg`, `skill-shape-<shape>.svg`). Tests:
`packages/conversation-timeline/test/skillGlyphs.test.ts`, `src/renderer/src/components/ui/SkillMark.test.tsx`,
`mobile/src/components/glyphs/skillMark.regression.test.js`, `src/shared/skill-plugin-artwork.test.ts`,
`src/server/core/studio-skill-artwork.test.ts`, `packages/conversation-protocol/test/skill-artwork.test.ts`.

**Artifacts** (published pages): `src/main/artifacts/`. Doc: `docs/design/artifacts.md`.

## The app around it

**Settings** (a page: its sections take the sidebar under a Chats row, and the section fills the main area):
`src/renderer/src/components/settings/SettingsPanel.tsx`, one section per file beside it, mounted as the
`settings` door by `src/renderer/src/components/settings/SettingsPage.tsx`. The section it shows is the store's
`settingsOverlay.initialTab` (`openSettingsOverlay`, `setSettingsSection` in
`src/renderer/src/store/slices/settingsSlice.ts`), which is the page's history view, read through
`src/renderer/src/components/settings/settingsSections.ts`. Tests:
`src/renderer/src/components/settings/SettingsPage.test.tsx`,
`src/renderer/src/components/workspace/windowNavigationHistory.test.tsx`.

**Log and failure toasts** (Settings ▸ Log: the errors and warnings this window keeps, newest first; the bell
they used to live in is gone): the list is `src/renderer/src/store/notificationStore.ts`, filed by
`publishDiagnostic` (`src/renderer/src/utils/diagnostics.ts`), a module's `notify`
(`src/renderer/src/components/workspace/useModuleNotificationIngest.ts`) and an undelivered first message. The page
is `src/renderer/src/components/settings/LogSettingsTab.tsx`, its rows' actions from
`src/renderer/src/utils/notificationActions.ts`. A failure's toast, with Open the log, is told from the same list by
`src/renderer/src/components/workspace/useFailureToasts.ts` and `failureToastFor` in
`src/renderer/src/utils/logEntries.ts`. Desktop only: the log is this window's own record, and the phone's bell is a
view over its chats. Tests: `src/renderer/src/utils/logEntries.test.ts`,
`src/renderer/src/components/settings/LogSettingsTab.test.tsx`,
`src/renderer/src/components/workspace/useFailureToasts.test.tsx`.

**Back and Forward** (a window's history: the mouse buttons, the title-bar arrows, the shortcuts): each entry names
the page, and the sidebar follows from the page (the chats beside everything but Settings), so a step restores both.
The stack in
`src/renderer/src/utils/workspaceNavigationHistory.ts`; the window's location, recorder, step and restore in
`src/renderer/src/components/workspace/windowNavigationHistory.ts`, wired in `WorkspaceManager.tsx`. Desktop only:
the phone moves between screens with its own back. Tests: `src/renderer/src/utils/workspaceNavigationHistory.test.ts`,
`src/renderer/src/components/workspace/windowNavigationHistory.test.tsx`.

**Agent CLIs** (Settings ▸ Agents: detecting, installing and updating each CLI): detection and installs in
`src/main/cli-runtime-install.ts`, the update chosen by where a CLI's file lives in `src/main/cli-update-plan.ts`,
version checks in `src/main/cli-version-advisory.ts`, served by `src/main/cli-runtimes.ts`. The rows in
`src/renderer/src/components/settings/AgentClisSection.tsx` and `CliUpdatePanel.tsx`, the toast in
`src/renderer/src/components/workspace/manager/cliUpdateToast.ts`. Wire: `cliRuntimes.*`, `cliVersions.*`
(`packages/studio-protocol/src/agent-settings.ts`). Tests: `src/main/cli-update-plan.test.ts`,
`src/main/cli-update-settle.test.ts`, `src/renderer/src/components/settings/CliUpdatePanel.test.tsx`.

**Model lists** (each CLI's models in every picker and in Settings ▸ Agents): the merge of what the CLI
reports, the model manifest and the person's own ids in `src/shared/cli-model-catalog.ts`; the manifest in
`src/shared/cli-model-manifest.json` (refreshed from the repository by
`src/main/model-discovery/model-manifest-client.ts`); discovery in `src/main/model-discovery/`; the Settings
list in `src/renderer/src/components/settings/CliModelList.tsx`. Wire: `cliModels.*`. Tests:
`src/shared/cli-model-catalog.test.ts`, `src/main/model-discovery/model-manifest-client.test.ts`.

**Failures with a fix** (a failed turn, a sub-agent that ended, a CLI update): the kinds on the wire in
`packages/conversation-protocol/src/failure.ts`, filled by the providers (`claudeTurnFailure`,
`codexTurnFailure`, `src/main/providers/agent-failure-error.ts`); what each means to a person in
`packages/conversation-timeline/src/agentFailure.ts`, drawn by the desktop's turn card (`TurnErrorBlock` in
`src/renderer/src/components/panels/agentChat/timelineRows.tsx`) and the phone's
(`mobile/src/features/conversations/conversationParts.tsx`). Tests:
`packages/conversation-timeline/test/agentFailure.test.ts`, `src/main/providers/agent-failure-kinds.test.ts`.

**Extensions page** (the rail's Extensions glyph: one page in the main area, beside the chats, with five filters, a
search, the installed extensions with Open, this machine's MCP servers with their switches and Sign in or Retry, and
Browse catalogue): `src/renderer/src/components/extensions/ExtensionsPage.tsx`, its filter and search rules in
`extensionsPageModel.ts`, the page's and the catalogue's ids in
`src/renderer/src/components/workspace/extensionsPage.ts`, the extension rows in `extensionDoorRows.ts`, their counts in
`useExtensionsBadges.ts`; what a chat lends the page about its MCP servers in
`src/renderer/src/components/panels/agentChat/chatMcpReach.ts`. The catalogue it browses is the `extensions` door
(`ExtensionsGlobalSurface.tsx`), which ends with its lists. Tests:
`src/renderer/src/components/extensions/ExtensionsPage.test.tsx`, `extensionsPageModel.test.ts`,
`src/renderer/src/components/workspace/windowNavigationHistory.test.tsx`.

**Usage** (a page in the main area, beside the chats): `src/main/usage/usage-service.ts`,
`src/renderer/src/components/usage/UsageDashboard.tsx`, mounted as the `usage` door by `WorkspaceManager.tsx`; the
account menu's Usage row, with the week's bars and today's cost, in
`src/renderer/src/components/workspace/AccountUsageRow.tsx`.

**App rail** (Home, Extensions, and at its foot the update glyph, Settings and the account):
`src/renderer/src/components/workspace/AppRail.tsx`, mounted in `WorkspaceManager.tsx` with
`SidebarAccountBar.tsx` at its foot; the update glyph in `AppUpdateRailButton.tsx` and `appUpdateRail.ts`; the
signed-out account face in `src/renderer/src/components/brand/BrandMark.tsx`. The account menu is a sliding menu
(`AccountControl` in `SidebarAccountBar.tsx`): Usage opens its page, and Remote, Sessions and Processes slide to
their lists, built in `AccountSurfaces.tsx` from `src/renderer/src/components/workspace/topbar/RemotePopover.tsx`, `SessionsPopover.tsx` and
`ProcessesPopover.tsx`. Tests: `AppRail.test.tsx`, `SidebarAccountBar.railFoot.test.tsx`,
`SidebarAccountBar.accountMenu.test.tsx`, `AccountUsageRow.test.tsx`.

**Design system** (every visual change): `design-system/` (`design-system/USAGE.md`, one
`component.md` per component), the app's tokens in `src/renderer/src/assets/index.css`, primitives in
`src/renderer/src/components/ui/`. Lints: `scripts/lint-design-tokens.mjs` and the others `npm run lint` runs.

**Words the app shows**: `src/shared/copy/en.ts` (`npm run report:copy`; `--check` in `npm run lint` holds each file to `scripts/report-copy-baseline.json`).
