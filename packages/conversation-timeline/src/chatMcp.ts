// What the MCP pill and its card read: the MCP servers a chat's CLI reaches,
// how each is connected, the tools each connected one brought, and the skills
// that came with it in the same plugin (owner, 2026-12-03: "MCP servers show
// their tools"). Pure and wordless, so the desktop, a paired machine and the
// phone count, order and search a chat's servers alike, and each says it in
// its own words.
//
// The servers are the ones the chat's machine lists for its CLI in the chat's
// folder, with what a running chat on that CLI last reported about each. A
// tool's name and description are the server's own words: whoever wrote the
// server wrote them, so they are read here as untrusted text, cut to one
// line of a known length, and never treated as markup.

/** One tool a server offers, as the card shows it. */
export type ChatMcpTool = {
  name: string
  /** One line, cut to `MCP_TOOL_DESCRIPTION_MAX`; absent when the server gave none. */
  description?: string
  /** The server says the tool only reads. */
  readOnly?: boolean
  /** The server says the tool may delete or overwrite something. Never set beside `readOnly`. */
  destructive?: boolean
}

/** A server's connection as the running CLI last reported it. */
export type ChatMcpServerState = 'connected' | 'pending' | 'needs-auth' | 'failed' | 'disabled'

/** A server as the pill and its card read it: either side's shape will do. */
export type ChatMcpServer = {
  /** The name the CLI's config gives it. */
  id: string
  /** Absent until a chat on this CLI in this folder has reported it. */
  status?: ChatMcpServerState
  error?: string
  /** How many tools it brought, where that is known. */
  toolCount?: number
  /** The tools it brought, where the chat's CLI lists them; absent where it does not. */
  tools?: readonly ChatMcpTool[]
  /** The plugin that brought it, where the CLI names one. */
  plugin?: string
}

// The chat CLIs whose running chat says how each of its servers connected
// and lists each one's tools: Claude Code through its MCP status, Codex
// through `mcpServerStatus/list`. The ACP runtimes say neither, so their
// servers are known only from the config files, and the card says so.
const SERVERS_REPORTED_BY: ReadonlySet<string> = new Set(['claude-code', 'codex'])

/** Whether a chat on this CLI reports its servers' connections and tools. */
export function mcpServersReportedBy(cli: string | null | undefined): boolean {
  return !!cli && SERVERS_REPORTED_BY.has(cli)
}

/** How many tools of one server are kept, and how long a tool's name and description may run. */
export const MCP_TOOLS_KEPT = 250
export const MCP_TOOL_NAME_MAX = 128
export const MCP_TOOL_DESCRIPTION_MAX = 280

