// A workflow the chat's agent started, as `workflow_updated` reports it: its
// phases and its agents, read back defensively, folded so nothing moves
// backwards, and laid out as the board and the pills draw it. Pure and
// wordless, so the desktop, a paired machine and the phone agree on what the
// board holds and each says it in its own words.
//
// Only what the runtime reported is shown (owner, 2026-12-03): no task list
// read from the script's arguments, no dependencies, and nothing an agent
// writes about itself. An agent the script has not asked for yet does not
// exist anywhere to show; phases not reached yet stand in Waiting.

import type {
  ConversationWorkflow,
  ConversationWorkflowAgent,
  ConversationWorkflowAgentState,
  ConversationWorkflowPhase,
  ConversationWorkflowStatus,
} from './protocol.js'
import { asRecord } from './records.js'

const AGENT_STATES = new Set<ConversationWorkflowAgentState>([
  'queued',
  'running',
  'done',
  'failed',
  'cancelled',
  'skipped',
])
const STATUSES = new Set<ConversationWorkflowStatus>(['running', 'completed', 'failed', 'stopped'])

/** How far along a state is: a merge never moves an agent to a lower rank on the same attempt. */
const RANK: Readonly<Record<ConversationWorkflowAgentState, number>> = {
  queued: 0,
  running: 1,
  done: 2,
  failed: 2,
  cancelled: 2,
  skipped: 2,
}

/** Whether an agent has ended, one way or another. */
export function workflowAgentEnded(state: ConversationWorkflowAgentState): boolean {
  return RANK[state] === 2
}

/** The lane a workflow agent's steps are in: stable for the agent, from its workflow's task and its index. */
export function workflowLaneId(taskId: string, index: number): string {
  return `workflow:${taskId}:${index}`
}

const MAX_TEXT = 2000

function text(value: unknown, max = MAX_TEXT): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed ? trimmed.slice(0, max) : undefined
}

function count(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined
}

function optional<K extends string, V>(key: K, value: V | undefined): { [P in K]?: V } {
  return (value === undefined ? {} : { [key]: value }) as { [P in K]?: V }
}

function readAgent(value: unknown, taskId: string): ConversationWorkflowAgent | null {
  const record = asRecord(value)
  const index = record?.index
  if (!record || typeof index !== 'number' || !Number.isSafeInteger(index) || index < 0) return null
  const state = record.state as ConversationWorkflowAgentState
  if (!AGENT_STATES.has(state)) return null
  const phaseIndex = record.phaseIndex
  return {
    index,
    laneId: text(record.laneId, 300) ?? workflowLaneId(taskId, index),
    label: text(record.label, 300) ?? `#${index}`,
    state,
    ...(typeof phaseIndex === 'number' && Number.isSafeInteger(phaseIndex) ? { phaseIndex } : {}),
    ...optional('model', text(record.model, 200)),
    ...optional('attempt', count(record.attempt)),
    ...optional('tokens', count(record.tokens)),
    ...optional('toolCalls', count(record.toolCalls)),
    ...optional('durationMs', count(record.durationMs)),
    ...optional('queuedAt', count(record.queuedAt)),
    ...optional('startedAt', count(record.startedAt)),
    ...optional('endedAt', count(record.endedAt)),
    ...optional('lastStep', text(record.lastStep, 500)),
    ...optional('resultPreview', text(record.resultPreview)),
    ...optional('error', text(record.error)),
  }
}

function readPhase(value: unknown): ConversationWorkflowPhase | null {
  const record = asRecord(value)
  const index = record?.index
  const title = text(record?.title, 200)
  if (!record || typeof index !== 'number' || !Number.isSafeInteger(index) || !title) return null
  return { index, title }
}

/**
 * The workflow a `workflow_updated` payload carries, or null when it is not
 * one. A malformed agent or phase is left out rather than guessed at.
 */
