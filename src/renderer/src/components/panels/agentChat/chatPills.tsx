// The pills above a chat's composer: what the chat has going on, one pill
// each, shown only while it has something to say (owner, 2026-12-03). Agents
// (its live sub-agents, in their harnesses' logos), Tasks (the agent's own
// list, with a Codex goal at the top of its card), the pull request, Running
// (the servers it linked and the shells and monitors its process left
// running) and Scheduled (the messages it will send later). Each opens one
// card above the row; the right-hand panel keeps the full detail.
//
// At the row's far end stands Knowledge, while the chat's project has a
// knowledge base, whose card names where it is and nothing else (owner,
// 2026-12-03). MCP and Skills, what the chat can use rather than what it has
// going on, are quiet buttons beside the composer's "+" (owner, 2026-12-05;
// `chatMcp.tsx`, `chatSkills.tsx`), and open their cards above this row.
//
// Every pill is calm, a neutral fill with its hue in the glyph alone, until
// its state needs the person (`pillAttention`).
//
// They took over the composer tray's checklist, background-work, goal and
// scheduled rows; the tray keeps only what needs the person now.
//
// Every fact here is read off what the chat's server already sends, the same
// for a chat on this computer and one on a paired machine
// (`ConversationChatBody` hands them in), and the phone reads the same facts
// through the shared rules in `chatPills.ts` of the timeline package.

import React, { memo, useCallback, useEffect, useId, useMemo, useRef, useState, type JSX } from 'react'

import {
  CHAT_STATUS_PILLS,
  chatPillsSaying,
  childAgentLanes,
  collectAgentLanes,
  deriveTaskList,
  liveAgentsForPill,
  pullRequestsForPill,
  runningPillOf,
  tasksPillShows,
  withoutWorkflowTasks,
  workflowPillOf,
  type ChatStatusPillId,
  type TodoStepStatus,
  type WorkflowPill,
} from '../../../../../../packages/conversation-timeline/src/public'
import type {
  ConversationBackgroundTask,
  ConversationGoal,
  ConversationWorkflow,
  ConversationWorkflowAgent,
} from '../../../../../shared/conversation-runtime'
import { subagentEnded } from '../../../../../shared/conversation/subagentStatus'
import { CONVERSATION_GOAL_STATUS_WORDS } from '../../../../../shared/conversation/goal'
import type { BranchPullRequest } from '../../../../../shared/git/pull-request'
import { pullRequestStateLabel } from '../../../../../shared/git/pull-request'
import type { StudioLocalServer } from '../../../../../../packages/studio-protocol/src/public'
import type { AgentCli } from '../../../../../shared/workspace'
import { copy } from '../../../../../shared/copy'
import { LocalServerGlyph, ScheduleGlyph } from '../../AppIcons'
import {
  ChatPill,
  ChatPillCard,
  ChatPillRow,
  GhostButton,
  KnowledgeGlyph,
  LinkButton,
  MinimiseButton,
  OutlineButton,
  PullRequestGlyph,
  RowButton,
  Tooltip,
  WorkflowGlyph,
  WorkingMark,
  chatPillInk,
  useCardOverPill,
  type ChatPillAttention,
  type ChatPillHue,
} from '../../ui'
import { LocalServersMenu, LocalServerStateWord } from '../../workspace/LocalServersMenu'
import {
  openPullRequestExternally,
  pullRequestMenuGroups,
  PullRequestWatchWords,
} from '../../workspace/PullRequestMark'
import { useWorkspaceStore } from '../../../store/workspaceStore'
import { SubagentStatusWords, type StudioSubagent } from './chatSubagents'
import type { TranscriptEntry, TranscriptToolEntry } from './conversationProjection'
import { directAgentLanes } from './conversationTimeline'
import { ScheduledMessageRowList, type ScheduledMessageView } from './scheduledMessages'
import { SubagentIcon } from './subagentIcon'
import { laneName, LaneStatus } from './subagentStatus'
import { openSubagentList, useOpenSubagent } from './subagentViewStack'
import { ToolKindGlyph } from './toolRows/ToolKindGlyph'

const words = copy.panels.agentChat.chatPills
const NO_WORKFLOWS: readonly ConversationWorkflow[] = []
const workflowWords = copy.panels.agentChat.workflows

/** The hue each pill's glyph wears: agents green, tasks blue, pull request copper, running teal, scheduled lime. */
const HUE: Readonly<Record<ChatStatusPillId, ChatPillHue>> = {
  agents: 'agents',
  workflow: 'workflow',
  tasks: 'tasks',
  pr: 'pr',
  running: 'running',
  scheduled: 'scheduled',
}

/**
 * A live sub-agent: a chat of its own Studio started, a lane inside the
 * agent's turn, or an agent of a workflow. Every one is listed whatever
 * started it (owner, 2026-12-03), tagged with its workflow or with the agent
 * that started it.
 */
