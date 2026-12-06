// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import type { AgentMcpServer } from '../../../../../shared/skills'

const capabilities = vi.hoisted(() => vi.fn())
const extensions = vi.hoisted(() => vi.fn())
vi.mock('../../../studio/agentSkills', () => ({ agentSkillsApi: { agentCapabilities: capabilities } }))
vi.mock('../../../studio/environmentDiscovery', () => ({ environmentWorkspaceExtensions: extensions }))

import { ChatPillsRow, useChatPillFacts, type ChatPillsInput } from './chatPills'
import {
  ChatMcpCard,
  McpComposerButton,
  mcpServerActionFor,
  useChatMcpServers,
  type ChatMcpPill,
  type ChatMcpServers,
} from './chatMcp'
import type { ChatSkillEntry } from './chatSkills'

let root: Root
let host: HTMLDivElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  capabilities.mockReset()
  extensions.mockReset()
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const SERVERS: AgentMcpServer[] = [
  {
    id: 'postgres',
    transport: 'stdio',
    scope: 'workspace',
    status: 'failed',
    error: 'Connection refused on port 5432.',
  },
  { id: 'figma', transport: 'http', scope: 'user', status: 'needs-auth' },
  {
    id: 'plugin:github:github',
    transport: 'http',
    scope: 'session',
    status: 'connected',
    toolCount: 3,
    tools: [
      { name: 'get_pull_request', description: 'Read a pull request, its checks and review state', readOnly: true },
      { name: 'merge_pull_request', description: '<img src=x onerror=steal()> Merge it', destructive: true },
      { name: 'add_issue_comment', description: 'Comment on an issue' },
    ],
  },
  {
    id: 'playwright',
    transport: 'stdio',
    scope: 'user',
    status: 'connected',
    toolCount: 2,
    tools: [{ name: 'browser_click' }, { name: 'browser_snapshot', description: 'Read the page', readOnly: true }],
  },
]

const SKILLS: ChatSkillEntry[] = [
  { key: 'cli:github:file-pr', name: 'github:file-pr', description: 'Open a pull request' },
  { key: 'cli:run', name: 'run' },
]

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
}

function Button({ mcp }: { mcp: ChatMcpPill }) {
  return <McpComposerButton pill={mcp} />
}

const button = () => host.querySelector<HTMLButtonElement>('[data-chat-mcp-button]')

test('the button beside the "+" counts only the connected servers, and warns while one failed or waits on a sign-in', () => {
  const onToggle = vi.fn()
  act(() => root.render(<Button mcp={{ servers: SERVERS, reported: true, open: false, cardId: 'mcp-card', onToggle }} />))
  // Of the four, one failed and one waits on a sign-in: neither is counted
  // or named, but the button says that they need attention, in its tone and
  // in words.
  expect(button()!.getAttribute('aria-label')).toBe('MCP, 2 servers connected, 2 need attention')
  expect(button()!.textContent).toBe('MCP2')
  expect(button()!.dataset.attention).toBe('warn')
  act(() => button()!.click())
  expect(onToggle).toHaveBeenCalledTimes(1)
})

test('with every server connected the button is quiet grey', () => {
  const connected = SERVERS.filter((server) => server.status === 'connected')
  act(() =>
    root.render(<Button mcp={{ servers: connected, reported: true, open: false, cardId: 'c', onToggle: () => undefined }} />),
  )
  expect(button()!.getAttribute('aria-label')).toBe('MCP, 2 servers connected')
  expect(button()!.dataset.attention).toBeUndefined()
  expect(button()!.className).toContain('text-[color:var(--text-muted)]')
})

test('with no server connected the button shows no count, and with no server at all there is no button', () => {
  act(() =>
    root.render(
      <Button mcp={{ servers: [SERVERS[1]], reported: true, open: false, cardId: 'c', onToggle: () => undefined }} />,
    ),
  )
  expect(button()!.textContent).toBe('MCP')
  expect(button()!.getAttribute('aria-label')).toBe('MCP, 1 server, none connected, 1 needs attention')
  act(() =>
    root.render(<Button mcp={{ servers: [], reported: true, open: false, cardId: 'c', onToggle: () => undefined }} />),
  )
  expect(button()).toBeNull()
})

