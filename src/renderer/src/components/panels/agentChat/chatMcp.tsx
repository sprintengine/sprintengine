// The MCP button and its card: the MCP servers a chat's agent reaches, how
// each is connected, and the tools each connected one brought (owner,
// 2026-12-03: "MCP servers show their tools"). The button stands beside the
// composer's "+" in quiet grey and counts the connected servers (owner,
// 2026-12-05). It names no server waiting on a sign-in (owner ruling
// 2026-12-03), but while one waits, or one failed, it wears the warning tone,
// because that needs the person to act; their state is in the card. The card lists the
// servers on the left with their state in words, and the selected server's
// tools on the right, the read-only and destructive ones marked, with the
// skills its plugin brings. A server waiting on a sign-in offers Sign in, and
// one that failed offers Retry, where the chat's CLI can do that.
//
// The servers are the chat's CLI's in the chat's folder, with what a running
// chat on that CLI last reported about each: read through the capability
// answer for a chat here, and through `workspaces.extensions` for a chat on a
// paired machine, which answers from that machine's own report. The chat's id
// goes with that read, so the machine answers for the folder the chat runs
// in, as `conversationWorkingRoot` names it there. The ordering,
// the search and the reading of a tool's untrusted words are the shared rules
// in the timeline package (`chatMcp.ts`), which the phone runs too.

import React, { useCallback, useEffect, useMemo, useRef, useState, type JSX } from 'react'

import {
  chatSkillShortName,
  mcpPillOf,
  mcpPluginSkills,
  mcpServerName,
  mcpServerPlugin,
  mcpServersMatching,
  mcpToolCount,
  mcpToolsKnown,
  type ChatMcpTool,
} from '../../../../../../packages/conversation-timeline/src/public'
import type {
  ConversationMcpServerAction,
  ConversationMcpServerActionResult,
} from '../../../../../shared/conversation-runtime'
import type { AgentMcpServer } from '../../../../../shared/skills'
import { STUDIO_MCP_SERVER_ID } from '../../../../../shared/product-identity'
import { copy } from '../../../../../shared/copy'
import { agentSkillsApi } from '../../../studio/agentSkills'
import { environmentWorkspaceExtensions } from '../../../studio/environmentDiscovery'
import BuildDogMark from '../../brand/BuildDogMark'
import {
  Badge,
  ChatPill,
  ChatPillCard,
  ChatToolButton,
  Input,
  LinkButton,
  MicroChip,
  OutlineButton,
  RowButton,
  SkillMark,
  Spinner,
  Tooltip,
} from '../../ui'
import { McpGlyph } from '../../ui/CapabilityGlyphs'
import { ExtensionIcon } from '../../ui/ExtensionIcon'
import { mcpIconSlug } from '../../ui/mcpIconSlug'
import type { ChatSkillEntry } from './chatSkills'

const words = copy.panels.agentChat.chatMcp

// ── Reading the servers ────────────────────────────────────────────────────

/** Where a chat's servers are read: its folder here, or its project on a paired machine. */
export type ChatMcpPlace = {
  cli: string | null
  /** The chat's folder, read through this window's own Studio. */
  folder: string | null
  /** A chat that only a paired machine can list: that machine's project, and the chat there. */
  paired?: { route: string; workspaceId: string; agentId?: string; machineName?: string } | null
}

export type ChatMcpServers = {
  /** Null until the first answer; the last answer is kept while a read fails. */
  servers: AgentMcpServer[] | null
  loading: boolean
  error: string | null
  /** Read again now: after a sign-in or a retry, or as the card opens. */
  reread: () => void
}

/**
 * The chat's servers, read as the chat opens, again when `refreshKey` moves
 * (a turn ended, so a new init has reported them), when the window comes back
 * to the front, and on `reread`. An answer for a place left behind is dropped.
 */