type LiveAgent = {
  key: string
  live: boolean
  name: string
  cli: AgentCli | null
  source:
    | { kind: 'chat'; subagent: StudioSubagent }
    | { kind: 'lane'; lane: TranscriptToolEntry; startedBy?: string }
    | { kind: 'workflow'; workflow: ConversationWorkflow; agent: ConversationWorkflowAgent }
}

export type ChatPillScheduled = {
  messages: readonly ScheduledMessageView[]
  machineName: string
  onSendNow: (message: ScheduledMessageView) => void
  onEdit: (message: ScheduledMessageView) => void
  onDelete: (message: ScheduledMessageView) => void
}

export type ChatPillsInput = {
  workspaceId: string
  /** The transcript's shape: it moves when a step lands, never on a streamed token. */
  entries: readonly TranscriptEntry[]
  activeTurn: boolean
  goal: ConversationGoal | null
  /** What the agent's process still runs between turns; empty while a turn runs or with no live session. */
  backgroundTasks: readonly ConversationBackgroundTask[]
  /** Stops what it left running: the chat's Stop between turns. Absent where this view cannot. */
  onStopBackground?: () => void
  stoppingBackground?: boolean
  /** The chats Studio started for this one. */
  subagents: readonly StudioSubagent[]
  /** The harness the chat's own lanes run on. */
  laneCli: AgentCli | null
  pullRequests: readonly BranchPullRequest[]
  onStopWatchingPullRequest?: (url: string) => void
  localServers: readonly StudioLocalServer[]
  /** The paired machine its servers run on, for a chat there. */
  serversElsewhere?: { machineName: string }
  scheduled: ChatPillScheduled | null
  /** The workflows the chat's agent started, as the chat last heard of them; none when absent. */
  workflows?: readonly ConversationWorkflow[]
  /** Opens a workflow's board in place of the chat. Absent where this view cannot. */
  onOpenWorkflow?: (workflow: ConversationWorkflow) => void
}

/** What the row and the small pill beside the "+" both read. */
export type ChatPillFacts = {
  input: ChatPillsInput
  agents: LiveAgent[]
  tasks: ReturnType<typeof deriveTaskList>
  running: ReturnType<typeof runningPillOf<StudioLocalServer>>
  workflow: WorkflowPill | null
  pullRequests: BranchPullRequest[]
  shown: Record<ChatStatusPillId, boolean>
  /** How many pills have something to say. */
  saying: number
}

/** Reads the pills' facts once per change of what they read. */
export function useChatPillFacts(input: ChatPillsInput): ChatPillFacts {
  const {
    entries,
    activeTurn,
    goal,
    backgroundTasks,
    subagents,
    laneCli,
    pullRequests,
    localServers,
    scheduled,
    workflows = NO_WORKFLOWS,
  } = input
  const agents = useMemo(() => {
    // A workflow's agents, and the agents those started through the
    // runtime's own agent tool, which are lanes inside theirs.
    const lanes = collectAgentLanes(entries)
    // Every agent below a workflow's agent, however deep, tagged with the
    // one that started it, and listed while it runs even after the
    // workflow's own agent has ended.
    const startedBelow = (lane: TranscriptToolEntry, by: string): LiveAgent[] =>
      childAgentLanes(lane).flatMap((child): LiveAgent[] => [
        {
          key: `lane:${child.id}`,
          live: child.status === 'running',
          name: laneName(child),
          cli: laneCli,
          source: { kind: 'lane', lane: child, startedBy: by },
        },
        ...startedBelow(child, laneName(child)),
      ])
    const fromWorkflows = workflows.flatMap((workflow) =>
      workflow.agents.flatMap((agent): LiveAgent[] => {
        const lane = lanes.find((candidate) => candidate.id === agent.laneId)
        return [
          ...(agent.state === 'running'
            ? [
                {
                  key: `workflow:${agent.laneId}`,
                  live: true,
                  name: agent.label,
                  cli: laneCli,
                  source: { kind: 'workflow', workflow, agent } as const,
                },
              ]
            : []),
          ...(lane ? startedBelow(lane, agent.label) : []),
        ]
      }),
    )
    return liveAgentsForPill<LiveAgent>([
      ...subagents.map((subagent): LiveAgent => ({
        key: `chat:${subagent.id}`,
        live: !subagentEnded(subagent.status),
        name: subagent.name,
        cli: subagent.cli,
        source: { kind: 'chat', subagent },
      })),
      ...directAgentLanes(entries).map((lane): LiveAgent => ({
        key: `lane:${lane.id}`,
        live: lane.status === 'running',
        name: laneName(lane),
        cli: laneCli,
        source: { kind: 'lane', lane },
      })),
      ...fromWorkflows,
    ])
  }, [subagents, entries, laneCli, workflows])
  const tasks = useMemo(() => deriveTaskList(entries, activeTurn), [entries, activeTurn])
  // A workflow has a pill of its own, so the Running pill leaves it out.
  const running = useMemo(
    () => runningPillOf(localServers, withoutWorkflowTasks(backgroundTasks, workflows)),
    [localServers, backgroundTasks, workflows],
  )
  const workflow = useMemo(() => workflowPillOf(workflows), [workflows])
  const sortedPullRequests = useMemo(() => pullRequestsForPill(pullRequests), [pullRequests])
  const scheduledCount = scheduled?.messages.length ?? 0
  return useMemo(() => {
    const shown: Record<ChatStatusPillId, boolean> = {
      agents: agents.length > 0,
      workflow: workflow !== null,
      tasks: tasksPillShows(tasks, goal),
      pr: sortedPullRequests.length > 0,
      running: running !== null,
      scheduled: scheduledCount > 0,
    }
    return {
      input,
      agents,
      tasks,
      running,
      workflow,
      pullRequests: sortedPullRequests,
      shown,
      saying: chatPillsSaying(shown),
    }
  }, [input, agents, tasks, goal, running, workflow, sortedPullRequests, scheduledCount])
}