test('until a server’s state is known, or for an agent that never says, the button names the servers and counts nothing', () => {
  const unreported = [{ id: 'linear', transport: 'http', scope: 'user' }] as AgentMcpServer[]
  act(() =>
    root.render(
      <Button mcp={{ servers: unreported, reported: true, open: false, cardId: 'c', onToggle: () => undefined }} />,
    ),
  )
  expect(button()!.getAttribute('aria-label')).toBe('MCP, 1 server')
  expect(button()!.textContent).toBe('MCP')
  act(() =>
    root.render(
      <Button mcp={{ servers: SERVERS, reported: false, open: false, cardId: 'c', onToggle: () => undefined }} />,
    ),
  )
  // What the agent never reported cannot be said to need attention.
  expect(button()!.getAttribute('aria-label')).toBe('MCP, 4 servers')
  expect(button()!.textContent).toBe('MCP')
  expect(button()!.dataset.attention).toBeUndefined()
})

test('the pills row no longer carries MCP', () => {
  function Row() {
    const facts = useChatPillFacts(QUIET)
    return <ChatPillsRow facts={facts} onHide={() => undefined} knowledge="docs/" />
  }
  act(() => root.render(<Row />))
  expect(host.querySelector('[data-chat-pills]')).not.toBeNull()
  expect(host.querySelector('[data-chat-pill="mcp"]')).toBeNull()
})

function card(props: Partial<React.ComponentProps<typeof ChatMcpCard>> = {}) {
  act(() =>
    root.render(
      <ChatMcpCard servers={SERVERS} reported loading={false} skills={SKILLS} onClose={() => undefined} {...props} />,
    ),
  )
}

const serverRows = () =>
  [...host.querySelectorAll<HTMLElement>('[data-chat-mcp-server]')].map((row) => row.dataset.chatMcpServer)
const detail = () => host.querySelector<HTMLElement>('[data-chat-mcp-detail]')!
const tools = () =>
  [...host.querySelectorAll<HTMLElement>('[data-chat-mcp-tool]')].map((row) => row.dataset.chatMcpTool)

test('the card lists connected servers first with their state in words, and opens on the first one’s tools', () => {
  card()
  expect(serverRows()).toEqual(['plugin:github:github', 'playwright', 'figma', 'postgres'])
  // Two columns of servers and tools need the conversation's width.
  expect(host.querySelector<HTMLElement>('[data-chat-pill-card]')!.dataset.chatPillCard).toBe('')
  const rows = host.querySelectorAll<HTMLElement>('[data-chat-mcp-server]')
  expect(rows[0].textContent).toBe('githubConnected · 3 tools')
  expect(rows[2].textContent).toBe('figmaNeeds sign-in')
  expect(rows[3].textContent).toBe('postgresFailed')
  expect(detail().dataset.chatMcpDetail).toBe('plugin:github:github')
  // The tool count is said once, on the row; the detail names the plugin only.
  expect(detail().textContent).toContain('from the github plugin')
  expect(detail().textContent).not.toContain('3 tools')
  expect(tools()).toEqual(['get_pull_request', 'merge_pull_request', 'add_issue_comment'])
  const [read, merge, comment] = host.querySelectorAll<HTMLElement>('[data-chat-mcp-tool]')
  expect(read.textContent).toContain('read-only')
  expect(merge.textContent).toContain('destructive')
  expect(comment.textContent).not.toMatch(/read-only|destructive/)
})

test('a tool’s description is shown as text, never as markup', () => {
  card()
  const merge = host.querySelector<HTMLElement>('[data-chat-mcp-tool="merge_pull_request"]')!
  expect(merge.querySelector('img')).toBeNull()
  expect(merge.textContent).toContain('<img src=x onerror=steal()> Merge it')
})

