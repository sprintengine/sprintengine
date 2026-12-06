// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import type { BranchPullRequest } from '../../../../../shared/git/pull-request'
import type { StudioLocalServer } from '../../../../../../packages/studio-protocol/src/public'
import type { StudioSubagent } from './chatSubagents'
import type { TranscriptEntry } from './conversationProjection'
import type { ConversationWorkflow } from '../../../../../shared/conversation-runtime'
import { ChatPillsRow, ChatPillsShowButton, useChatPillFacts, type ChatPillsInput } from './chatPills'
import { fitCardLeft } from '../../ui/ChatPill'

let root: Root
let host: HTMLDivElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const QUIET: ChatPillsInput = {
  workspaceId: 'ws-1',
  entries: [],
  activeTurn: false,
  goal: null,
  backgroundTasks: [],
  subagents: [],
  laneCli: 'claude-code',
  pullRequests: [],
  localServers: [],
  scheduled: null,
  workflows: [],
}

const todoEntries: TranscriptEntry[] = [
  { kind: 'user', id: 'u1', text: 'go' },
  { kind: 'assistant', turnId: 't1', text: '', reasoning: '', status: 'complete' },
  {
    kind: 'tool',
    id: 'todo',
    turnId: 't1',
    name: 'TodoWrite',
    toolKind: 'todo',
    status: 'done',
    input: {
      todos: [
        { content: 'Read the config', status: 'completed' },
        { content: 'Write the test', status: 'in_progress' },
        { content: 'Run the suite', status: 'pending' },
      ],
    },
  },
]

function subagent(overrides: Partial<StudioSubagent> = {}): StudioSubagent {
  return {
    id: 'sub-1',
    name: 'Reviewer',
    cli: 'codex',
    readOnly: true,
    status: 'working',
    task: 'Review the diff',
    startedAt: Date.now() - 60_000,
    endedAt: null,
    error: null,
    ...overrides,
  }
}

function pr(overrides: Partial<BranchPullRequest> = {}): BranchPullRequest {
  return {
    url: 'https://github.com/acme/app/pull/783',
    repoKey: 'github.com/acme/app',
    repoName: 'app',
    number: 783,
    title: 'Say connection state in plain words',
    state: 'open',
    isDraft: false,
    openedAt: Date.now() - 3_600_000,
    stateAt: Date.now(),
    ...overrides,
  } as BranchPullRequest
}

function server(overrides: Partial<StudioLocalServer> = {}): StudioLocalServer {
  return {
    id: 'srv-1',
    agentId: 'agent-1',
    url: 'http://localhost:5173/',
    title: 'Vite',
    port: 5173,
    state: 'running',
    linkedAt: 1,
    stateAt: 2,
    ...overrides,
  }
}

function Row({
  input,
  onHide = () => undefined,
  knowledge,
}: {
  input: ChatPillsInput
  onHide?: () => void
  knowledge?: string | null
}) {
  const facts = useChatPillFacts(input)
  return <ChatPillsRow facts={facts} onHide={onHide} knowledge={knowledge} />
}

const pills = () => Array.from(host.querySelectorAll<HTMLButtonElement>('[data-chat-pill]'))
const pill = (hue: string) => host.querySelector<HTMLButtonElement>(`[data-chat-pill="${hue}"]`)
const card = () => host.querySelector<HTMLElement>('[data-chat-pill-card]')

test('a quiet chat draws no row at all', () => {
  act(() => root.render(<Row input={QUIET} />))
  expect(host.querySelector('[data-chat-pills]')).toBeNull()
})

test('each pill appears with its facts and goes with them, in the row order', () => {
  const busy: ChatPillsInput = {
    ...QUIET,
    entries: todoEntries,
    subagents: [subagent()],
    pullRequests: [pr()],
    localServers: [server()],
    backgroundTasks: [{ taskId: 'm', kind: 'monitor', description: 'CI checks' }],
    scheduled: {
      messages: [{ id: 's1', text: 'Check CI', sendAt: Date.now() + 3_600_000 }],
      machineName: 'mac-mini',
      onSendNow: () => undefined,
      onEdit: () => undefined,
      onDelete: () => undefined,
    },
  }
  act(() => root.render(<Row input={busy} />))
  expect(pills().map((button) => button.dataset.chatPill)).toEqual(['agents', 'tasks', 'pr', 'running', 'scheduled'])
  expect(pill('agents')?.getAttribute('aria-label')).toBe('1 sub-agent working')
  expect(pill('tasks')?.getAttribute('aria-label')).toBe('Tasks, 1 of 3 done')
  expect(pill('tasks')?.textContent).toContain('1/3')
  expect(pill('pr')?.textContent).toContain(`#${783}`)
  expect(pill('running')?.textContent).toContain(':5173')
  expect(pill('running')?.textContent).toContain('+1')
  expect(pill('scheduled')?.getAttribute('aria-label')).toBe('1 scheduled message')

  act(() =>
    root.render(<Row input={{ ...busy, subagents: [subagent({ status: 'completed', endedAt: Date.now() })] }} />),
  )
  expect(pill('agents')).toBeNull()
  act(() => root.render(<Row input={{ ...busy, localServers: [server({ state: 'stopped' })], backgroundTasks: [] }} />))
  expect(pill('running')).toBeNull()
})