// Characters that would change how the text around them reads rather than
// add to it: control characters, and the marks that turn text direction or
// hide a character (a description could otherwise make a tool's name read
// backwards, or hide words).
// eslint-disable-next-line no-control-regex
const UNSHOWN = /[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu

/**
 * Text a server wrote, made safe to show as one line: what would not show
 * as itself is dropped, any run of spaces and line breaks is one space, and
 * text longer than `max` is cut at a word with an ellipsis. Undefined for
 * anything that is not text, or nothing once that is done.
 */
export function mcpPlainText(value: unknown, max: number): string | undefined {
  if (typeof value !== 'string') return undefined
  const text = value
    .replace(/[\r\n\t\u2028\u2029]+/gu, ' ')
    .replace(UNSHOWN, '')
    .replace(/\s+/gu, ' ')
    .trim()
  if (!text) return undefined
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  const space = cut.lastIndexOf(' ')
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd()}…`
}

/**
 * A server's tools as any side hands them on (a CLI's report already put in
 * this shape, or the wire): each needs a name, a name is kept once, and the
 * rest is optional. A tool is destructive only where the server says so and
 * does not also say it only reads. Undefined for anything that is not a list,
 * which is how "this CLI lists no tools" stays apart from "no tools".
 */
export function readMcpTools(value: unknown): ChatMcpTool[] | undefined {
  if (!Array.isArray(value)) return undefined
  const tools: ChatMcpTool[] = []
  const seen = new Set<string>()
  for (const entry of value) {
    if (tools.length >= MCP_TOOLS_KEPT) break
    if (!entry || typeof entry !== 'object') continue
    const record = entry as Record<string, unknown>
    const name = mcpPlainText(record.name, MCP_TOOL_NAME_MAX)
    if (!name || seen.has(name)) continue
    seen.add(name)
    const description = mcpPlainText(record.description, MCP_TOOL_DESCRIPTION_MAX)
    const readOnly = record.readOnly === true
    tools.push({
      name,
      ...(description ? { description } : {}),
      ...(readOnly ? { readOnly } : {}),
      ...(!readOnly && record.destructive === true ? { destructive: true } : {}),
    })
  }
  return tools
}

// Claude Code names a server a plugin brings `plugin:<plugin>:<server>`.
const PLUGIN_SERVER = /^plugin:([^:]+):(.+)$/u

/** The name a server is shown by: without the `plugin:<plugin>:` its CLI puts in front of a plugin's servers. */
export function mcpServerName(id: string): string {
  return PLUGIN_SERVER.exec(id)?.[2] ?? id
}

/**
 * The plugin that brought a server: the one its CLI named (without the
 * `@marketplace` a plugin id carries), else the one its id names. Null for a
 * server no plugin brought.
 */
export function mcpServerPlugin(server: Pick<ChatMcpServer, 'id' | 'plugin'>): string | null {
  const named = server.plugin?.split('@')[0]?.trim()
  if (named) return named
  return PLUGIN_SERVER.exec(server.id)?.[1] ?? null
}

/** The skills a server's plugin brings: those of the chat's skills named `<plugin>:<skill>`. */
export function mcpPluginSkills<Skill extends { name: string }>(
  server: Pick<ChatMcpServer, 'id' | 'plugin'>,
  skills: readonly Skill[],
): Skill[] {
  const plugin = mcpServerPlugin(server)?.toLowerCase()
  if (!plugin) return []
  return skills.filter((skill) => {
    const at = skill.name.lastIndexOf(':')
    return at > 0 && skill.name.slice(0, at).toLowerCase() === plugin
  })
}

const STATE_RANK: Readonly<Record<ChatMcpServerState | 'unknown', number>> = {
  connected: 0,
  pending: 1,
  'needs-auth': 2,
  failed: 3,
  disabled: 4,
  unknown: 5,
}

/**
 * The card's servers: the connected ones first, then those coming up, those
 * waiting on a sign-in, those that failed, those switched off, and last those
 * no chat has reported yet; by name within each.
 */
export function orderMcpServers<Server extends ChatMcpServer>(servers: readonly Server[]): Server[] {
  return [...servers].sort(
    (a, b) =>
      STATE_RANK[a.status ?? 'unknown'] - STATE_RANK[b.status ?? 'unknown'] ||
      mcpServerName(a.id).localeCompare(mcpServerName(b.id)),
  )
}

export type McpPill<Server extends ChatMcpServer> = {
  /** Every server, in the card's order. */
  servers: Server[]
  /** The connected ones, whose logos the pill stacks. */
  connected: Server[]
  /**
   * Whether any server's state is known. Until a chat on the CLI has reported
   * them (and never, for an ACP agent), the pill names the servers without
   * saying that none is connected.
   */
  stateKnown: boolean
  /**
   * The servers that need the person: one that failed, or one waiting on a
   * sign-in. The MCP button wears the warning colour while there is any
   * (owner, 2026-12-05), and says so in words.
   */
  needsAction: Server[]
}

/**
 * The MCP pill: shown while the chat's CLI reaches any server, and counting
 * only the connected ones. Servers waiting on a sign-in are not counted or
 * named on the pill (owner ruling 2026-12-03); their state is in the card,
 * and the pill says only that something needs the person (`needsAction`).
 * Null when there are none.
 */
export function mcpPillOf<Server extends ChatMcpServer>(
  servers: readonly Server[] | null | undefined,
): McpPill<Server> | null {
  if (!servers?.length) return null
  const ordered = orderMcpServers(servers)
  return {
    servers: ordered,
    connected: ordered.filter((server) => server.status === 'connected'),
    stateKnown: ordered.some((server) => server.status !== undefined),
    needsAction: ordered.filter((server) => server.status === 'failed' || server.status === 'needs-auth'),
  }
}

/** How many tools a server brought, where that is known. */
export function mcpToolCount(server: ChatMcpServer): number | null {
  return server.toolCount ?? server.tools?.length ?? null
}

/**
 * What the card can say about a connected server's tools:
 * - `listed`: the tools themselves, and how many more there are than it keeps;
 * - `counted`: only how many, from a machine whose BuildDog sends no list;
 * - `unlisted`: nothing, because the chat's CLI reports no tools at all.
 */
export type McpToolsKnown =
  | { kind: 'listed'; tools: readonly ChatMcpTool[]; more: number }
  | { kind: 'counted'; count: number }
  | { kind: 'unlisted' }

export function mcpToolsKnown(server: ChatMcpServer): McpToolsKnown {
  if (server.tools) {
    const count = server.toolCount ?? server.tools.length
    return { kind: 'listed', tools: server.tools, more: Math.max(0, count - server.tools.length) }
  }
  if (server.toolCount !== undefined) return { kind: 'counted', count: server.toolCount }
  return { kind: 'unlisted' }
}

/** One server the search kept, with the tools of it that match. */
export type McpMatch<Server extends ChatMcpServer> = { server: Server; tools: readonly ChatMcpTool[] }

/**
 * The search over servers and their tools, case aside: a server whose shown
 * name holds the query keeps all its tools; another stays with only the tools
 * whose name or description holds it, and goes when none do. An empty query
 * keeps everything. `nameOf` is the name each client shows a server by.
 */
export function mcpServersMatching<Server extends ChatMcpServer>(
  servers: readonly Server[],
  query: string,
  nameOf: (server: Server) => string = (server) => mcpServerName(server.id),
): McpMatch<Server>[] {
  const needle = query.trim().toLowerCase()
  return servers.flatMap((server) => {
    const tools = server.tools ?? []
    if (!needle || nameOf(server).toLowerCase().includes(needle)) return [{ server, tools }]
    const matching = tools.filter(
      (tool) => tool.name.toLowerCase().includes(needle) || (tool.description ?? '').toLowerCase().includes(needle),
    )
    return matching.length ? [{ server, tools: matching }] : []
  })
}