/** Up to three harness logos, sideways, the way stacks run (owner ruling 2026-11-30). */
function LogoStack({ agents, size = 'icon-sm' }: { agents: readonly LiveAgent[]; size?: string }): JSX.Element {
  const clis = agents.map((agent) => agent.cli).filter((cli): cli is AgentCli => cli !== null)
  const shown = [...new Set(clis)].slice(0, 3)
  if (shown.length === 0) return <ToolKindGlyph kind="subagent" className={size} />
  return (
    <span className="flex items-center">
      {shown.map((cli, index) => (
        <span key={cli} className={`flex rounded-full bg-[color:var(--bg-surface)] ${index > 0 ? '-ml-1.5' : ''}`}>
          <SubagentIcon cli={cli} className={`${size} shrink-0`} />
        </span>
      ))}
    </span>
  )
}

// A step's mark on the tool glyphs' 16-grid: a check for done, a ring with its
// centre filled for the step in hand, an empty ring for what is still to come.
function TaskStepGlyph({ status }: { status: TodoStepStatus }): JSX.Element {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="icon-xs mt-0.5 shrink-0">
      {status === 'completed' ? (
        <path
          d="M3.5 8.5 6.5 11.5 12.5 4.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.4" />
          {status === 'in_progress' ? <circle cx="8" cy="8" r="2" fill="currentColor" /> : null}
        </>
      )}
    </svg>
  )
}

/** How far along the list is, as a ring on the 16-grid. */
function TaskRing({ done }: { done: number }): JSX.Element {
  const circumference = 2 * Math.PI * 5.5
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="icon-sm">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
      <circle
        cx="8"
        cy="8"
        r="5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={`${(circumference * Math.min(1, Math.max(0, done))).toFixed(2)} ${circumference.toFixed(2)}`}
        transform="rotate(-90 8 8)"
      />
    </svg>
  )
}

const STEP_WORD: Readonly<Record<TodoStepStatus, string>> = {
  completed: words.stepDone,
  in_progress: words.stepInProgress,
  pending: words.stepPending,
}

function openPanel(workspaceId: string): void {
  openSubagentList(workspaceId)
}

function PanelLink({ workspaceId }: { workspaceId: string }): JSX.Element {
  return (
    <LinkButton ink="quiet" onClick={() => openPanel(workspaceId)} className="shrink-0 text-meta">
      {words.openInPanel}
    </LinkButton>
  )
}

function AgentsCard({ facts }: { facts: ChatPillFacts }): JSX.Element {
  const open = useOpenSubagent()
  const { agents } = facts
  return (
    <ul className="flex flex-col">
      {agents.map((agent) => (
        <li key={agent.key}>
          <RowButton
            density="row"
            onClick={() => {
              if (agent.source.kind === 'chat') open?.({ kind: 'chat', agentId: agent.source.subagent.id })
              else if (agent.source.kind === 'workflow')
                open?.({ kind: 'lane', laneId: agent.source.agent.laneId, label: agent.name })
              else open?.({ kind: 'lane', laneId: agent.source.lane.id, label: agent.name })
            }}
          >
            <span className="flex shrink-0">
              {agent.cli ? <SubagentIcon cli={agent.cli} /> : <ToolKindGlyph kind="subagent" />}
            </span>
            <span className="min-w-0 truncate text-[color:var(--text-strong)]">{agent.name}</span>
            <AgentTag agent={agent} />
            <span className="min-w-0 flex-1" />
            <span className="shrink-0 text-meta text-[color:var(--text-subtle)]">
              {agent.source.kind === 'chat' ? (
                <SubagentStatusWords subagent={agent.source.subagent} />
              ) : agent.source.kind === 'workflow' ? (
                (agent.source.agent.lastStep ?? workflowWords.state.running)
              ) : (
                <LaneStatus lane={agent.source.lane} />
              )}
            </span>
          </RowButton>
        </li>
      ))}
    </ul>
  )
}