export function useChatMcpServers(place: ChatMcpPlace, refreshKey: unknown): ChatMcpServers {
  const { cli, folder } = place
  const route = place.paired?.route ?? null
  const workspaceId = place.paired?.workspaceId ?? null
  const agentId = place.paired?.agentId ?? null
  const machineName = place.paired?.machineName ?? ''
  const [state, setState] = useState<Omit<ChatMcpServers, 'reread'>>({ servers: null, loading: false, error: null })
  const [asked, setAsked] = useState(0)
  const reread = useCallback(() => setAsked((count) => count + 1), [])
  const readable = !!cli && (route ? !!workspaceId : !!folder)

  useEffect(() => {
    setState({ servers: null, loading: false, error: null })
  }, [cli, folder, route, workspaceId, agentId])

  useEffect(() => {
    if (!readable || !cli) return
    let cancelled = false
    setState((current) => ({ ...current, loading: true }))
    const answer: Promise<{ ok: true; servers: AgentMcpServer[] } | { ok: false; message: string }> =
      route && workspaceId
        ? environmentWorkspaceExtensions({ route, name: machineName }, workspaceId, cli, agentId ?? undefined).then(
            (reply) =>
              reply.ok ? { ok: true, servers: reply.extensions.servers } : { ok: false, message: reply.message },
          )
        : agentSkillsApi
            .agentCapabilities({ workspaceRoot: folder!, pluginId: cli })
            .then((reply) =>
              reply.ok ? { ok: true, servers: reply.servers ?? [] } : { ok: false, message: reply.message },
            )
    answer
      .catch((error: unknown) => ({
        ok: false as const,
        message: error instanceof Error ? error.message : String(error),
      }))
      .then((reply) => {
        if (cancelled) return
        setState((current) =>
          reply.ok
            ? { servers: reply.servers, loading: false, error: null }
            : { servers: current.servers, loading: false, error: reply.message },
        )
      })
    return () => {
      cancelled = true
    }
  }, [readable, cli, folder, route, workspaceId, agentId, machineName, refreshKey, asked])

  useEffect(() => {
    if (!readable || typeof window === 'undefined') return
    window.addEventListener('focus', reread)
    return () => window.removeEventListener('focus', reread)
  }, [readable, reread])

  return useMemo(() => ({ ...state, reread }), [state, reread])
}

// ── Marks ──────────────────────────────────────────────────────────────────

/** The name a server is shown by: the app's own by the app's name, a plugin's without its plugin. */
export function mcpServerShownName(id: string): string {
  return id === STUDIO_MCP_SERVER_ID ? words.appServer : mcpServerName(id)
}

/** A server's logo, as the picker draws it: the dog on the app's own, the brand's mark, else its letters. */
export function McpServerLogo({ id, size }: { id: string; size: number }): JSX.Element {
  const name = mcpServerShownName(id)
  if (id === STUDIO_MCP_SERVER_ID)
    return <ExtensionIcon name={name} size={size} mark={<BuildDogMark className="icon-sm" />} />
  return <ExtensionIcon slug={mcpIconSlug(mcpServerName(id))} name={name} size={size} />
}

// ── The button ─────────────────────────────────────────────────────────────

/** The MCP button, held by the chat view, since the Skills card's MCP servers link opens the same card. */
export type ChatMcpPill = {
  servers: readonly AgentMcpServer[]
  /** The chat's CLI reports its servers' state (not an ACP agent). */
  reported: boolean
  open: boolean
  cardId: string
  pillRef?: React.Ref<HTMLButtonElement>
  onToggle: () => void
}

/**
 * "MCP" and the count of connected servers, in quiet grey beside the
 * composer's "+" (owner, 2026-12-05). Shown while the chat's agent has any
 * server; a server waiting on a sign-in is not counted. While one failed or
 * waits on a sign-in, the button wears the warning tone and says how many
 * need attention, since that needs the person to act.
 */
export function McpComposerButton({ pill }: { pill: ChatMcpPill }): JSX.Element | null {
  const facts = useMemo(() => mcpPillOf(pill.servers), [pill.servers])
  if (!facts) return null
  // Until a server's state is known the button names them and counts
  // nothing: "none connected" would be a guess, and for an ACP agent always one.
  const known = pill.reported && facts.stateKnown
  const needing = known ? facts.needsAction.length : 0
  const name = known ? words.pill(facts.connected.length, facts.servers.length) : words.pillServers(facts.servers.length)
  const tip = known
    ? words.pillTip(facts.connected.map((server) => mcpServerShownName(server.id)))
    : words.serversTip(facts.servers.map((server) => mcpServerShownName(server.id)))
  return (
    <Tooltip content={needing > 0 ? `${tip} · ${words.needsAction(needing)}` : tip} suppressed={pill.open}>
      <ChatToolButton
        ref={pill.pillRef}
        open={pill.open}
        warn={needing > 0}
        aria-label={needing > 0 ? `${name}, ${words.needsAction(needing)}` : name}
        aria-controls={pill.open ? pill.cardId : undefined}
        data-chat-mcp-button=""
        glyph={<McpGlyph className="icon-sm" />}
        label={words.mcp}
        count={known && facts.connected.length > 0 ? facts.connected.length : undefined}
        onClick={pill.onToggle}
      />
    </Tooltip>
  )
}

// ── The card ───────────────────────────────────────────────────────────────

type ServerState = NonNullable<AgentMcpServer['status']>

