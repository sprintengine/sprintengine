// The Skills button and its card: every skill the chat can use, the ones used
// lately on this machine first, then the rest grouped by where each comes from,
// with a search over all of them. Clicking one puts it in the text box, so a
// skill is found without typing `/` (owner, 2026-12-03). The "+" menu's
// "Skills, plugins & MCPs" row opens the same card in an open chat, so the two
// never disagree; there is no shelf of skills above the text box (owner chose
// the pill only). The pill became a quiet button beside the composer's "+"
// (owner, 2026-12-05), since it says what the chat can use rather than what
// it has going on.
//
// The skills are what the chat's CLI says it runs in the chat's folder, the
// skill rows of its `/` list, read through the same command list the `/` menu
// reads, for a chat here and one on a paired machine alike. A skill the app
// installed into the chat's folder that the CLI has not listed yet comes from
// the app's own inventory, and picking it attaches it to the next message as
// the "+" picker always has. The ordering, the grouping, the search and how a
// skill goes into the draft are the shared rules in the timeline package
// (`chatSkills.ts`), which the phone runs too.

import React, { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type JSX } from 'react'

import {
  chatSkillOffered,
  chatSkillPlugin,
  chatSkillShortName,
  chatSkillsCard,
  readChatSkillUses,
  rememberChatSkillUse,
  type ChatSkill,
  type ChatSkillUse,
} from '../../../../../../packages/conversation-timeline/src/public'
import type { ConversationCommand } from '../../../../../shared/conversation/commands'
import type { SkillPluginArtwork, WorkspaceSkill } from '../../../../../shared/electron-api'
import {
  LOCAL_SKILL_SOURCE_ID_PREFIX,
  OFFICIAL_PLUGINS_SKILL_SOURCE_ID,
  OFFICIAL_PLUGINS_SKILL_SOURCE_NAME,
  STUDIO_SKILL_SOURCE_ID,
  STUDIO_SKILL_SOURCE_NAME,
  localSourceFolderName,
} from '../../../../../shared/skills'
import { skillRepoLabel } from '../../../../../shared/skill-repo'
import { copy } from '../../../../../shared/copy'
import { ChatPill, ChatPillCard, ChatToolButton, Input, LinkButton, RowButton, SkillMark, Spinner, Tooltip } from '../../ui'

const words = copy.panels.agentChat.chatSkills

/** A skill the card lists, and how picking it reaches the message. */
export type ChatSkillEntry = ChatSkill & {
  key: string
  /** The text its CLI reads for it where that is not `/name` (`$name ` for a Codex skill). */
  insertText?: string
  /** Its plugin's glyph or picture, which its mark wears (`SkillMark`). */
  pluginArtwork?: SkillPluginArtwork
  /**
   * The app's own inventory entry, for a skill the CLI has not listed: picking
   * it attaches it to the next message rather than typing it.
   */
  attach?: WorkspaceSkill
}

/**
 * The source an inventory skill was installed from, by name, or undefined for
 * the person's own. Read off the skill alone, so the card needs no list of
 * sources: the app's two built-in sources by their names, a repository by its
 * `owner/name`, a folder by its last segment.
 */
export function skillSourceName(skill: Pick<WorkspaceSkill, 'source' | 'sourceId' | 'sourceRepo'>): string | undefined {
  if (skill.source === 'builtin' || skill.sourceId === STUDIO_SKILL_SOURCE_ID) return STUDIO_SKILL_SOURCE_NAME
  if (skill.sourceId === OFFICIAL_PLUGINS_SKILL_SOURCE_ID) return OFFICIAL_PLUGINS_SKILL_SOURCE_NAME
  if (skill.sourceRepo) return skillRepoLabel(skill.sourceRepo)
  const id = skill.sourceId ?? ''
  if (id.startsWith('github:')) return skillRepoLabel(id.slice('github:'.length))
  if (id.startsWith(LOCAL_SKILL_SOURCE_ID_PREFIX))
    return localSourceFolderName(id.slice(LOCAL_SKILL_SOURCE_ID_PREFIX.length))
  return undefined
}

/**
 * What the card lists: the skills the CLI reported, each labelled with the
 * source the app installed it from where the inventory knows; then the
 * inventory's installed skills the CLI has not listed. A skill waiting to be
 * installed is not one the chat can use yet, and is left to Add skills.
 */