export function readWorkflow(payload: unknown): ConversationWorkflow | null {
  const record = asRecord(payload)
  const taskId = text(record?.taskId, 300)
  if (!record || !taskId) return null
  const status = STATUSES.has(record.status as ConversationWorkflowStatus)
    ? (record.status as ConversationWorkflowStatus)
    : 'running'
  const usage = asRecord(record.usage)
  const phases = (Array.isArray(record.phases) ? record.phases : [])
    .map(readPhase)
    .filter((phase): phase is ConversationWorkflowPhase => phase !== null)
  const agents = (Array.isArray(record.agents) ? record.agents : [])
    .map((agent) => readAgent(agent, taskId))
    .filter((agent): agent is ConversationWorkflowAgent => agent !== null)
  return {
    taskId,
    ...optional('toolUseId', text(record.toolUseId, 300)),
    ...optional('name', text(record.name, 300)),
    ...optional('description', text(record.description)),
    status,
    ...optional('startedAt', count(record.startedAt)),
    ...optional('endedAt', count(record.endedAt)),
    ...(usage
      ? {
          usage: {
            totalTokens: count(usage.totalTokens) ?? 0,
            toolUses: count(usage.toolUses) ?? 0,
            durationMs: count(usage.durationMs) ?? 0,
          },
        }
      : {}),
    phases: sortPhases(phases),
    agents: agents.sort((a, b) => a.index - b.index),
    agentsReported: record.agentsReported === true || agents.length > 0,
    ...(typeof record.transcriptsReadable === 'boolean' ? { transcriptsReadable: record.transcriptsReadable } : {}),
  }
}

function sortPhases(phases: readonly ConversationWorkflowPhase[]): ConversationWorkflowPhase[] {
  const byIndex = new Map<number, ConversationWorkflowPhase>()
  for (const phase of phases) byIndex.set(phase.index, phase)
  return [...byIndex.values()].sort((a, b) => a.index - b.index)
}

/**
 * One agent's newer report folded into what was known. A state never moves
 * back on the same attempt (a late progress report after the agent finished
 * changes nothing about its end), while a newer attempt may start over. A
 * report that leaves a member out keeps the one known, so a retry keeps its
 * phase.
 */
export function mergeWorkflowAgent(
  known: ConversationWorkflowAgent | undefined,
  next: ConversationWorkflowAgent,
): ConversationWorkflowAgent {
  if (!known) return next
  const newerAttempt = (next.attempt ?? 0) > (known.attempt ?? 0)
  const regress = !newerAttempt && RANK[next.state] < RANK[known.state]
  // A finished agent keeps how it finished: a second end on the same attempt
  // is the same end reported again.
  const keepEnd = !newerAttempt && workflowAgentEnded(known.state)
  const merged: ConversationWorkflowAgent = { ...known, ...next }
  if (regress || keepEnd) merged.state = known.state
  if (keepEnd) {
    if (known.resultPreview !== undefined) merged.resultPreview = known.resultPreview
    if (known.error !== undefined) merged.error = known.error
    if (known.endedAt !== undefined) merged.endedAt = known.endedAt
  }
  // A retry that started over has not ended.
  if (!workflowAgentEnded(merged.state)) delete merged.endedAt
  return merged
}

/** The phase list: the declared phases with any an agent reported, by index. */
function mergePhases(
  known: readonly ConversationWorkflowPhase[],
  next: readonly ConversationWorkflowPhase[],
): ConversationWorkflowPhase[] {
  return sortPhases([...known, ...next])
}

/**
 * A newer report of a workflow folded into what was known: its agents merged
 * one by one, its phases joined, and an end that never turns back into
 * running. Members the newer report leaves out keep their known values.
 */
export function mergeWorkflow(
  known: ConversationWorkflow | undefined,
  next: ConversationWorkflow,
): ConversationWorkflow {
  if (!known) return settleWorkflow(next)
  const agents = new Map<number, ConversationWorkflowAgent>()
  for (const agent of known.agents) agents.set(agent.index, agent)
  for (const agent of next.agents) agents.set(agent.index, mergeWorkflowAgent(agents.get(agent.index), agent))
  const status = known.status !== 'running' && next.status === 'running' ? known.status : next.status
  const merged: ConversationWorkflow = {
    ...known,
    ...next,
    status,
    phases: mergePhases(known.phases, next.phases),
    agents: [...agents.values()].sort((a, b) => a.index - b.index),
    agentsReported: known.agentsReported || next.agentsReported,
  }
  if (known.endedAt !== undefined && next.endedAt === undefined) merged.endedAt = known.endedAt
  // The newer report says whether the transcripts can be read: a folder that
  // was missing at first may appear.
  if (next.transcriptsReadable === undefined && known.transcriptsReadable !== undefined)
    merged.transcriptsReadable = known.transcriptsReadable
  return settleWorkflow(merged)
}

/** How close before a workflow's stop an agent's failure is taken for the stop's doing. */
export const WORKFLOW_STOP_WINDOW_MS = 10_000