const STATE_INK: Readonly<Partial<Record<ServerState, string>>> = {
  'needs-auth': 'text-[color:var(--tone-warn)]',
  failed: 'text-[color:var(--tone-error)]',
}

/** The one thing a server that is not connected needs, where the chat's CLI can do it. */
type CardAction = Extract<ConversationMcpServerAction, 'sign-in' | 'reconnect'>

/**
 * The one thing a server that is not connected needs, where the chat's CLI
 * can do it: Sign in or Retry. A server that is switched off is only said to
 * be: switching a Codex server on rewrites the person's Codex config, which is
 * a settings change, not something a chat's card does.
 */
export function mcpServerActionFor(
  server: AgentMcpServer,
  available: readonly ConversationMcpServerAction[] | undefined,
): CardAction | null {
  if (!available?.length || server.id === STUDIO_MCP_SERVER_ID) return null
  const wanted: CardAction | null =
    server.status === 'needs-auth' ? 'sign-in' : server.status === 'failed' ? 'reconnect' : null
  return wanted && available.includes(wanted) ? wanted : null
}

const ACTION_WORD: Readonly<Record<CardAction, string>> = {
  'sign-in': words.signIn,
  reconnect: words.retry,
}

export type ChatMcpCardProps = {
  id?: string
  servers: readonly AgentMcpServer[]
  /** The chat's CLI reports how its servers connected and what tools they have (not an ACP agent). */
  reported: boolean
  loading: boolean
  error?: string | null
  /** The chat's skills, for the ones a server's plugin brings. */
  skills: readonly ChatSkillEntry[]
  onPickSkill?: (skill: ChatSkillEntry) => void
  /** Sign in, retry or switch on a server, as far as the chat's CLI lets it. */
  actions?: {
    available: readonly ConversationMcpServerAction[]
    run: (serverId: string, action: ConversationMcpServerAction) => Promise<ConversationMcpServerActionResult>
  }
  /** Read the servers again, after an action. */
  onChanged?: () => void
  /**
   * Opens the Extensions page on its MCP servers filter, where every "Add a
   * server" goes. Absent for a chat on another machine.
   */
  onAddServer?: () => void
  onClose: (focusBack: boolean) => void
  className?: string
}

/**
 * The card: a search over servers and tools, the servers on the left, and the
 * selected one on the right. Arrows in the search move between servers.
 */