test('a Codex goal alone keeps the Tasks pill, and its card leads with the goal', () => {
  act(() => root.render(<Row input={{ ...QUIET, goal: { objective: 'Rename the product', status: 'active' } }} />))
  expect(pill('tasks')?.getAttribute('aria-label')).toBe('Goal, working: Rename the product')
  act(() => pill('tasks')!.click())
  expect(card()?.textContent).toContain('Rename the product')
})

test('a pill opens its card, and the card closes from its button, the pill again, or Esc', () => {
  act(() => root.render(<Row input={{ ...QUIET, entries: todoEntries }} />))
  const tasks = pill('tasks')!
  expect(tasks.getAttribute('aria-expanded')).toBe('false')
  act(() => tasks.click())
  expect(tasks.getAttribute('aria-expanded')).toBe('true')
  expect(card()?.getAttribute('role')).toBe('dialog')
  expect(card()?.textContent).toContain('Run the suite')
  expect(card()?.textContent).toContain('1 of 3 done')

  act(() => card()!.querySelector<HTMLButtonElement>('[data-minimise-button="down"]')!.click())
  expect(card()).toBeNull()

  act(() => tasks.click())
  act(() => tasks.click())
  expect(card()).toBeNull()

  act(() => tasks.click())
  // Esc elsewhere (the composer's stops the turn) leaves the card alone.
  act(() => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
  expect(card()).not.toBeNull()
  act(() => tasks.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
  expect(card()).toBeNull()
})

test('a short card is as wide as its rows and stands over its own pill, inside the row', () => {
  // jsdom lays nothing out: the row is 800 wide, Tasks starts at 0, Running at
  // 120, Knowledge ends at 760, and a card is 320 wide.
  const boxes: Record<string, [number, number]> = { tasks: [0, 90], running: [120, 100], knowledge: [670, 90] }
  const spy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    const [left, width] = this.matches('[data-chat-pills]')
      ? [0, 800]
      : this.matches('[data-chat-pill-card]')
        ? [0, 320]
        : (boxes[this.dataset.chatPill ?? ''] ?? [0, 0])
    return { left, width, right: left + width, top: 0, bottom: 0, height: 0, x: left, y: 0, toJSON: () => ({}) }
  })
  try {
    act(() =>
      root.render(
        <Row
          input={{ ...QUIET, entries: todoEntries, localServers: [server()] }}
          knowledge="/Volumes/shared/team-notes/studio"
        />,
      ),
    )
    act(() => pill('running')!.click())
    expect(card()!.dataset.chatPillCard).toBe('fit')
    expect(card()!.className).toContain('w-max')
    expect(card()!.className).toContain('min-w-[min(280px,100%)]')
    expect(card()!.className).toContain('max-w-[min(440px,100%)]')
    expect(card()!.className).not.toContain('inset-x-0')
    expect(card()!.style.left).toBe('120px')

    act(() => pill('tasks')!.click())
    expect(card()!.style.left).toBe('0px')

    // At the far end, the card's right edge meets the pill's.
    act(() => pill('knowledge')!.click())
    expect(card()!.dataset.chatPillCard).toBe('fit')
    expect(card()!.style.left).toBe('440px')
  } finally {
    spy.mockRestore()
  }
})

test('a fitted card moves in rather than spill past either end of the row', () => {
  // Left half: from the pill's left edge, pulled in at the right end.
  expect(fitCardLeft({ rowWidth: 800, pillLeft: 100, pillWidth: 80, cardWidth: 300 })).toBe(100)
  expect(fitCardLeft({ rowWidth: 500, pillLeft: 200, pillWidth: 40, cardWidth: 400 })).toBe(100)
  // Right half: to the pill's right edge, never past the row's left one.
  expect(fitCardLeft({ rowWidth: 800, pillLeft: 600, pillWidth: 80, cardWidth: 300 })).toBe(380)
  expect(fitCardLeft({ rowWidth: 800, pillLeft: 600, pillWidth: 80, cardWidth: 800 })).toBe(0)
  // A card as wide as a narrow row stands at its left edge.
  expect(fitCardLeft({ rowWidth: 300, pillLeft: 150, pillWidth: 60, cardWidth: 300 })).toBe(0)
})