export function chatSkillEntries(
  commands: readonly ConversationCommand[],
  inventory: readonly WorkspaceSkill[],
): ChatSkillEntry[] {
  const installed = inventory.filter((skill) => skill.installState !== 'available')
  const byName = new Map<string, WorkspaceSkill>()
  for (const skill of installed) {
    byName.set(skill.id.toLowerCase(), skill)
    byName.set(skill.name.toLowerCase(), skill)
  }
  const entries: ChatSkillEntry[] = []
  const listed = new Set<string>()
  for (const command of commands) {
    if (command.source !== 'skill' || !chatSkillOffered(command.name)) continue
    const key = command.name.toLowerCase()
    if (listed.has(key)) continue
    listed.add(key)
    const known = byName.get(key)
    const from = known ? skillSourceName(known) : undefined
    // The machine the chat runs on puts the artwork on the command; a list
    // from a machine built before that has none, and the inventory's copy
    // of the same skill still knows it.
    const pluginArtwork = command.pluginArtwork ?? known?.pluginArtwork
    entries.push({
      key: `cli:${command.name}`,
      name: command.name,
      ...(command.description ? { description: command.description } : {}),
      ...(command.insertText !== undefined ? { insertText: command.insertText } : {}),
      ...(from ? { from } : {}),
      ...(pluginArtwork ? { pluginArtwork } : {}),
    })
  }
  // The bare names of what plugins bring (`plugin:name` as `name`), for a
  // skill the app's records name without its plugin.
  const pluginShort = new Set(
    commands
      .filter((command) => command.source === 'skill' && chatSkillPlugin(command.name))
      .map((command) => chatSkillShortName(command.name).toLowerCase()),
  )
  for (const skill of installed) {
    if (!chatSkillOffered(skill.name)) continue
    if (listed.has(skill.id.toLowerCase()) || listed.has(skill.name.toLowerCase())) continue
    if (
      skill.source === 'plugin' &&
      (pluginShort.has(skill.id.toLowerCase()) || pluginShort.has(skill.name.toLowerCase()))
    )
      continue
    listed.add(skill.id.toLowerCase())
    listed.add(skill.name.toLowerCase())
    const from = skillSourceName(skill)
    entries.push({
      key: `app:${skill.id}`,
      name: skill.name,
      ...(skill.description ? { description: skill.description } : {}),
      ...(from ? { from } : {}),
      ...(skill.pluginArtwork ? { pluginArtwork: skill.pluginArtwork } : {}),
      attach: skill,
    })
  }
  return entries
}

// ── The record of use, this machine's ──────────────────────────────────────
// Kept in the window's storage, best-effort like the recent schedules: blocked
// storage or a corrupt entry reads as nothing used yet, never as an error.

const USES_KEY = 'sprintengine.chatSkills.recentUses'
const usesListeners = new Set<() => void>()
let usesCache: ChatSkillUse[] | null = null

function readUses(): ChatSkillUse[] {
  if (usesCache) return usesCache
  try {
    const raw = window.localStorage.getItem(USES_KEY)
    usesCache = readChatSkillUses(raw ? JSON.parse(raw) : [])
  } catch {
    usesCache = []
  }
  return usesCache
}

/** A skill was used from this machine: the card's Recent leads with it. */
export function rememberSkillUse(name: string, at = Date.now()): void {
  usesCache = rememberChatSkillUse(readUses(), name, at)
  try {
    window.localStorage.setItem(USES_KEY, JSON.stringify(usesCache))
  } catch {
    // Storage refused: the skill went into the message either way; only Recent misses it.
  }
  for (const listener of usesListeners) listener()
}

function subscribeUses(listener: () => void): () => void {
  usesListeners.add(listener)
  return () => usesListeners.delete(listener)
}

/** The skills used from this machine, newest first. */
export function useSkillUses(): readonly ChatSkillUse[] {
  return useSyncExternalStore(subscribeUses, readUses, readUses)
}

/** Test seam: forget the record held in memory, so the next read goes to storage. */
export function resetSkillUsesCache(): void {
  usesCache = null
}

// ── The button ─────────────────────────────────────────────────────────────

/**
 * The Skills button beside the composer's "+": what the chat can use rather
 * than what it has going on, there whenever the chat has skills. Its card is
 * held by the chat view, since the "+" menu opens the same card.
 */