/**
 * A workflow that has ended has no agent still waiting or working: those the
 * end cut short are cancelled. So is one that failed as it was stopped, since
 * the person stopped it rather than it going wrong; one that failed by itself
 * earlier keeps its failure.
 */
export function settleWorkflow(workflow: ConversationWorkflow): ConversationWorkflow {
  if (workflow.status === 'running') return workflow
  const stoppedAt = workflow.status === 'stopped' ? workflow.endedAt : undefined
  let changed = false
  const agents = workflow.agents.map((agent) => {
    const failedByStop =
      agent.state === 'failed' &&
      stoppedAt !== undefined &&
      agent.endedAt !== undefined &&
      stoppedAt - agent.endedAt <= WORKFLOW_STOP_WINDOW_MS
    const cut = agent.state === 'queued' || agent.state === 'running' || failedByStop
    if (!cut) return agent
    changed = true
    return { ...agent, state: 'cancelled' as const }
  })
  return changed ? { ...workflow, agents } : workflow
}

/**
 * The workflows a chat started, oldest first, with `next` folded in. A list
 * that already says the same is handed back as it was, so a reader that keys
 * on identity does not draw again.
 */
export function foldWorkflow(
  workflows: readonly ConversationWorkflow[],
  next: ConversationWorkflow,
): ConversationWorkflow[] {
  const at = workflows.findIndex((workflow) => workflow.taskId === next.taskId)
  if (at < 0) return [...workflows, settleWorkflow(next)]
  const merged = mergeWorkflow(workflows[at], next)
  const list = [...workflows]
  list[at] = merged
  return list
}

/**
 * The chat's process ended, and its workflows with it: any still running is
 * stopped, its unfinished agents cancelled. Handed back as it was when none
 * was running.
 */
export function endRunningWorkflows(workflows: readonly ConversationWorkflow[], at?: number): ConversationWorkflow[] {
  if (!workflows.some((workflow) => workflow.status === 'running')) return workflows as ConversationWorkflow[]
  return workflows.map((workflow) =>
    workflow.status === 'running'
      ? settleWorkflow({ ...workflow, status: 'stopped', ...(at !== undefined ? { endedAt: at } : {}) })
      : workflow,
  )
}

/** The columns of the board: Waiting, Running and Done. */
export type WorkflowBoard = {
  /** Agents waiting for a slot, in the order the script asked for them. */
  queued: ConversationWorkflowAgent[]
  /** Phases the workflow has not reached yet: no agent of theirs has been asked for. */
  phasesAhead: ConversationWorkflowPhase[]
  running: ConversationWorkflowAgent[]
  /** Finished agents: done, failed, cancelled and skipped. */
  ended: ConversationWorkflowAgent[]
  /** The phase the workflow is in: the latest one an agent started in, or null before any. */
  currentPhase: number | null
  counts: { done: number; running: number; queued: number; total: number }
}

/** The board a workflow is drawn as. */
export function workflowBoard(workflow: ConversationWorkflow): WorkflowBoard {
  const queued: ConversationWorkflowAgent[] = []
  const running: ConversationWorkflowAgent[] = []
  const ended: ConversationWorkflowAgent[] = []
  for (const agent of workflow.agents) {
    if (agent.state === 'queued') queued.push(agent)
    else if (agent.state === 'running') running.push(agent)
    else ended.push(agent)
  }
  const reached = workflow.agents.filter((agent) => agent.state !== 'queued' && agent.phaseIndex !== undefined)
  const asked = new Set(workflow.agents.map((agent) => agent.phaseIndex).filter((index) => index !== undefined))
  const currentPhase = reached.length ? Math.max(...reached.map((agent) => agent.phaseIndex!)) : null
  const highestAsked = asked.size ? Math.max(...(asked as Set<number>)) : null
  const phasesAhead =
    workflow.status === 'running'
      ? workflow.phases.filter(
          (phase) => !asked.has(phase.index) && (highestAsked === null || phase.index > highestAsked),
        )
      : []
  return {
    queued,
    phasesAhead,
    running,
    ended,
    currentPhase,
    counts: {
      done: ended.filter((agent) => agent.state === 'done').length,
      running: running.length,
      queued: queued.length,
      total: workflow.agents.length,
    },
  }
}