test('the scheduled card offers Send now, Edit and Delete for each message', () => {
  const onSendNow = vi.fn()
  const onDelete = vi.fn()
  const message = { id: 's1', text: 'Check CI and merge if green', sendAt: Date.now() + 3_600_000 }
  act(() =>
    root.render(
      <Row
        input={{
          ...QUIET,
          scheduled: { messages: [message], machineName: 'mac-mini', onSendNow, onEdit: () => undefined, onDelete },
        }}
      />,
    ),
  )
  act(() => pill('scheduled')!.click())
  const buttons = Array.from(card()!.querySelectorAll('button')).map((button) => button.textContent)
  expect(buttons).toEqual(expect.arrayContaining(['Send now', 'Edit', 'Delete']))
  act(() =>
    Array.from(card()!.querySelectorAll('button'))
      .find((button) => button.textContent === 'Send now')!
      .click(),
  )
  expect(onSendNow).toHaveBeenCalledWith(message)
})

test('the running card lists the servers up and the work left running, with Stop', () => {
  const onStopBackground = vi.fn()
  act(() =>
    root.render(
      <Row
        input={{
          ...QUIET,
          localServers: [server()],
          backgroundTasks: [{ taskId: 'c', kind: 'command', description: 'npm run storybook' }],
          onStopBackground,
        }}
      />,
    ),
  )
  act(() => pill('running')!.click())
  expect(card()?.textContent).toContain('Vite')
  expect(card()?.textContent).toContain('npm run storybook')
  act(() =>
    Array.from(card()!.querySelectorAll('button'))
      .find((button) => button.textContent === 'Stop')!
      .click(),
  )
  expect(onStopBackground).toHaveBeenCalled()
})

test('the pull request card lists them open first, and the row hides from its round button', () => {
  const onHide = vi.fn()
  act(() =>
    root.render(
      <Row
        input={{ ...QUIET, pullRequests: [pr({ number: 782, state: 'merged', url: 'u-782' }), pr()] }}
        onHide={onHide}
      />,
    ),
  )
  expect(pill('pr')?.textContent).toContain(`#${783}`)
  expect(pill('pr')?.textContent).toContain('+1')
  act(() => pill('pr')!.click())
  // Open first, then merged; the groups have no headings, and no row ends in a word that clicking it does.
  const sections = [...card()!.querySelectorAll('section')].map((each) => each.getAttribute('aria-label'))
  expect(sections).toEqual(['Open · 1', 'Merged · 1'])
  expect(card()?.textContent).not.toContain('Merged')
  act(() => host.querySelector<HTMLButtonElement>('[aria-label="Hide agent activity"]')!.click())
  expect(onHide).toHaveBeenCalled()
})

test('while hidden, the small pill beside the "+" counts the pills with something to say', () => {
  const onShow = vi.fn()
  function Show() {
    const facts = useChatPillFacts({ ...QUIET, entries: todoEntries, pullRequests: [pr()] })
    return <ChatPillsShowButton facts={facts} onShow={onShow} />
  }
  act(() => root.render(<Show />))
  const button = host.querySelector<HTMLButtonElement>('[data-chat-pills-show]')!
  expect(button.getAttribute('aria-label')).toBe('See agent activity')
  act(() => button.click())
  expect(onShow).toHaveBeenCalled()
})

test('the Knowledge pill shows only while there is a knowledge base, at the far end, with no count', () => {
  act(() => root.render(<Row input={QUIET} knowledge={null} />))
  expect(host.querySelector('[data-chat-pills]')).toBeNull()

  // Alone, it draws the row.
  act(() => root.render(<Row input={QUIET} knowledge="~/notes/studio-knowledge" />))
  const knowledge = pill('knowledge')!
  expect(knowledge.getAttribute('aria-label')).toBe('Knowledge base: ~/notes/studio-knowledge')
  expect(knowledge.textContent).toBe('Knowledge')
  expect(knowledge.querySelector('.tabular-nums')).toBeNull()

  // After the status pills, whatever has something to say.
  act(() => root.render(<Row input={{ ...QUIET, entries: todoEntries }} knowledge="acme/studio-knowledge" />))
  expect(pills().map((button) => button.dataset.chatPill)).toEqual(['tasks', 'knowledge'])

  act(() => root.render(<Row input={{ ...QUIET, entries: todoEntries }} knowledge={null} />))
  expect(pill('knowledge')).toBeNull()
})