export type ChatSkillsPill = {
  /** How many skills the chat can use; null while that is not known yet (a chat on a paired machine, until asked). */
  count: number | null
  /** The names used most lately, for the tooltip. */
  recent: readonly string[]
  open: boolean
  cardId: string
  /** The button, where the card hands focus back as it closes. */
  pillRef?: React.Ref<HTMLButtonElement>
  onToggle: () => void
}

/** "Skills" and how many, in quiet grey, beside the composer's "+". */
export function SkillsComposerButton({ skills }: { skills: ChatSkillsPill }): JSX.Element {
  return (
    <Tooltip content={words.pillTip(skills.recent)} suppressed={skills.open}>
      <ChatToolButton
        ref={skills.pillRef}
        open={skills.open}
        aria-label={words.pill(skills.count)}
        aria-controls={skills.open ? skills.cardId : undefined}
        data-chat-skills-button=""
        glyph={<SkillsPillGlyph />}
        label={words.skills}
        count={skills.count ?? undefined}
        onClick={skills.onToggle}
      />
    </Tooltip>
  )
}

/** A four-pointed spark with a smaller one beside it: the Skills button's mark. */
export function SkillsPillGlyph({ className = 'icon-sm' }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M11 3.5l1.9 5.1 5.1 1.9-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </svg>
  )
}

// ── The card ───────────────────────────────────────────────────────────────

/** A mark's side in the card's rows, and on a recent chip. */
const ROW_MARK = 28
const CHIP_MARK = 18

export type ChatSkillsCardProps = {
  id?: string
  skills: readonly ChatSkillEntry[]
  /** The CLI's list is being read and nothing is known yet. */
  loading: boolean
  /** Why the CLI's list could not be read, when it could not. */
  error?: string | null
  onPick: (skill: ChatSkillEntry) => void
  /** Closes the card; `focusBack` hands focus to what opened it. */
  onClose: (focusBack: boolean) => void
  /** Opens the Extensions page at its skills, where more are added. Absent for a chat on another machine. */
  onAddSkills?: () => void
  /** Opens the chat's MCP servers, where the "+" menu's row used to lead. Absent where it lists none. */
  onMcpServers?: () => void
  className?: string
}

/**
 * The card: a search field, the skills used lately as chips, then every skill
 * by where it comes from, two to a line where the card is wide enough. Arrows
 * move through the rows from the field, Enter picks, Esc closes.
 */