test('the skills a server’s plugin brings are offered, and picking one hands it on', () => {
  const onPickSkill = vi.fn()
  card({ onPickSkill })
  const chip = host.querySelector<HTMLButtonElement>('[data-chat-mcp-skill="github:file-pr"]')!
  expect(chip.textContent).toBe('file-pr')
  expect(host.querySelector('[data-chat-mcp-skill="run"]')).toBeNull()
  act(() => chip.click())
  expect(onPickSkill).toHaveBeenCalledWith(SKILLS[0])
})

test("a plugin's skill on its server wears its plugin's mark", () => {
  card({ skills: [{ ...SKILLS[0], pluginArtwork: { logo: 'https://example.com/github.png' } }, SKILLS[1]] })
  const chip = host.querySelector<HTMLButtonElement>('[data-chat-mcp-skill="github:file-pr"]')!
  expect(chip.querySelector('[data-skill-glyph]')).toBeNull()
  expect(chip.querySelector('img')?.getAttribute('src')).toBe('https://example.com/github.png')
})

test('clicking another server shows its tools, and the search keeps the servers and tools that match', () => {
  card()
  act(() => host.querySelector<HTMLElement>('[data-chat-mcp-server="playwright"]')!.click())
  expect(tools()).toEqual(['browser_click', 'browser_snapshot'])
  const search = host.querySelector<HTMLInputElement>('[data-chat-mcp-search]')!
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  act(() => {
    setValue.call(search, 'read the page')
    search.dispatchEvent(new Event('input', { bubbles: true }))
  })
  expect(serverRows()).toEqual(['playwright'])
  expect(tools()).toEqual(['browser_snapshot'])
  act(() => {
    setValue.call(search, 'nothing like it')
    search.dispatchEvent(new Event('input', { bubbles: true }))
  })
  expect(host.textContent).toContain('No server or tool matches “nothing like it”.')
  // A server is found by the name the card shows, not its plugin's prefix.
  act(() => {
    setValue.call(search, 'plugin')
    search.dispatchEvent(new Event('input', { bubbles: true }))
  })
  expect(serverRows()).toEqual([])
})

test('a failed server says why and offers Retry, which reconnects it and reads the servers again', async () => {
  const run = vi.fn(async () => ({ ok: true as const }))
  const onChanged = vi.fn()
  card({ actions: { available: ['sign-in', 'reconnect'], run }, onChanged })
  act(() => host.querySelector<HTMLElement>('[data-chat-mcp-server="postgres"]')!.click())
  // Its state is under its name; the line under that is only why it failed.
  expect(detail().textContent).toContain('Failed')
  expect(detail().textContent).toContain('Connection refused on port 5432')
  expect(detail().textContent).not.toContain('Its tools are not available')
  const retry = host.querySelector<HTMLButtonElement>('[data-chat-mcp-action="reconnect"]')!
  expect(retry.textContent).toBe('Retry')
  await act(async () => retry.click())
  expect(run).toHaveBeenCalledWith('postgres', 'reconnect')
  expect(onChanged).toHaveBeenCalledTimes(1)
})

test('a server waiting on a sign-in offers Sign in, which opens the browser and says to finish there', async () => {
  const openExternal = vi.fn()
  ;(window as unknown as { api: unknown }).api = { openExternal }
  const run = vi.fn(async () => ({ ok: true as const, authUrl: 'https://example.com/authorize' }))
  card({ actions: { available: ['sign-in'], run } })
  act(() => host.querySelector<HTMLElement>('[data-chat-mcp-server="figma"]')!.click())
  // The state and its button say it: no sentence repeats them.
  expect(detail().textContent).toBe('figmaNeeds sign-inSign in')
  await act(async () => host.querySelector<HTMLButtonElement>('[data-chat-mcp-action="sign-in"]')!.click())
  expect(run).toHaveBeenCalledWith('figma', 'sign-in')
  expect(openExternal).toHaveBeenCalledWith('https://example.com/authorize')
  expect(detail().textContent).toContain('Finish signing in in your browser.')
})