/** What started an agent, beside its name: its workflow, or the agent that started it. */
function AgentTag({ agent }: { agent: LiveAgent }): JSX.Element | null {
  const tag =
    agent.source.kind === 'workflow'
      ? (agent.source.workflow.name ?? workflowWords.workflow)
      : agent.source.kind === 'lane' && agent.source.startedBy
        ? words.startedBy(agent.source.startedBy)
        : null
  if (!tag) return null
  return (
    <span className="flex min-w-0 shrink items-center gap-1 rounded-[var(--radius-sm)] border border-[color:var(--border-default)] px-1.5 text-micro text-[color:var(--text-subtle)]">
      {agent.source.kind === 'workflow' ? (
        <span className="flex shrink-0" style={{ color: chatPillInk('workflow') }}>
          <WorkflowGlyph className="icon-xs" />
        </span>
      ) : null}
      <span className="truncate">{tag}</span>
    </span>
  )
}

function TasksCard({ facts }: { facts: ChatPillFacts }): JSX.Element {
  const { tasks } = facts
  const { goal } = facts.input
  return (
    <div className="flex flex-col gap-1 px-1.5 py-1">
      {goal ? (
        <div className="flex min-w-0 items-baseline gap-2 pb-1 text-meta" data-goal-status={goal.status}>
          <span className="shrink-0 text-[color:var(--text-muted)]">{words.goal}</span>
          <span className="min-w-0 flex-1 break-words text-[color:var(--text-default)]">{goal.objective}</span>
          <span className="shrink-0 text-[color:var(--text-subtle)]">
            {CONVERSATION_GOAL_STATUS_WORDS[goal.status]}
          </span>
        </div>
      ) : null}
      {tasks ? (
        <ul
          aria-label={words.taskList(tasks.completed, tasks.total)}
          className="flex flex-col gap-1 text-meta leading-5"
        >
          {tasks.steps.map((step, index) => (
            <li
              key={index}
              className={`flex items-start gap-2 ${
                step.status === 'completed'
                  ? 'text-[color:var(--text-subtle)]'
                  : step.status === 'in_progress'
                    ? 'text-[color:var(--text-strong)]'
                    : 'text-[color:var(--text-muted)]'
              }`}
            >
              <span
                className="flex shrink-0"
                style={step.status === 'completed' ? undefined : { color: chatPillInk('tasks') }}
              >
                <TaskStepGlyph status={step.status} />
              </span>
              <span className="sr-only">{STEP_WORD[step.status]}: </span>
              <span className="min-w-0 break-words">{step.label}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

function PullRequestCard({ facts }: { facts: ChatPillFacts }): JSX.Element {
  const { onStopWatchingPullRequest } = facts.input
  const groups = pullRequestMenuGroups(facts.pullRequests, Date.now())
  const watched = facts.pullRequests.find((pr) => pr.watch && pr.state === 'open')
  return (
    <div className="flex flex-col">
      {groups.map((group) => (
        // Open, merged and closed are told apart by their glyphs: the groups
        // are kept apart by space, with no heading over each.
        <section key={group.id} aria-label={group.label} className="pt-1 first:pt-0">
          {group.rows.map((row) => (
            <RowButton
              key={row.url}
              density="row"
              aria-label={row.ariaLabel}
              onClick={() => openPullRequestExternally(row.url)}
            >
              <span className="flex shrink-0" style={{ color: chatPillInk('pr') }}>
                <PullRequestGlyph state={row.state} className="icon-sm" />
              </span>
              <span className="min-w-0 flex-1 truncate text-[color:var(--text-strong)]">{row.title || row.number}</span>
              {row.title ? (
                <span className="shrink-0 text-meta tabular-nums text-[color:var(--text-subtle)]">{row.number}</span>
              ) : null}
            </RowButton>
          ))}
        </section>
      ))}
      {watched ? (
        <div className="flex items-center gap-2 px-2 py-1.5 text-meta text-[color:var(--text-muted)]">
          <span className="min-w-0 flex-1 truncate">
            <PullRequestWatchWords pullRequests={[watched]} />
          </span>
          {onStopWatchingPullRequest ? (
            <GhostButton size="xs" onClick={() => onStopWatchingPullRequest(watched.url)}>
              {words.stopWatching}
            </GhostButton>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

/**
 * Stop for every shell and monitor the chat left running, in the Running
 * card's head: the rows below say what they are, so no heading names them.
 */
function StopBackground({ facts }: { facts: ChatPillFacts }): JSX.Element | null {
  const { onStopBackground, stoppingBackground } = facts.input
  if (!onStopBackground || !facts.running?.tasks.length) return null
  // Servers listed beside them keep running: the tooltip says what Stop ends.
  return (
    <Tooltip content={words.stopBackgroundWork}>
      <OutlineButton
        size="xs"
        aria-label={words.stopBackgroundWork}
        onClick={onStopBackground}
        disabled={stoppingBackground}
      >
        {stoppingBackground ? words.stopping : words.stop}
      </OutlineButton>
    </Tooltip>
  )
}

function RunningCard({ facts }: { facts: ChatPillFacts }): JSX.Element | null {
  const { running } = facts
  const { workspaceId, serversElsewhere } = facts.input
  if (!running) return null
  return (
    <div className="flex flex-col">
      {running.servers.length > 0 ? (
        // Servers and shells are told apart by their glyphs and ports, with no heading over each.
        <section aria-label={words.servers}>
          {running.servers.map((server) => (
            <LocalServersMenu
              key={server.id}
              workspaceId={workspaceId}
              servers={[server]}
              ariaLabel={words.serverMenu(server.title)}
              placement="top-start"
              fill
              {...(serversElsewhere ? { elsewhere: serversElsewhere } : {})}
              renderTrigger={({ ref, togglePopover, triggerProps }) => (
                <RowButton density="row" ref={ref} onClick={togglePopover} {...triggerProps}>
                  <span className="flex shrink-0" style={{ color: chatPillInk('running') }}>
                    <LocalServerGlyph className="icon-sm" />
                  </span>
                  <span className="min-w-0 flex-1 truncate font-mono text-meta text-[color:var(--text-strong)]">
                    {server.title}
                  </span>
                  <span className="shrink-0 font-mono text-meta text-[color:var(--text-subtle)]">:{server.port}</span>
                  <span className="shrink-0 text-meta">
                    <LocalServerStateWord state={server.state} />
                  </span>
                </RowButton>
              )}
            />
          ))}
        </section>
      ) : null}
      {running.tasks.length > 0 ? (
        <section aria-label={words.backgroundWork}>
          <ul className="flex flex-col">
            {running.tasks.map((task) => {
              const wakes = task.kind === 'task' || (task.kind === 'monitor' && !task.persistent)
              return (
                <li key={task.taskId} className="flex min-w-0 items-center gap-2 px-2 py-1 text-meta">
                  <span className="flex w-4 shrink-0 justify-center">
                    {wakes ? (
                      <WorkingMark label={words.wakesTheAgent} />
                    ) : (
                      <ToolKindGlyph kind="command" className="icon-sm text-[color:var(--text-subtle)]" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[color:var(--text-default)]">
                    {task.description ?? words.taskKind[task.kind]}
                  </span>
                  <span className="shrink-0 text-[color:var(--text-subtle)]">
                    {wakes ? words.wakesTheAgent : words.taskKind[task.kind]}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}
    </div>
  )
}

function ScheduledCard({ scheduled }: { scheduled: ChatPillScheduled }): JSX.Element {
  return (
    <div className="flex flex-col gap-1">
      <ScheduledMessageRowList
        messages={scheduled.messages}
        machineName={scheduled.machineName}
        onSendNow={scheduled.onSendNow}
        onEdit={scheduled.onEdit}
        onDelete={scheduled.onDelete}
      />
    </div>
  )
}

/** The pill's face, its accessible name and its tooltip, per pill. */
/**
 * Whether a pill's state needs the person, and why in words: a sub-agent
 * waiting on an answer, a workflow agent that failed, a scheduled message
 * that did not go. Every other state is calm (owner, 2026-12-05). The pull
 * request has no such state yet: the list it reads says only whether it is
 * open, merged or closed, not whether it conflicts or its checks failed.
 */
export function pillAttention(
  id: ChatStatusPillId,
  facts: ChatPillFacts,
): { tone: ChatPillAttention; why: string } | null {
  switch (id) {
    case 'agents': {
      const waiting = facts.agents.filter(
        (agent) => agent.source.kind === 'chat' && agent.source.subagent.status === 'needs_input',
      ).length
      return waiting > 0 ? { tone: 'warn', why: words.agentsWaiting(waiting) } : null
    }
    case 'workflow': {
      const failed = facts.workflow?.failed ?? 0
      return failed > 0 ? { tone: 'error', why: words.workflowAgentsFailed(failed) } : null
    }
    case 'scheduled': {
      const notSent = (facts.input.scheduled?.messages ?? []).filter((message) => message.failure !== undefined).length
      return notSent > 0 ? { tone: 'error', why: words.scheduledNotSent(notSent) } : null
    }
    default:
      return null
  }
}

/** The pill's face, with its state's tone and its words where that needs the person. */
function pillFace(
  id: ChatStatusPillId,
  facts: ChatPillFacts,
): {
  glyph: React.ReactNode
  label?: string
  body?: React.ReactNode
  count?: React.ReactNode
  name: string
  tip: string
  attention: ChatPillAttention | null
} {
  const face = calmPillFace(id, facts)
  const attention = pillAttention(id, facts)
  if (!attention) return { ...face, attention: null }
  return {
    ...face,
    name: words.needsYou(face.name, attention.why),
    tip: words.needsYou(face.tip, attention.why),
    attention: attention.tone,
  }
}

function calmPillFace(
  id: ChatStatusPillId,
  facts: ChatPillFacts,
): {
  glyph: React.ReactNode
  label?: string
  body?: React.ReactNode
  count?: React.ReactNode
  name: string
  tip: string
} {
  switch (id) {
    case 'agents': {
      const names = facts.agents.map((agent) => agent.name).join(', ')
      return {
        glyph: <LogoStack agents={facts.agents} />,
        body: <span className="tabular-nums">{facts.agents.length}</span>,
        label: words.agentsWord(facts.agents.length),
        name: words.agentsWorking(facts.agents.length),
        tip: `${words.agentsWorking(facts.agents.length)} · ${names}`,
      }
    }
    case 'workflow': {
      const pill = facts.workflow!
      const name = pill.workflow.name ?? workflowWords.workflow
      return {
        glyph: <WorkflowGlyph className="icon-sm" />,
        label: workflowWords.workflow,
        // With no agent list from the runtime there is nothing to count.
        ...(pill.workflow.agentsReported
          ? { count: pill.total > 0 ? `${pill.done}/${pill.total}` : workflowWords.running(pill.running) }
          : {}),
        name: workflowWords.pill(name, pill.done, pill.total, pill.running),
        tip: pill.workflow.description ? `${name} · ${pill.workflow.description}` : name,
      }
    }
    case 'tasks': {
      const { tasks } = facts
      const goal = facts.input.goal
      if (!tasks)
        return {
          glyph:
            goal?.status === 'active' ? (
              <WorkingMark label={words.workingTowardTheGoal} />
            ) : (
              <TaskRing done={goal?.status === 'complete' ? 1 : 0} />
            ),
          label: words.goal,
          name: goal ? words.goalPill(CONVERSATION_GOAL_STATUS_WORDS[goal.status], goal.objective) : words.goal,
          tip: goal ? goal.objective : words.goal,
        }
      return {
        glyph: <TaskRing done={tasks.total ? tasks.completed / tasks.total : 0} />,
        label: words.tasks,
        count: `${tasks.completed}/${tasks.total}`,
        name: words.tasksPill(tasks.completed, tasks.total),
        tip: tasks.completed === tasks.total ? words.allDone : words.now(tasks.current),
      }
    }
    case 'pr': {
      const [first] = facts.pullRequests
      const more = facts.pullRequests.length - 1
      return {
        glyph: <PullRequestGlyph state={first.state} className="icon-sm" />,
        body: <span className="tabular-nums">#{first.number}</span>,
        label: pullRequestStateLabel(first),
        ...(more > 0 ? { count: `+${more}` } : {}),
        name: words.pullRequestPill(first.number, pullRequestStateLabel(first), more),
        tip: first.title ? `#${first.number} ${first.title}` : `#${first.number}`,
      }
    }
    case 'running': {
      const running = facts.running!
      return {
        glyph: <LocalServerGlyph className="icon-sm" />,
        ...(running.port !== null
          ? { body: <span className="font-mono tabular-nums">:{running.port}</span> }
          : { label: words.running }),
        ...(running.more > 0 ? { count: running.port !== null ? `+${running.more}` : running.more } : {}),
        name: words.runningPill(running.servers.length, running.tasks.length),
        tip: words.runningPill(running.servers.length, running.tasks.length),
      }
    }
    case 'scheduled': {
      const messages = facts.input.scheduled?.messages ?? []
      const next = [...messages].sort((a, b) => a.sendAt - b.sendAt)[0]
      return {
        glyph: <ScheduleGlyph className="icon-sm" />,
        label: words.scheduled,
        count: messages.length,
        name: words.scheduledPill(messages.length),
        tip: next ? words.nextScheduled(new Date(next.sendAt).toLocaleString(), next.text) : words.scheduled,
      }
    }
  }
}

function cardHead(id: ChatStatusPillId, facts: ChatPillFacts): { title: React.ReactNode; panel: boolean } {
  switch (id) {
    case 'agents':
      return { title: words.agentsWorking(facts.agents.length), panel: true }
    case 'workflow':
      // Its pill opens the board, never a card.
      return { title: workflowWords.workflow, panel: false }
    case 'tasks':
      return {
        title: facts.tasks ? (
          <>
            {words.tasks}{' '}
            <span style={{ color: chatPillInk('tasks') }}>
              {words.ofDone(facts.tasks.completed, facts.tasks.total)}
            </span>
          </>
        ) : (
          words.goal
        ),
        panel: false,
      }
    case 'pr':
      return { title: words.pullRequests, panel: true }
    case 'running':
      return { title: words.running, panel: true }
    case 'scheduled':
      return { title: words.scheduledMessages, panel: false }
  }
}

/** The pills a card can open: the status pills, and Knowledge at the far end. */
type OpenPillId = ChatStatusPillId | 'knowledge'

/**
 * The Knowledge pill's card: where the knowledge base is, and that is all
 * (owner, 2026-12-03). The whole of it, wrapped rather than cut, since a
 * folder's tail and a repository's owner both matter; changing it is "+" ▸
 * Knowledge base.
 */
function KnowledgeCard({ location }: { location: string }): JSX.Element {
  return (
    <div
      data-knowledge-location=""
      className="select-text break-all px-1.5 py-1 font-mono text-meta text-[color:var(--text-strong)]"
    >
      {location}
    </div>
  )
}

/**
 * The row of pills, and the card the open one shows above it. The row ends in
 * the round minimise button that hides it. Draws nothing while no pill has
 * anything to say.
 */
export const ChatPillsRow = memo(function ChatPillsRow({
  facts,
  onHide,
  knowledge = null,
  otherCardOpen = false,
  onCardOpen,
}: {
  facts: ChatPillFacts
  onHide: () => void
  /**
   * Where the chat's knowledge base is, as a person reads it (a folder, a
   * repository, an MCP server's name): the Knowledge pill shows while there
   * is one. Null or absent, no pill.
   */
  knowledge?: string | null
  /**
   * Another card stands where a pill's would (the "+" menu's Actions card,
   * the Skills or MCP card): one card at a time, so a pill's closes when it
   * opens.
   */
  otherCardOpen?: boolean
  /** A pill's card is opening: the other card closes. */
  onCardOpen?: (focusBack: boolean) => void
}): JSX.Element | null {
  const [openId, setOpenId] = useState<OpenPillId | null>(null)
  useEffect(() => {
    if (otherCardOpen) setOpenId(null)
  }, [otherCardOpen])
  const cardId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const pillRefs = useRef(new Map<OpenPillId, HTMLButtonElement>())
  const shownIds = CHAT_STATUS_PILLS.filter((id) => facts.shown[id])
  // A pill whose facts went away takes its card with it.
  const open =
    openId === 'knowledge' ? (knowledge ? openId : null) : openId !== null && facts.shown[openId] ? openId : null
  const pillRef = (id: OpenPillId) => (node: HTMLButtonElement | null) => {
    if (node) pillRefs.current.set(id, node)
    else pillRefs.current.delete(id)
  }
  const toggle = (id: OpenPillId) => {
    if (open !== id) onCardOpen?.(false)
    setOpenId((current) => (current === id ? null : id))
  }

  const close = useCallback((focusPill: boolean) => {
    setOpenId((current) => {
      if (focusPill && current) pillRefs.current.get(current)?.focus()
      return null
    })
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (rootRef.current?.contains(target)) return
      // A menu a card row opened (a server's) is portalled outside the card.
      if (target instanceof Element && target.closest('[role="menu"],[role="dialog"]')) return
      setOpenId(null)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  // A card holds a few short rows, so it is as wide as they need and stands
  // over its own pill (owner, 2026-12-04).
  useCardOverPill(rootRef, cardRef, open, () => (open ? pillRefs.current.get(open) : null))

  if (shownIds.length === 0 && !knowledge) return null
  const statusOpen = open !== null && open !== 'knowledge' ? open : null
  const head = statusOpen ? cardHead(statusOpen, facts) : null
  return (
    <div
      ref={rootRef}
      className="relative mb-2"
      data-chat-pills=""
      // Esc closes the card from the card or a pill, and nowhere else: the
      // composer's own Esc stops the turn.
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        event.stopPropagation()
        close(true)
      }}
    >
      {open === 'knowledge' && knowledge ? (
        <ChatPillCard
          ref={cardRef}
          id={cardId}
          fit
          ariaLabel={words.knowledgeBase}
          title={
            <span className="flex items-center gap-1.5">
              <span className="flex shrink-0" style={{ color: chatPillInk('knowledge') }}>
                <KnowledgeGlyph className="icon-sm" />
              </span>
              {words.knowledgeBase}
            </span>
          }
          closeLabel={words.close}
          onClose={() => close(true)}
          className="absolute bottom-full left-0 z-[var(--z-float)] mb-2"
        >
          <KnowledgeCard location={knowledge} />
        </ChatPillCard>
      ) : null}
      {statusOpen && head ? (
        <ChatPillCard
          ref={cardRef}
          id={cardId}
          fit
          ariaLabel={pillFace(statusOpen, facts).name}
          title={head.title}
          extra={
            head.panel ? (
              <>
                {open === 'running' ? <StopBackground facts={facts} /> : null}
                <PanelLink workspaceId={facts.input.workspaceId} />
              </>
            ) : undefined
          }
          closeLabel={words.close}
          onClose={() => close(true)}
          className="absolute bottom-full left-0 z-[var(--z-float)] mb-2"
        >
          {open === 'agents' ? <AgentsCard facts={facts} /> : null}
          {open === 'tasks' ? <TasksCard facts={facts} /> : null}
          {open === 'pr' ? <PullRequestCard facts={facts} /> : null}
          {open === 'running' ? <RunningCard facts={facts} /> : null}
          {open === 'scheduled' && facts.input.scheduled ? <ScheduledCard scheduled={facts.input.scheduled} /> : null}
        </ChatPillCard>
      ) : null}
      <ChatPillRow ariaLabel={words.rowLabel}>
        {shownIds.map((id) => {
          const face = pillFace(id, facts)
          return (
            <Tooltip key={id} content={face.tip} suppressed={open !== null}>
              <ChatPill
                ref={pillRef(id)}
                hue={HUE[id]}
                open={open === id}
                attention={face.attention}
                aria-label={face.name}
                aria-controls={open === id ? cardId : undefined}
                glyph={face.glyph}
                label={face.label}
                count={face.count}
                onClick={() => {
                  // The Workflow pill goes to the board, a page of its own.
                  if (id === 'workflow' && facts.workflow) {
                    setOpenId(null)
                    facts.input.onOpenWorkflow?.(facts.workflow.workflow)
                  } else toggle(id)
                }}
              >
                {face.body}
              </ChatPill>
            </Tooltip>
          )
        })}
        {knowledge ? (
          <>
            <span className="min-w-0 flex-1" />
            <Tooltip content={knowledge} suppressed={open !== null || otherCardOpen}>
              <ChatPill
                ref={pillRef('knowledge')}
                hue="knowledge"
                open={open === 'knowledge'}
                aria-label={words.knowledgePill(knowledge)}
                aria-controls={open === 'knowledge' ? cardId : undefined}
                glyph={<KnowledgeGlyph className="icon-sm" />}
                label={words.knowledge}
                onClick={() => toggle('knowledge')}
              />
            </Tooltip>
          </>
        ) : null}
        <MinimiseButton label={words.hide} onClick={onHide} />
      </ChatPillRow>
    </div>
  )
})

/**
 * While the row is hidden, the small pill beside the "+" that brings it back:
 * the live agents' logos and how many pills have something to say. While a
 * hidden pill's state needs the person, it wears that tone and says why, so
 * hiding the row never hides something waiting on them.
 */
export function ChatPillsShowButton({ facts, onShow }: { facts: ChatPillFacts; onShow: () => void }): JSX.Element {
  const needs = CHAT_STATUS_PILLS.filter((id) => facts.shown[id])
    .map((id) => pillAttention(id, facts))
    .filter((attention) => attention !== null)
  const tone: ChatPillAttention | null = needs.some((attention) => attention.tone === 'error')
    ? 'error'
    : needs.length > 0
      ? 'warn'
      : null
  const label = needs.length > 0 ? words.needsYou(words.showPills, needs.map((attention) => attention.why).join(', ')) : words.showPills
  return (
    <Tooltip content={label}>
      <ChatPill
        hue="agents"
        attention={tone}
        aria-label={label}
        data-chat-pills-show=""
        onClick={onShow}
        glyph={facts.agents.length > 0 ? <LogoStack agents={facts.agents} size="icon-xs" /> : undefined}
        count={facts.saying > 0 ? facts.saying : undefined}
        className="!h-[var(--sem-size-control-xs)]"
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="icon-xs text-[color:var(--text-muted)]">
          <path
            d="M4 10l4-4 4 4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </ChatPill>
    </Tooltip>
  )
}

/** Whether the pills are shown, remembered app-wide, and the switch for it. */
export function useChatPillsShown(): [boolean, (shown: boolean) => void] {
  const shown = useWorkspaceStore((state) => state.appSettings.appearance.chatPills)
  const set = useWorkspaceStore((state) => state.setAppearanceChatPills)
  return [shown, set]
}