export function ChatMcpCard({
  id,
  servers,
  reported,
  loading,
  error,
  skills,
  onPickSkill,
  actions,
  onChanged,
  onAddServer,
  onClose,
  className,
}: ChatMcpCardProps): JSX.Element {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [notes, setNotes] = useState<Record<string, { text: string; failed: boolean }>>({})
  const inputRef = useRef<HTMLInputElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const ordered = useMemo(() => mcpPillOf(servers)?.servers ?? [], [servers])
  const matches = useMemo(
    () => mcpServersMatching(ordered, query, (server) => mcpServerShownName(server.id)),
    [ordered, query],
  )
  const selected = matches.find((match) => match.server.id === selectedId) ?? matches[0] ?? null

  useEffect(() => {
    inputRef.current?.focus()
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (rootRef.current?.contains(target)) return
      if (target instanceof Element && target.closest('[data-chat-pill="mcp"],[role="dialog"],[role="tooltip"]')) return
      onCloseRef.current(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  const run = async (server: AgentMcpServer, action: ConversationMcpServerAction) => {
    if (!actions || busy) return
    setBusy(server.id)
    setNotes(({ [server.id]: _gone, ...rest }) => rest)
    try {
      const result = await actions.run(server.id, action)
      if (!result.ok) {
        setNotes((current) => ({ ...current, [server.id]: { text: words.actionFailed(result.message), failed: true } }))
        return
      }
      if (result.authUrl) {
        void window.api.openExternal(result.authUrl)
        setNotes((current) => ({ ...current, [server.id]: { text: words.finishSignIn, failed: false } }))
      }
      onChanged?.()
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : String(caught)
      setNotes((current) => ({ ...current, [server.id]: { text: words.actionFailed(message), failed: true } }))
    } finally {
      setBusy(null)
    }
  }

  const empty = matches.length === 0
  const trimmed = query.trim()
  return (
    <div ref={rootRef} className="relative" data-chat-mcp-root="">
      <ChatPillCard
        id={id}
        ariaLabel={words.cardLabel}
        title={words.mcp}
        columns
        search={
          <Input
            ref={inputRef}
            size="sm"
            aria-label={words.search}
            placeholder={words.search}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && matches.length) {
                event.preventDefault()
                const at = selected ? matches.indexOf(selected) : -1
                const delta = event.key === 'ArrowDown' ? 1 : -1
                setSelectedId(matches[(at + delta + matches.length) % matches.length].server.id)
              }
            }}
            data-chat-mcp-search=""
          />
        }
        extra={
          onAddServer ? (
            <LinkButton ink="quiet" onClick={onAddServer} className="shrink-0 text-meta">
              {words.addServer}
            </LinkButton>
          ) : undefined
        }
        closeLabel={words.close}
        onClose={() => onClose(true)}
        className={`!max-h-[min(440px,60vh)] ${className ?? ''}`}
      >
        {empty ? (
          <p role="status" className="flex items-center gap-2 px-3 py-2 text-meta text-[color:var(--text-muted)]">
            {loading && servers.length === 0 ? (
              <>
                <Spinner />
                {words.reading}
              </>
            ) : error && servers.length === 0 ? (
              <span className="text-[color:var(--tone-error)]">{words.couldNotRead(error)}</span>
            ) : trimmed ? (
              words.noMatch(trimmed)
            ) : (
              words.none
            )}
          </p>
        ) : (
          <div
            className="grid min-h-0 flex-1 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:grid-cols-[minmax(160px,240px)_minmax(0,1fr)]"
            data-chat-mcp-card=""
          >
            <div
              role="listbox"
              aria-label={words.cardLabel}
              className="min-h-0 overflow-y-auto border-r border-[color:var(--border-subtle)] p-1.5"
            >
              {matches.map(({ server }) => {
                const isSelected = server.id === selected?.server.id
                return (
                  <RowButton
                    key={server.id}
                    density="row"
                    role="option"
                    aria-selected={isSelected}
                    selected={isSelected}
                    data-chat-mcp-server={server.id}
                    onClick={() => setSelectedId(server.id)}
                    className="min-w-0"
                  >
                    <span className={`flex shrink-0 ${server.status === 'connected' ? '' : 'opacity-50'}`}>
                      <McpServerLogo id={server.id} size={24} />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col text-left">
                      <span className="truncate text-[color:var(--text-strong)]">{mcpServerShownName(server.id)}</span>
                      <ServerStateLine server={server} reported={reported} />
                    </span>
                  </RowButton>
                )
              })}
            </div>
            <div
              className="min-h-0 overflow-y-auto overflow-x-hidden px-3 py-2"
              data-chat-mcp-detail={selected?.server.id ?? ''}
            >
              {selected ? (
                <ServerDetail
                  server={selected.server}
                  tools={selected.tools}
                  query={trimmed}
                  reported={reported}
                  skills={skills}
                  onPickSkill={onPickSkill}
                  action={mcpServerActionFor(selected.server, actions?.available)}
                  busy={busy === selected.server.id}
                  note={notes[selected.server.id] ?? null}
                  onAction={(action) => void run(selected.server, action)}
                />
              ) : null}
            </div>
          </div>
        )}
      </ChatPillCard>
    </div>
  )
}

/** Under a server's name: its state in words, and how many tools a connected one brought. */
function ServerStateLine({ server, reported }: { server: AgentMcpServer; reported: boolean }): JSX.Element | null {
  if (!server.status) {
    return reported ? (
      <span className="truncate text-meta text-[color:var(--text-subtle)]">{words.notReported}</span>
    ) : null
  }
  const count = server.status === 'connected' ? mcpToolCount(server) : null
  return (
    <span className={`truncate text-meta ${STATE_INK[server.status] ?? 'text-[color:var(--text-subtle)]'}`}>
      {words.state[server.status]}
      {count !== null ? ` · ${words.tools(count)}` : ''}
    </span>
  )
}

