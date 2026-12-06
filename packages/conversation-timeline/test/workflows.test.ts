import { test } from 'vitest'
import assert from 'node:assert/strict'
import type { ConversationEvent, ConversationWorkflow, ConversationWorkflowAgent } from '../src/protocol.js'
import { projectConversation } from '../src/conversationProjection.js'
import {
  endRunningWorkflows,
  foldWorkflow,
  liveWorkflowAgents,
  mergeWorkflow,
  mergeWorkflowAgent,
  readWorkflow,
  withoutWorkflowTasks,
  workflowAgentLine,
  workflowBoard,
  workflowLaneId,
  workflowOfLane,
  workflowPhaseMarks,
  workflowPillOf,
  workflowSegments,
} from '../src/workflows.js'

function agent(
  index: number,
  state: ConversationWorkflowAgent['state'],
  extra: Partial<ConversationWorkflowAgent> = {},
) {
  return { index, laneId: workflowLaneId('task_1', index), label: `item-${index}`, state, ...extra }
}

function workflow(extra: Partial<ConversationWorkflow> = {}): ConversationWorkflow {
  return {
    taskId: 'task_1',
    toolUseId: 'toolu_flow',
    name: 'app-shell-build',
    status: 'running',
    phases: [
      { index: 1, title: 'Build' },
      { index: 2, title: 'Final' },
    ],
    agents: [],
    agentsReported: true,
    ...extra,
  }
}

test('a payload reads back, leaving out what is malformed rather than guessing', () => {
  const read = readWorkflow({
    taskId: 'task_1',
    name: ' app-shell-build ',
    status: 'running',
    phases: [{ index: 2, title: 'Final' }, { index: 1, title: 'Build' }, { title: 'no index' }],
    agents: [
      { index: 1, label: 'b', state: 'running', phaseIndex: 1, lastStep: 'Bash: gh pr checks 793' },
      { index: 0, label: 'a', state: 'queued' },
      { index: 2, label: 'c', state: 'thinking' },
      'nonsense',
    ],
    usage: { totalTokens: 1200, toolUses: 4, durationMs: 9000 },
  })
  assert.ok(read)
  assert.equal(read.name, 'app-shell-build')
  assert.deepEqual(
    read.phases.map((phase) => phase.title),
    ['Build', 'Final'],
  )
  assert.deepEqual(
    read.agents.map((entry) => [entry.index, entry.state]),
    [
      [0, 'queued'],
      [1, 'running'],
    ],
  )
  assert.equal(read.agents[0].laneId, workflowLaneId('task_1', 0))
  assert.equal(read.agentsReported, true)
  assert.equal(readWorkflow({ status: 'running' }), null)
  assert.equal(readWorkflow('nope'), null)
})

test('a workflow with no agent list says so', () => {
  const read = readWorkflow({ taskId: 'task_2', status: 'running', agentsReported: false })
  assert.ok(read)
  assert.equal(read.agentsReported, false)
  assert.deepEqual(read.agents, [])
})

test('an agent never moves back on the same attempt, and a newer attempt may start over', () => {
  const done = agent(0, 'done', { resultPreview: 'Merged #811.' })
  assert.equal(mergeWorkflowAgent(done, agent(0, 'running')).state, 'done')
  assert.equal(mergeWorkflowAgent(done, agent(0, 'running')).resultPreview, 'Merged #811.')
  assert.equal(mergeWorkflowAgent(agent(0, 'running'), agent(0, 'queued')).state, 'running')
  assert.equal(mergeWorkflowAgent(agent(0, 'queued'), agent(0, 'running')).state, 'running')
  const failed = agent(0, 'failed', { attempt: 1, error: 'stalled' })
  assert.equal(mergeWorkflowAgent(failed, agent(0, 'running', { attempt: 2 })).state, 'running')
})

test('a retry keeps its phase when the newer report leaves it out', () => {
  const first = agent(3, 'running', { phaseIndex: 2, attempt: 1 })
  const retry = mergeWorkflowAgent(first, agent(3, 'running', { attempt: 2 }))
  assert.equal(retry.phaseIndex, 2)
  assert.equal(retry.attempt, 2)
})

test('a workflow merges agent by agent, joins phases and never comes back from its end', () => {
  const first = workflow({ agents: [agent(0, 'running', { phaseIndex: 1 }), agent(1, 'queued', { phaseIndex: 1 })] })
  const second = workflow({ phases: [{ index: 3, title: 'Extra' }], agents: [agent(0, 'done')] })
  const merged = mergeWorkflow(first, second)
  assert.deepEqual(
    merged.agents.map((entry) => entry.state),
    ['done', 'queued'],
  )
  assert.deepEqual(
    merged.phases.map((phase) => phase.index),
    [1, 2, 3],
  )
  const ended = mergeWorkflow(merged, workflow({ status: 'completed', endedAt: 50 }))
  assert.equal(mergeWorkflow(ended, workflow({ status: 'running' })).status, 'completed')
})

