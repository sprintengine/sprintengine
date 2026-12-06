import { expect, test } from 'vitest'
import {
  MCP_TOOL_DESCRIPTION_MAX,
  MCP_TOOLS_KEPT,
  mcpPillOf,
  mcpPlainText,
  mcpPluginSkills,
  mcpServerName,
  mcpServerPlugin,
  mcpServersMatching,
  mcpServersReportedBy,
  mcpToolsKnown,
  orderMcpServers,
  readMcpTools,
  type ChatMcpServer,
} from '../src/chatMcp.js'

test('a tool description is one line of plain text, cut at a word', () => {
  expect(mcpPlainText('Read a pull request,\n\nits checks\tand review state', 100)).toBe(
    'Read a pull request, its checks and review state',
  )
  // Direction marks and invisible characters do not survive: a name cannot
  // be made to read backwards or hide words.
  expect(mcpPlainText('merge\u202e_tsuq\u200b', 100)).toBe('merge_tsuq')
  expect(mcpPlainText('<img src=x onerror=alert(1)>', 100)).toBe('<img src=x onerror=alert(1)>')
  expect(mcpPlainText('   ', 100)).toBeUndefined()
  expect(mcpPlainText(42, 100)).toBeUndefined()
  const long = mcpPlainText('word '.repeat(200), MCP_TOOL_DESCRIPTION_MAX)!
  expect(long.length).toBeLessThanOrEqual(MCP_TOOL_DESCRIPTION_MAX)
  expect(long.endsWith('word…')).toBe(true)
})

test('tools are read from any shape, each name once, and destructive only where it does not also only read', () => {
  expect(
    readMcpTools([
      { name: 'get_pull_request', description: 'Read a pull request', readOnly: true },
      { name: 'merge_pull_request', description: 'Merge it', destructive: true },
      { name: 'both', readOnly: true, destructive: true },
      { name: 'get_pull_request', description: 'again' },
      { description: 'no name' },
      'not a tool',
      null,
      { name: 'plain', readOnly: 'yes' },
    ]),
  ).toEqual([
    { name: 'get_pull_request', description: 'Read a pull request', readOnly: true },
    { name: 'merge_pull_request', description: 'Merge it', destructive: true },
    { name: 'both', readOnly: true },
    { name: 'plain' },
  ])
  expect(readMcpTools(undefined)).toBeUndefined()
  expect(readMcpTools({ name: 'x' })).toBeUndefined()
  expect(readMcpTools([])).toEqual([])
  const many = Array.from({ length: MCP_TOOLS_KEPT + 20 }, (_, index) => ({ name: `tool_${index}` }))
  expect(readMcpTools(many)).toHaveLength(MCP_TOOLS_KEPT)
})

test("a plugin's server is named without its plugin, and the plugin is read from its id or the CLI's word", () => {
  expect(mcpServerName('plugin:github:github')).toBe('github')
  expect(mcpServerName('playwright')).toBe('playwright')
  expect(mcpServerPlugin({ id: 'plugin:github:github' })).toBe('github')
  expect(mcpServerPlugin({ id: 'github', plugin: 'github@curated' })).toBe('github')
  expect(mcpServerPlugin({ id: 'playwright' })).toBeNull()
})

test("a server's plugin brings the skills named after it", () => {
  const skills = [{ name: 'github:file-pr' }, { name: 'GitHub:babysit-pr' }, { name: 'run' }, { name: 'docs:pdf' }]
  expect(mcpPluginSkills({ id: 'plugin:github:github' }, skills).map((skill) => skill.name)).toEqual([
    'github:file-pr',
    'GitHub:babysit-pr',
  ])
  expect(mcpPluginSkills({ id: 'playwright' }, skills)).toEqual([])
})

const servers: ChatMcpServer[] = [
  { id: 'postgres', status: 'failed', error: 'Connection refused' },
  { id: 'figma', status: 'needs-auth' },
  { id: 'unreported' },
  {
    id: 'playwright',
    status: 'connected',
    toolCount: 2,
    tools: [{ name: 'browser_click' }, { name: 'browser_snapshot', description: 'Read the page', readOnly: true }],
  },
  {
    id: 'plugin:github:github',
    status: 'connected',
    toolCount: 38,
    tools: [{ name: 'merge_pull_request', destructive: true }],
  },
]

test('the card lists connected servers first, then the rest by how near they are to connecting', () => {
  expect(orderMcpServers(servers).map((server) => server.id)).toEqual([
    'plugin:github:github',
    'playwright',
    'figma',
    'postgres',
    'unreported',
  ])
})

test('the pill shows while any server is listed and counts only the connected ones', () => {
  const pill = mcpPillOf(servers)!
  expect(pill.connected.map((server) => server.id)).toEqual(['plugin:github:github', 'playwright'])
  expect(pill.servers).toHaveLength(5)
  expect(mcpPillOf([{ id: 'figma', status: 'needs-auth' }])!.connected).toEqual([])
  expect(pill.stateKnown).toBe(true)
  expect(mcpPillOf([{ id: 'linear' }])!.stateKnown).toBe(false)
  // What needs the person: a server that failed or waits on a sign-in.
  expect(
    mcpPillOf([{ id: 'figma', status: 'needs-auth' }, { id: 'db', status: 'failed' }, { id: 'ok', status: 'connected' }])!
      .needsAction.map((server) => server.id)
      .sort(),
  ).toEqual(['db', 'figma'])
  expect(mcpPillOf([{ id: 'ok', status: 'connected' }, { id: 'off', status: 'disabled' }])!.needsAction).toEqual([])
  expect(mcpPillOf([])).toBeNull()
  expect(mcpPillOf(undefined)).toBeNull()
})

test("what the card can say about a server's tools", () => {
  expect(mcpToolsKnown(servers[4])).toEqual({ kind: 'listed', tools: servers[4].tools, more: 37 })
  expect(mcpToolsKnown({ id: 'older', status: 'connected', toolCount: 12 })).toEqual({ kind: 'counted', count: 12 })
  expect(mcpToolsKnown({ id: 'acp', status: 'connected' })).toEqual({ kind: 'unlisted' })
})

test('the search keeps a server by its name, or by the tools of it that match', () => {
  expect(mcpServersMatching(servers, '').map((match) => match.server.id)).toHaveLength(5)
  const byName = mcpServersMatching(servers, 'PLAY')
  expect(byName.map((match) => match.server.id)).toEqual(['playwright'])
  expect(byName[0].tools).toHaveLength(2)
  const byTool = mcpServersMatching(servers, 'read the page')
  expect(byTool.map((match) => match.server.id)).toEqual(['playwright'])
  expect(byTool[0].tools.map((tool) => tool.name)).toEqual(['browser_snapshot'])
  expect(mcpServersMatching(servers, 'merge').map((match) => match.server.id)).toEqual(['plugin:github:github'])
  expect(mcpServersMatching(servers, 'nothing like it')).toEqual([])
  // The name searched is the one shown: a plugin's prefix is not part of it, and a client may name a server itself.
  expect(mcpServersMatching(servers, 'plugin:')).toEqual([])
  expect(
    mcpServersMatching(servers, 'Code host', (server) =>
      server.id === 'plugin:github:github' ? 'Code host' : server.id,
    ).map((match) => match.server.id),
  ).toEqual(['plugin:github:github'])
})

test('only the Claude and Codex chats report how their servers connected', () => {
  expect(mcpServersReportedBy('claude-code')).toBe(true)
  expect(mcpServersReportedBy('codex')).toBe(true)
  expect(mcpServersReportedBy('cursor')).toBe(false)
  expect(mcpServersReportedBy(null)).toBe(false)
})