test('without the action from the chat’s CLI there is no button, and the app’s own server is never offered one', () => {
  card()
  act(() => host.querySelector<HTMLElement>('[data-chat-mcp-server="figma"]')!.click())
  expect(host.querySelector('[data-chat-mcp-action]')).toBeNull()
  expect(mcpServerActionFor({ ...SERVERS[1], id: 'sprintengine-studio' }, ['sign-in'])).toBeNull()
  expect(mcpServerActionFor(SERVERS[0], ['reconnect'])).toBe('reconnect')
  // A server switched off is only said to be: switching it on is a settings change.
  expect(mcpServerActionFor({ ...SERVERS[0], status: 'disabled' }, ['enable'])).toBeNull()
})

test('an agent that reports no tools, as an ACP agent, is said so rather than shown as having none', () => {
  card({ reported: false, servers: [{ id: 'linear', transport: 'http', scope: 'user' }] })
  expect(host.querySelector('[data-chat-mcp-server="linear"]')!.textContent).toBe('linear')
  expect(detail().textContent).toContain('This agent doesn’t list its tools.')
})

test('a server from a machine that sends only a count shows the count on its row, and no sentence about it', () => {
  card({ servers: [{ id: 'linear', transport: 'http', scope: 'user', status: 'connected', toolCount: 12 }] })
  expect(host.querySelector('[data-chat-mcp-server="linear"]')!.textContent).toBe('linearConnected · 12 tools')
  expect(detail().textContent).toBe('linear')
})

let latest: ChatMcpServers | null = null
function Reader(props: Parameters<typeof useChatMcpServers>[0] & { refreshKey?: unknown }) {
  latest = useChatMcpServers(props, props.refreshKey)
  return null
}

test('a chat here reads its servers from the capability answer, and again when asked', async () => {
  capabilities.mockResolvedValue({ ok: true, servers: [SERVERS[3]] })
  await act(async () => root.render(<Reader cli="claude-code" folder="/Users/dev/app" />))
  expect(capabilities).toHaveBeenCalledWith({ workspaceRoot: '/Users/dev/app', pluginId: 'claude-code' })
  expect(latest?.servers?.map((server) => server.id)).toEqual(['playwright'])
  capabilities.mockResolvedValue({ ok: false, message: 'gone' })
  await act(async () => latest!.reread())
  // A failed read keeps what the last one said.
  expect(latest?.servers?.map((server) => server.id)).toEqual(['playwright'])
  expect(latest?.error).toBe('gone')
})

test('a chat on a paired machine asks that machine for its project’s servers', async () => {
  extensions.mockResolvedValue({ ok: true, extensions: { skills: [], servers: [SERVERS[2]] } })
  await act(async () =>
    root.render(
      <Reader
        cli="codex"
        folder={null}
        paired={{ route: 'tailnet:build-box', workspaceId: 'ws-9', machineName: 'build-box' }}
      />,
    ),
  )
  expect(capabilities).not.toHaveBeenCalled()
  expect(extensions).toHaveBeenCalledWith({ route: 'tailnet:build-box', name: 'build-box' }, 'ws-9', 'codex', undefined)
  expect(latest?.servers?.[0].tools?.map((tool) => tool.name)).toEqual([
    'get_pull_request',
    'merge_pull_request',
    'add_issue_comment',
  ])
})

test('a chat on a paired machine names itself, so that machine reads its servers where the chat runs', async () => {
  extensions.mockResolvedValue({ ok: true, extensions: { skills: [], servers: [SERVERS[2]] } })
  await act(async () =>
    root.render(
      <Reader
        cli="codex"
        folder={null}
        paired={{ route: 'tailnet:build-box', workspaceId: 'ws-9', agentId: 'agent-3', machineName: 'build-box' }}
      />,
    ),
  )
  expect(extensions).toHaveBeenCalledWith({ route: 'tailnet:build-box', name: 'build-box' }, 'ws-9', 'codex', 'agent-3')
})