test('Stop shows its agents as cancelled, the ones it failed included, and an earlier failure stays one', () => {
  const running = workflow({
    agents: [
      agent(0, 'done'),
      agent(1, 'running'),
      agent(2, 'queued'),
      agent(3, 'failed', { error: 'aborted', endedAt: 100_000 }),
      agent(4, 'failed', { error: 'stalled', endedAt: 10_000 }),
    ],
  })
  const stopped = mergeWorkflow(running, workflow({ status: 'stopped', endedAt: 101_000 }))
  assert.deepEqual(
    stopped.agents.map((entry) => entry.state),
    ['done', 'cancelled', 'cancelled', 'cancelled', 'failed'],
  )
  // A workflow that failed by itself keeps the agent that failed.
  const failed = mergeWorkflow(running, workflow({ status: 'failed' }))
  assert.deepEqual(
    failed.agents.map((entry) => entry.state),
    ['done', 'cancelled', 'cancelled', 'failed', 'failed'],
  )
})

test('the board puts queued, running and finished agents in their columns, with phases not reached', () => {
  const board = workflowBoard(
    workflow({
      phases: [
        { index: 1, title: 'Build' },
        { index: 2, title: 'Review' },
        { index: 3, title: 'Final' },
      ],
      agents: [
        agent(0, 'done', { phaseIndex: 1 }),
        agent(1, 'running', { phaseIndex: 1 }),
        agent(2, 'queued', { phaseIndex: 1 }),
        agent(3, 'failed', { phaseIndex: 1 }),
      ],
    }),
  )
  assert.deepEqual(
    board.queued.map((entry) => entry.index),
    [2],
  )
  assert.deepEqual(
    board.running.map((entry) => entry.index),
    [1],
  )
  assert.deepEqual(
    board.ended.map((entry) => entry.index),
    [0, 3],
  )
  assert.deepEqual(
    board.phasesAhead.map((phase) => phase.title),
    ['Review', 'Final'],
  )
  assert.equal(board.currentPhase, 1)
  assert.deepEqual(board.counts, { done: 1, running: 1, queued: 1, total: 4 })
})

test('the header marks phases done, in hand and ahead', () => {
  const marks = workflowPhaseMarks(
    workflow({ agents: [agent(0, 'done', { phaseIndex: 1 }), agent(1, 'running', { phaseIndex: 2 })] }),
  )
  assert.deepEqual(
    marks.map((entry) => entry.mark),
    ['done', 'current'],
  )
})

test('the pill names the newest running workflow and how far along it is', () => {
  assert.equal(workflowPillOf([]), null)
  assert.equal(workflowPillOf([workflow({ status: 'completed' })]), null)
  const pill = workflowPillOf([
    workflow({ agents: [agent(0, 'done'), agent(1, 'running'), agent(2, 'queued'), agent(3, 'cancelled')] }),
  ])
  assert.ok(pill)
  assert.deepEqual([pill.done, pill.total, pill.running, pill.failed], [1, 4, 1, 0])
  // An agent that failed while the workflow runs on is counted, for the pill's error tone.
  const failing = workflowPillOf([workflow({ agents: [agent(0, 'failed'), agent(1, 'running')] })])
  assert.equal(failing?.failed, 1)
})

test('the Agents pill gets every running workflow agent, tagged with its workflow', () => {
  const flow = workflow({ agents: [agent(0, 'done'), agent(1, 'running')] })
  const live = liveWorkflowAgents([flow])
  assert.equal(live.length, 1)
  assert.equal(live[0].workflow.name, 'app-shell-build')
  assert.equal(workflowOfLane([flow], workflowLaneId('task_1', 1))?.agent.index, 1)
  assert.equal(workflowOfLane([flow], 'toolu_other'), null)
})

test('the Running pill leaves out a workflow, which has a pill of its own', () => {
  const tasks = [
    { taskId: 'task_1', kind: 'task' as const },
    { taskId: 'task_dev', kind: 'command' as const },
  ]
  assert.deepEqual(
    withoutWorkflowTasks(tasks, [workflow()]).map((task) => task.taskId),
    ['task_dev'],
  )
  assert.equal(withoutWorkflowTasks(tasks, []), tasks)
})

test('a card line is the latest step, what it said, or why it failed; queued has none', () => {
  assert.equal(workflowAgentLine(agent(0, 'queued')), null)
  assert.equal(workflowAgentLine(agent(0, 'running', { lastStep: 'Edit chatPills.tsx' })), 'Edit chatPills.tsx')
  assert.equal(
    workflowAgentLine(agent(0, 'done', { resultPreview: 'Merged #8…' }), 'Merged #811 into the branch.'),
    'Merged #811 into the branch.',
  )
  assert.equal(workflowAgentLine(agent(0, 'done', { resultPreview: 'Merged #8…' })), 'Merged #8…')
  assert.equal(workflowAgentLine(agent(0, 'failed', { error: 'stalled' })), 'stalled')
})