/** Each phase as the board's header marks it: done, the one in hand, or still to come. */
export function workflowPhaseMarks(
  workflow: ConversationWorkflow,
): { phase: ConversationWorkflowPhase; mark: 'done' | 'current' | 'ahead' }[] {
  const { currentPhase } = workflowBoard(workflow)
  return workflow.phases.map((phase) => ({
    phase,
    mark:
      currentPhase === null
        ? 'ahead'
        : phase.index < currentPhase || (phase.index === currentPhase && workflow.status !== 'running')
          ? 'done'
          : phase.index === currentPhase
            ? 'current'
            : 'ahead',
  }))
}

/** The Workflow pill: the running workflow it names, and how far along it is. */
export type WorkflowPill = {
  workflow: ConversationWorkflow
  /** Agents finished and agents known, where the runtime gave a list. */
  done: number
  total: number
  running: number
  /** Its agents that failed: while there is any, the pill wears the error colour (owner, 2026-12-05). */
  failed: number
}

/**
 * The Workflow pill, shown while a workflow runs: the newest running one.
 * Null while none runs.
 */
export function workflowPillOf(workflows: readonly ConversationWorkflow[]): WorkflowPill | null {
  const workflow = [...workflows].reverse().find((candidate) => candidate.status === 'running')
  if (!workflow) return null
  const { counts } = workflowBoard(workflow)
  const failed = workflow.agents.filter((agent) => agent.state === 'failed').length
  return { workflow, done: counts.done, total: counts.total, running: counts.running, failed }
}

/** A workflow agent still at work, for the Agents pill: tagged with the workflow it belongs to. */
export type LiveWorkflowAgent = { workflow: ConversationWorkflow; agent: ConversationWorkflowAgent }

/** Every running agent of every workflow, oldest workflow first. */
export function liveWorkflowAgents(workflows: readonly ConversationWorkflow[]): LiveWorkflowAgent[] {
  return workflows.flatMap((workflow) =>
    workflow.agents.filter((agent) => agent.state === 'running').map((agent) => ({ workflow, agent })),
  )
}

/** The workflow a lane belongs to, and its agent there, where it is one of a workflow's. */
export function workflowOfLane(workflows: readonly ConversationWorkflow[], laneId: string): LiveWorkflowAgent | null {
  for (const workflow of workflows) {
    const agent = workflow.agents.find((candidate) => candidate.laneId === laneId)
    if (agent) return { workflow, agent }
  }
  return null
}

/** The background tasks that are not a workflow with its own pill: what the Running pill lists. */
export function withoutWorkflowTasks<Task extends { taskId: string }>(
  tasks: readonly Task[],
  workflows: readonly ConversationWorkflow[],
): Task[] {
  if (workflows.length === 0) return tasks as Task[]
  const ids = new Set(workflows.map((workflow) => workflow.taskId))
  const left = tasks.filter((task) => !ids.has(task.taskId))
  return left.length === tasks.length ? (tasks as Task[]) : left
}

/**
 * The one line a card shows under its title: the agent's latest step while
 * it works, the start of what it said once done (its lane's answer when the
 * chat has it, else the runtime's preview), and why it failed. A queued card
 * is its title alone.
 */
export function workflowAgentLine(agent: ConversationWorkflowAgent, answer?: string | null): string | null {
  switch (agent.state) {
    case 'queued':
      return null
    case 'running':
      return agent.lastStep ?? null
    case 'done':
      return (answer && answer.trim()) || agent.resultPreview || null
    default:
      return agent.error ?? ((answer && answer.trim()) || agent.resultPreview || null)
  }
}

/** How long an agent has run, or ran: by its own count once it ended, else since it started. */
export function workflowAgentElapsedMs(agent: ConversationWorkflowAgent, now: number): number | null {
  if (agent.durationMs !== undefined && agent.state !== 'running') return agent.durationMs
  if (agent.startedAt !== undefined) return Math.max(0, now - agent.startedAt)
  return agent.durationMs ?? null
}

/**
 * The segments of the progress bar under the board's header and in the pill:
 * one per known agent, done ones first, then the running ones (which pulse),
 * then the rest.
 */
export function workflowSegments(workflow: ConversationWorkflow): ('done' | 'running' | 'waiting')[] {
  const { counts } = workflowBoard(workflow)
  const ended = workflow.agents.filter((agent) => workflowAgentEnded(agent.state)).length
  return [
    ...Array.from({ length: ended }, () => 'done' as const),
    ...Array.from({ length: counts.running }, () => 'running' as const),
    ...Array.from({ length: counts.queued }, () => 'waiting' as const),
  ]
}