test('the Knowledge card names where the knowledge base is, and nothing else', () => {
  act(() => root.render(<Row input={QUIET} knowledge="/Volumes/shared/team-notes/studio" />))
  const knowledge = pill('knowledge')!
  act(() => knowledge.click())
  expect(knowledge.getAttribute('aria-expanded')).toBe('true')
  const open = card()!
  expect(open.getAttribute('aria-label')).toBe('Knowledge base')
  expect(knowledge.getAttribute('aria-controls')).toBe(open.id)
  expect(open.querySelector('[data-knowledge-location]')?.textContent).toBe('/Volumes/shared/team-notes/studio')
  // Its only control is the minimise button: no kind, no switch, no Change.
  expect(Array.from(open.querySelectorAll('button')).map((button) => button.dataset.minimiseButton)).toEqual(['down'])

  // One card at a time: a status pill's replaces it.
  act(() =>
    root.render(<Row input={{ ...QUIET, entries: todoEntries }} knowledge="/Volumes/shared/team-notes/studio" />),
  )
  act(() => pill('tasks')!.click())
  expect(card()?.textContent).toContain('Run the suite')
  expect(pill('knowledge')!.getAttribute('aria-expanded')).toBe('false')

  // Esc closes it and hands focus back to the pill.
  act(() => pill('knowledge')!.click())
  act(() => card()!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
  expect(card()).toBeNull()
  expect(document.activeElement).toBe(pill('knowledge'))

  // A knowledge base removed takes its card with it.
  act(() => pill('knowledge')!.click())
  act(() => root.render(<Row input={{ ...QUIET, entries: todoEntries }} knowledge={null} />))
  expect(card()).toBeNull()
})

test('Knowledge stands alone at the far end, and another card opening (Skills, MCP) closes its card', () => {
  function Both({ otherOpen }: { otherOpen: boolean }) {
    const facts = useChatPillFacts(QUIET)
    return (
      <ChatPillsRow
        facts={facts}
        onHide={() => undefined}
        knowledge="~/notes/studio-knowledge"
        otherCardOpen={otherOpen}
      />
    )
  }
  act(() => root.render(<Both otherOpen={false} />))
  expect(pills().map((button) => button.dataset.chatPill)).toEqual(['knowledge'])
  act(() => pill('knowledge')!.click())
  expect(card()?.querySelector('[data-knowledge-location]')).not.toBeNull()
  act(() => root.render(<Both otherOpen />))
  expect(card()).toBeNull()
})

test('a pill is calm, a neutral fill with its hue in the glyph alone, while nothing needs the person', () => {
  act(() =>
    root.render(<Row input={{ ...QUIET, entries: todoEntries, subagents: [subagent()], pullRequests: [pr()] }} />),
  )
  for (const button of pills()) {
    expect(button.dataset.attention, button.dataset.chatPill).toBeUndefined()
    expect(button.className).toContain('bg-[color:var(--bg-hover)]')
    expect(button.style.getPropertyValue('--pill-wash')).toBe('')
  }
  // The count is in muted ink, not the hue.
  expect(pill('tasks')!.querySelector('.tabular-nums')!.className).toContain('text-[color:var(--text-muted)]')
})

test('a sub-agent waiting on an answer turns the Agents pill to the warning tone, and says so', () => {
  act(() =>
    root.render(
      <Row input={{ ...QUIET, subagents: [subagent(), subagent({ id: 'sub-2', status: 'needs_input' })] }} />,
    ),
  )
  const agents = pill('agents')!
  expect(agents.dataset.attention).toBe('warn')
  expect(agents.getAttribute('aria-label')).toBe('2 sub-agents working, 1 waiting on you')
  expect(agents.style.getPropertyValue('--pill-wash')).toContain('var(--tone-warn)')
})

test('a workflow agent that failed turns the Workflow pill to the error tone, and says so', () => {
  act(() =>
    root.render(
      <Row
        input={{
          ...QUIET,
          workflows: [
            workflow({
              agents: [
                { index: 0, laneId: 'workflow:task_flow:0', label: 'item-a', state: 'failed' },
                { index: 1, laneId: 'workflow:task_flow:1', label: 'item-b', state: 'running' },
              ],
            }),
          ],
        }}
      />,
    ),
  )
  const flow = pill('workflow')!
  expect(flow.dataset.attention).toBe('error')
  expect(flow.getAttribute('aria-label')).toContain('1 agent failed')
})

test('while hidden, the small pill beside the "+" wears the tone of a hidden pill that needs the person', () => {
  function Show() {
    const facts = useChatPillFacts({ ...QUIET, subagents: [subagent({ status: 'needs_input' })] })
    return <ChatPillsShowButton facts={facts} onShow={() => undefined} />
  }
  act(() => root.render(<Show />))
  const button = host.querySelector<HTMLButtonElement>('[data-chat-pills-show]')!
  expect(button.dataset.attention).toBe('warn')
  expect(button.getAttribute('aria-label')).toBe('See agent activity, 1 waiting on you')
})

function workflow(overrides: Partial<ConversationWorkflow> = {}): ConversationWorkflow {
  return {
    taskId: 'task_flow',
    toolUseId: 'toolu_flow',
    name: 'build-items',
    description: 'Build the items',
    status: 'running',
    phases: [{ index: 1, title: 'Build' }],
    agents: [
      { index: 0, laneId: 'workflow:task_flow:0', label: 'item-a', state: 'done' },
      { index: 1, laneId: 'workflow:task_flow:1', label: 'item-b', state: 'running', lastStep: 'Bash: npm test' },
      { index: 2, laneId: 'workflow:task_flow:2', label: 'item-c', state: 'queued' },
    ],
    agentsReported: true,
    ...overrides,
  }
}

test('a running workflow has a sand pill of its own that opens its board, and leaves the Running pill', () => {
  const onOpenWorkflow = vi.fn()
  act(() =>
    root.render(
      <Row
        input={{
          ...QUIET,
          workflows: [workflow()],
          backgroundTasks: [{ taskId: 'task_flow', kind: 'task', description: 'Build the items' }],
          onOpenWorkflow,
        }}
      />,
    ),
  )
  expect(pills().map((button) => button.dataset.chatPill)).toEqual(['agents', 'workflow'])
  expect(pill('workflow')?.textContent).toContain('1/3')
  expect(pill('workflow')?.getAttribute('aria-label')).toBe('Workflow build-items, 1 of 3 done')
  act(() => pill('workflow')!.click())
  expect(onOpenWorkflow).toHaveBeenCalledWith(expect.objectContaining({ taskId: 'task_flow' }))
  expect(card()).toBeNull()
  expect(pill('running')).toBeNull()

  act(() => root.render(<Row input={{ ...QUIET, workflows: [workflow({ status: 'completed' })] }} />))
  expect(pill('workflow')).toBeNull()
})

test("the Agents pill lists a workflow's running agents, tagged with the workflow", () => {
  act(() => root.render(<Row input={{ ...QUIET, workflows: [workflow()] }} />))
  expect(pill('agents')?.getAttribute('aria-label')).toBe('1 sub-agent working')
  act(() => pill('agents')!.click())
  expect(card()?.textContent).toContain('item-b')
  expect(card()?.textContent).toContain('build-items')
  expect(card()?.textContent).toContain('Bash: npm test')
})

test('a workflow with no agent list shows its pill with nothing to count', () => {
  act(() => root.render(<Row input={{ ...QUIET, workflows: [workflow({ agents: [], agentsReported: false })] }} />))
  expect(pill('workflow')?.textContent).toBe('Workflow')
})

test("an agent started below a workflow's agent is listed while it runs, however deep, and after its starter ended", () => {
  const kidLanes: TranscriptEntry[] = [
    {
      kind: 'tool',
      id: 'toolu_flow',
      turnId: 't1',
      name: 'Workflow',
      status: 'done',
      children: [
        {
          kind: 'tool',
          id: 'workflow:task_flow:0',
          turnId: 't1',
          name: 'Agent',
          status: 'done',
          subagentLane: true,
          input: { description: 'item-a' },
          children: [
            {
              kind: 'tool',
              id: 'toolu_kid',
              turnId: 't1',
              name: 'Agent',
              status: 'running',
              subagentLane: true,
              input: { description: 'Review' },
              children: [
                {
                  kind: 'tool',
                  id: 'toolu_grandkid',
                  turnId: 't1',
                  name: 'Agent',
                  status: 'running',
                  subagentLane: true,
                  input: { description: 'Check' },
                },
              ],
            },
          ],
        },
      ],
    } as TranscriptEntry,
  ]
  act(() =>
    root.render(
      <Row
        input={{
          ...QUIET,
          entries: kidLanes,
          workflows: [
            workflow({
              status: 'completed',
              agents: [{ index: 0, laneId: 'workflow:task_flow:0', label: 'item-a', state: 'done' }],
            }),
          ],
        }}
      />,
    ),
  )
  expect(pill('agents')?.getAttribute('aria-label')).toBe('2 sub-agents working')
})