test('the bar has a segment per agent: finished, running, then waiting', () => {
  assert.deepEqual(
    workflowSegments(workflow({ agents: [agent(0, 'queued'), agent(1, 'running'), agent(2, 'done')] })),
    ['done', 'running', 'waiting'],
  )
})

test('the projection keeps each workflow as its latest report left it, and a new process ends them', () => {
  const base = { sessionId: 's', workspaceId: 'w', agentId: 'a', providerId: 'claude', modelId: 'm' }
  const events: ConversationEvent[] = [
    { ...base, id: 'e1', seq: 1, type: 'session_started', createdAt: 1 },
    {
      ...base,
      id: 'e2',
      seq: 2,
      type: 'workflow_updated',
      createdAt: 2,
      payload: { ...workflow(), agents: [agent(0, 'running'), agent(1, 'queued')] },
    },
    {
      ...base,
      id: 'e3',
      seq: 3,
      type: 'workflow_updated',
      createdAt: 3,
      payload: { ...workflow(), agents: [agent(0, 'done'), agent(1, 'running')] },
    },
  ]
  const projection = projectConversation(events)
  assert.equal(projection.workflows.length, 1)
  assert.deepEqual(
    projection.workflows[0].agents.map((entry) => entry.state),
    ['done', 'running'],
  )
  const restarted = projectConversation([
    ...events,
    { ...base, id: 'e4', seq: 4, type: 'session_started', createdAt: 4 },
  ])
  assert.equal(restarted.workflows[0].status, 'stopped')
  assert.deepEqual(
    restarted.workflows[0].agents.map((entry) => entry.state),
    ['done', 'cancelled'],
  )
  assert.equal(endRunningWorkflows(restarted.workflows), restarted.workflows)
})

test('folding the same report again hands back an equal list', () => {
  const once = foldWorkflow([], workflow({ agents: [agent(0, 'running')] }))
  const twice = foldWorkflow(once, workflow({ agents: [agent(0, 'running')] }))
  assert.deepEqual(twice, once)
})

test("a Workflow call stands on its own, out of the turn's folds and their failure count", async () => {
  const { stepShownToUser, turnFoldFailures } = await import('../src/turnFolds.js')
  const call = {
    kind: 'tool' as const,
    id: 'toolu_flow',
    turnId: 't',
    name: 'Workflow',
    status: 'done' as const,
    children: [
      {
        kind: 'tool' as const,
        id: workflowLaneId('task_1', 0),
        turnId: 't',
        name: 'Agent',
        status: 'done' as const,
        subagentLane: true,
        children: [
          {
            kind: 'tool' as const,
            id: 'bash',
            turnId: 't',
            name: 'Bash',
            status: 'done' as const,
            outputStatus: 'error' as const,
          },
        ],
      },
    ],
  }
  assert.equal(stepShownToUser(call), true)
  assert.equal(turnFoldFailures([call]), 0)
})

test('a retried workflow agent whose lane had failed reads as running again once told it resumed', () => {
  const base = { sessionId: 's', workspaceId: 'w', agentId: 'a', providerId: 'claude', modelId: 'm' }
  const lane = workflowLaneId('task_1', 0)
  const events: ConversationEvent[] = [
    { ...base, id: 'e1', seq: 1, type: 'turn_started', createdAt: 1, payload: { turnId: 't' } },
    {
      ...base,
      id: 'e2',
      seq: 2,
      type: 'tool_started',
      createdAt: 2,
      payload: { turnId: 't', toolUseId: 'toolu_flow', name: 'Workflow' },
    },
    {
      ...base,
      id: 'e3',
      seq: 3,
      type: 'tool_started',
      createdAt: 3,
      payload: { toolUseId: lane, name: 'Agent', kind: 'subagent', subagentLane: true, parentToolUseId: 'toolu_flow' },
    },
    {
      ...base,
      id: 'e4',
      seq: 4,
      type: 'subagent_status',
      createdAt: 4,
      payload: { toolUseId: lane, status: 'failed' },
    },
    {
      ...base,
      id: 'e5',
      seq: 5,
      type: 'subagent_status',
      createdAt: 5,
      payload: { toolUseId: lane, status: 'running', resumed: true },
    },
  ]
  const projection = projectConversation(events)
  const call = projection.entries.find((entry) => entry.kind === 'tool' && entry.id === 'toolu_flow')
  const agentLane = call && call.kind === 'tool' ? call.children?.find((child) => child.id === lane) : undefined
  assert.equal(agentLane?.agent?.state, 'running')
})