function ServerDetail({
  server,
  tools,
  query,
  reported,
  skills,
  onPickSkill,
  action,
  busy,
  note,
  onAction,
}: {
  server: AgentMcpServer
  /** The tools the search kept: all of them unless the search matched only some. */
  tools: readonly ChatMcpTool[]
  query: string
  reported: boolean
  skills: readonly ChatSkillEntry[]
  onPickSkill?: (skill: ChatSkillEntry) => void
  action: CardAction | null
  busy: boolean
  note: { text: string; failed: boolean } | null
  onAction: (action: CardAction) => void
}): JSX.Element {
  const plugin = mcpServerPlugin(server)
  const pluginSkills = useMemo(() => mcpPluginSkills(server, skills), [server, skills])
  const known = mcpToolsKnown(server)
  const connected = server.status === 'connected'
  // How many tools it brought is said once, on its row on the left (owner,
  // 2026-12-04), so a connected server's line names only its plugin.
  const sub = connected ? (plugin ? words.fromPlugin(plugin) : null) : server.status ? words.state[server.status] : null
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2.5">
        <span className={`flex shrink-0 ${connected ? '' : 'opacity-50'}`}>
          <McpServerLogo id={server.id} size={28} />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium text-[color:var(--text-strong)]">{mcpServerShownName(server.id)}</span>
          {sub ? (
            <span
              className={`truncate text-meta ${server.status ? (STATE_INK[server.status] ?? 'text-[color:var(--text-subtle)]') : ''}`}
            >
              {sub}
            </span>
          ) : null}
        </div>
      </div>
      {connected ? (
        <>
          {pluginSkills.length > 0 ? (
            // The plugin's skills, as pills: what they are needs no heading.
            <section aria-label={words.skillsFromPlugin} className="flex flex-col gap-1">
              <div className="flex flex-wrap gap-1.5">
                {pluginSkills.map((skill) => (
                  <Tooltip key={skill.key} content={skill.description ?? skill.name}>
                    <ChatPill
                      hue="skills"
                      aria-expanded={undefined}
                      glyph={<SkillMark name={skill.name} pluginArtwork={skill.pluginArtwork} size={18} />}
                      onClick={onPickSkill ? () => onPickSkill(skill) : undefined}
                      disabled={!onPickSkill}
                      data-chat-mcp-skill={skill.name}
                      className="!pl-1"
                    >
                      {chatSkillShortName(skill.name)}
                    </ChatPill>
                  </Tooltip>
                ))}
              </div>
            </section>
          ) : null}
          <ToolsSection known={known} tools={tools} query={query} reported={reported} />
        </>
      ) : (
        <>
          {/* The state is said under its name already; a line adds only why it failed, or why nothing is known. */}
          {server.status === 'failed' && server.error ? (
            <p className="break-words text-meta text-[color:var(--text-muted)]">{server.error}</p>
          ) : !server.status && !reported ? (
            // Its row says "Not reported yet" when the agent reports; when it never does, this line says why.
            <p className="text-meta text-[color:var(--text-muted)]">{words.toolsNotListed}</p>
          ) : null}
          {action ? (
            <div>
              <OutlineButton size="xs" onClick={() => onAction(action)} disabled={busy} data-chat-mcp-action={action}>
                {busy ? <Spinner size={12} label={ACTION_WORD[action]} /> : ACTION_WORD[action]}
              </OutlineButton>
            </div>
          ) : null}
        </>
      )}
      {note ? (
        <p
          role={note.failed ? 'alert' : 'status'}
          className={`text-meta ${note.failed ? 'text-[color:var(--tone-error)]' : 'text-[color:var(--text-muted)]'}`}
        >
          {note.text}
        </p>
      ) : null}
    </div>
  )
}

function ToolsSection({
  known,
  tools,
  query,
  reported,
}: {
  known: ReturnType<typeof mcpToolsKnown>
  tools: readonly ChatMcpTool[]
  query: string
  reported: boolean
}): JSX.Element | null {
  // Only a count came over the wire: its row on the left says it already.
  if (known.kind === 'counted') return null
  if (known.kind === 'unlisted')
    return <p className="text-meta text-[color:var(--text-muted)]">{reported ? words.noTools : words.toolsNotListed}</p>
  if (known.tools.length === 0) return <p className="text-meta text-[color:var(--text-muted)]">{words.noTools}</p>
  return (
    <section aria-label={words.toolsHeading} className="flex flex-col">
      {tools.length === 0 && query ? (
        <p className="text-meta text-[color:var(--text-muted)]">{words.noMatchingTools(query)}</p>
      ) : null}
      <ul className="flex flex-col gap-0.5">
        {tools.map((tool) => (
          <li key={tool.name} className="flex min-w-0 flex-col py-1.5" data-chat-mcp-tool={tool.name}>
            <span className="flex min-w-0 flex-wrap items-center gap-x-1.5">
              <span className="min-w-0 break-all font-mono text-meta text-[color:var(--text-strong)]">{tool.name}</span>
              {tool.readOnly ? <MicroChip>{words.readOnly}</MicroChip> : null}
              {tool.destructive ? (
                <Badge tone="error" className="shrink-0">
                  {words.destructive}
                </Badge>
              ) : null}
            </span>
            {tool.description ? (
              <span className="break-words text-meta text-[color:var(--text-subtle)]">{tool.description}</span>
            ) : null}
          </li>
        ))}
      </ul>
      {known.more > 0 && !query ? (
        <p className="pt-1 text-meta text-[color:var(--text-muted)]">{words.moreTools(known.more)}</p>
      ) : null}
    </section>
  )
}