export function ChatSkillsCard({
  id,
  skills,
  loading,
  error,
  onPick,
  onClose,
  onAddSkills,
  onMcpServers,
  className,
}: ChatSkillsCardProps): JSX.Element {
  const uses = useSkillUses()
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const [query, setQuery] = useState('')
  const [highlight, setHighlight] = useState(0)
  // The highlight shows once the person types or moves with the arrows: until
  // then nothing is singled out, and a click is the way in.
  const [keyed, setKeyed] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const card = useMemo(() => chatSkillsCard(skills, uses, query), [skills, uses, query])
  const flat = useMemo(() => card.groups.flatMap((group) => group.skills), [card.groups])
  const active = flat.length && (keyed || query.trim()) ? Math.min(highlight, flat.length - 1) : -1
  const optionId = (index: number) => `${listId}-skill-${index}`
  useEffect(() => setHighlight(0), [query])
  const rootRef = useRef<HTMLDivElement>(null)
  // Focus goes to the search as the card opens; a press anywhere but the card,
  // the pill that toggles it, or a surface the card opened closes it.
  useEffect(() => {
    inputRef.current?.focus()
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (rootRef.current?.contains(target)) return
      if (target instanceof Element && target.closest('[data-chat-pill="skills"],[role="dialog"],[role="tooltip"]'))
        return
      onCloseRef.current(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])
  useEffect(() => {
    if (active < 0) return
    listRef.current?.querySelector(`[data-skill-index="${active}"]`)?.scrollIntoView?.({ block: 'nearest' })
  }, [active])

  const ownTitle = words.yourSkills
  const empty = flat.length === 0
  return (
    <div ref={rootRef} className="relative" data-chat-skills-root="">
      <ChatPillCard
        id={id}
        ariaLabel={words.cardLabel}
        title={words.skills}
        search={
          <Input
            ref={inputRef}
            size="sm"
            role="combobox"
            aria-label={words.search(skills.length)}
            aria-expanded
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? optionId(active) : undefined}
            placeholder={words.search(skills.length)}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && flat.length) {
                event.preventDefault()
                const delta = event.key === 'ArrowDown' ? 1 : -1
                setKeyed(true)
                setHighlight(
                  active < 0 ? (delta > 0 ? 0 : flat.length - 1) : (active + delta + flat.length) % flat.length,
                )
              } else if (event.key === 'Enter' && active >= 0) {
                event.preventDefault()
                onPick(flat[active])
              }
            }}
            data-chat-skills-search=""
          />
        }
        extra={
          <>
            {onMcpServers ? (
              <LinkButton ink="quiet" onClick={onMcpServers} className="shrink-0 text-meta">
                {words.mcpServers}
              </LinkButton>
            ) : null}
            {onAddSkills ? (
              <LinkButton ink="quiet" onClick={onAddSkills} className="shrink-0 text-meta">
                {words.addSkills}
              </LinkButton>
            ) : null}
          </>
        }
        closeLabel={words.close}
        onClose={() => onClose(true)}
        className={className}
      >
        <div ref={listRef} className="flex flex-col" data-chat-skills-card="">
          {card.recent.length > 0 ? (
            <section aria-label={words.recent} className="pb-1 pt-1.5">
              <div className="flex flex-wrap gap-1.5 px-2">
                {card.recent.map((skill) => (
                  <Tooltip key={skill.key} content={skill.description ?? skill.name}>
                    <ChatPill
                      hue="skills"
                      aria-expanded={undefined}
                      glyph={<SkillMark name={skill.name} pluginArtwork={skill.pluginArtwork} size={CHIP_MARK} />}
                      onClick={() => onPick(skill)}
                      data-chat-skill-recent={skill.name}
                      className="!pl-1"
                    >
                      {chatSkillShortName(skill.name)}
                    </ChatPill>
                  </Tooltip>
                ))}
              </div>
            </section>
          ) : null}
          {loading && empty ? (
            <p role="status" className="flex items-center gap-2 px-2 py-2 text-meta text-[color:var(--text-muted)]">
              <Spinner />
              {words.reading}
            </p>
          ) : null}
          {error && empty ? (
            <p role="status" className="px-2 py-2 text-meta text-[color:var(--tone-error)]">
              {words.couldNotRead(error)}
            </p>
          ) : null}
          {!loading && !error && empty ? (
            <p role="status" className="px-2 py-2 text-meta text-[color:var(--text-muted)]">
              {query.trim() ? words.noMatch(query.trim()) : words.none}
            </p>
          ) : null}
          <div id={listId} role="listbox" aria-label={words.cardLabel} className="flex flex-col">
            {card.groups.map((group) => {
              const title = group.title ?? ownTitle
              return (
                <div
                  key={group.key}
                  role="group"
                  aria-label={title}
                  className={card.groups.length > 1 ? undefined : 'pt-1.5'}
                >
                  {/* A group's name tells a plugin's skills from your own; one group alone needs none. */}
                  {card.groups.length > 1 ? (
                    <div className="px-2 pb-0.5 pt-1.5 text-micro text-[color:var(--text-subtle)]">{title}</div>
                  ) : null}
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-x-1">
                    {group.skills.map((skill) => {
                      const index = flat.indexOf(skill)
                      return (
                        <RowButton
                          key={skill.key}
                          id={optionId(index)}
                          density="row"
                          role="option"
                          aria-selected={index === active}
                          tabIndex={-1}
                          selected={index === active}
                          data-skill-index={index}
                          data-chat-skill={skill.name}
                          onMouseMove={() => setHighlight(index)}
                          onClick={() => onPick(skill)}
                          className="min-w-0"
                        >
                          <SkillMark name={skill.name} pluginArtwork={skill.pluginArtwork} size={ROW_MARK} />
                          <span className="flex min-w-0 flex-1 flex-col text-left">
                            <span className="truncate text-[color:var(--text-strong)]">
                              {chatSkillShortName(skill.name)}
                            </span>
                            {skill.description ? (
                              <span className="truncate text-meta text-[color:var(--text-subtle)]">
                                {skill.description}
                              </span>
                            ) : null}
                          </span>
                        </RowButton>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </ChatPillCard>
    </div>
  )
}
