// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import type { ConversationCommand } from '../../../../../shared/conversation/commands'
import type { WorkspaceSkill } from '../../../../../shared/electron-api'
import { STUDIO_SKILL_SOURCE_ID } from '../../../../../shared/skills'
import { ChatPillsRow, useChatPillFacts, type ChatPillsInput } from './chatPills'
import {
  ChatSkillsCard,
  chatSkillEntries,
  rememberSkillUse,
  resetSkillUsesCache,
  skillSourceName,
  SkillsComposerButton,
  type ChatSkillEntry,
  type ChatSkillsPill,
} from './chatSkills'

let root: Root
let host: HTMLDivElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.localStorage.clear()
  resetSkillUsesCache()
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const commands: ConversationCommand[] = [
  { name: 'compact', source: 'cli', description: 'Summarise the conversation' },
  { name: 'run', source: 'skill', description: 'Launch the app and see the change working' },
  { name: 'github:file-pr', source: 'skill', description: 'Open a pull request that leads with the problem' },
  { name: 'github:babysit-pr', source: 'skill', description: 'Watch CI until it is merged' },
  { name: 'backlog', source: 'skill', description: 'Work the backlog' },
  { name: 'deploy', source: 'custom' },
]

function inventorySkill(overrides: Partial<WorkspaceSkill>): WorkspaceSkill {
  return { id: 'x', name: 'x', source: 'custom', harnesses: [], installState: 'installed', ...overrides }
}

const inventory: WorkspaceSkill[] = [
  inventorySkill({ id: 'backlog', name: 'backlog', source: 'builtin' }),
  inventorySkill({
    id: 'dataviz',
    name: 'dataviz',
    description: 'Charts in both themes',
    sourceId: 'github:acme/skills',
  }),
  inventorySkill({ id: 'not-yet', name: 'not-yet', installState: 'available' }),
]

test('the card lists the CLI’s skills, labelled where the app installed them, and the app’s skills the CLI has not listed', () => {
  const entries = chatSkillEntries(commands, inventory)
  expect(entries.map((entry) => [entry.name, entry.from ?? null, Boolean(entry.attach)])).toEqual([
    ['run', null, false],
    ['github:file-pr', null, false],
    ['github:babysit-pr', null, false],
    ['backlog', 'BuildDog', false],
    ['dataviz', 'acme/skills', true],
  ])
})

test('a plugin skill the app knows by its bare name is listed once, as the CLI lists it', () => {
  const entries = chatSkillEntries(
    [{ name: 'github:file-pr', source: 'skill' }],
    [
      inventorySkill({ id: 'file-pr', name: 'file-pr', source: 'plugin', sourceId: 'github:acme/plugins' }),
      inventorySkill({ id: 'run', name: 'run', source: 'custom' }),
    ],
  )
  expect(entries.map((entry) => entry.name)).toEqual(['github:file-pr', 'run'])
})

test("a skill carries its plugin's artwork from the CLI's list, else from the app's own copy of it", () => {
  const entries = chatSkillEntries(
    [
      { name: 'telegram:send', source: 'skill', pluginArtwork: { icon: '🛰️' } },
      // A list from a machine built before the artwork: the inventory knows it.
      { name: 'ship', source: 'skill' },
    ],
    [
      inventorySkill({
        id: 'ship',
        name: 'ship',
        sourceId: 'github:acme/plugins',
        pluginArtwork: { logo: 'https://example.com/d.png' },
      }),
      inventorySkill({ id: 'notify', name: 'notify', sourceId: 'github:acme/plugins', pluginArtwork: { icon: '🔔' } }),
      inventorySkill({ id: 'notes', name: 'notes' }),
    ],
  )
  expect(entries.map((entry) => [entry.name, entry.pluginArtwork ?? null])).toEqual([
    ['telegram:send', { icon: '🛰️' }],
    ['ship', { logo: 'https://example.com/d.png' }],
    ['notify', { icon: '🔔' }],
    ['notes', null],
  ])
})

test('dotted folders a CLI lists beside its skills are left out', () => {
  expect(chatSkillEntries([{ name: '.system', source: 'skill' }], []).map((entry) => entry.name)).toEqual([])
})

test('a skill’s source is named off the skill alone', () => {
  expect(skillSourceName({ source: 'plugin', sourceId: STUDIO_SKILL_SOURCE_ID })).toBe('BuildDog')
  expect(skillSourceName({ source: 'plugin', sourceRepo: 'acme/skills' })).toBe('acme/skills')
  expect(skillSourceName({ source: 'plugin', sourceId: 'local:/Users/dev/my-skills' })).toBe('my-skills')
  expect(skillSourceName({ source: 'custom' })).toBeUndefined()
})

const card = () => host.querySelector<HTMLElement>('[data-chat-pill-card]')
const search = () => host.querySelector<HTMLInputElement>('[data-chat-skills-search]')!
const rows = () =>
  Array.from(host.querySelectorAll<HTMLElement>('[data-chat-skill]')).map((row) => row.dataset.chatSkill)
const headings = () =>
  Array.from(host.querySelectorAll<HTMLElement>('[role="group"]')).map((group) => group.getAttribute('aria-label'))

function type(value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  act(() => {
    setter.call(search(), value)
    search().dispatchEvent(new Event('input', { bubbles: true }))
  })
}

function key(name: string) {
  act(() => {
    search().dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true }))
  })
}

function renderCard(props: Partial<React.ComponentProps<typeof ChatSkillsCard>> = {}) {
  const onPick = vi.fn<(skill: ChatSkillEntry) => void>()
  const onClose = vi.fn()
  act(() =>
    root.render(
      <ChatSkillsCard
        skills={chatSkillEntries(commands, inventory)}
        loading={false}
        onPick={onPick}
        onClose={onClose}
        onAddSkills={() => undefined}
        {...props}
      />,
    ),
  )
  return { onPick, onClose }
}

test('every skill shows grouped by where it comes from, the person’s own first, with no typing', () => {
  renderCard()
  expect(card()).not.toBeNull()
  // A long list with a search: it keeps the conversation's width.
  expect(card()!.dataset.chatPillCard).toBe('')
  expect(headings()).toEqual(['Your skills', 'acme/skills', 'BuildDog', 'github'])
  expect(rows()).toEqual(['run', 'dataviz', 'backlog', 'github:babysit-pr', 'github:file-pr'])
  // The plugin's group names the plugin, so its rows show the skill's own name.
  expect(host.querySelector('[data-chat-skill="github:file-pr"]')?.textContent).toContain('file-pr')
  expect(host.querySelector('[data-chat-skill="github:file-pr"]')?.textContent).not.toContain('github:')
  expect(document.activeElement).toBe(search())
  // Nothing is singled out until the person types or uses the arrows.
  expect(host.querySelector('[aria-selected="true"]')).toBeNull()
  key('ArrowDown')
  expect(host.querySelector('[aria-selected="true"]')?.getAttribute('data-chat-skill')).toBe('run')
})

test("a plugin's skill wears its plugin's mark in the list and in the recent chips", () => {
  rememberSkillUse('telegram:send', 3)
  renderCard({
    skills: chatSkillEntries(
      [{ name: 'telegram:send', source: 'skill', pluginArtwork: { icon: '🛰️' } }, ...commands],
      inventory,
    ),
  })
  const row = host.querySelector('[data-chat-skill="telegram:send"]')!
  expect(row.querySelector('[data-skill-glyph]')).toBeNull()
  expect(row.textContent).toContain('🛰️')
  const chip = host.querySelector('[data-chat-skill-recent="telegram:send"]')!
  expect(chip.querySelector('[data-skill-glyph]')).toBeNull()
  expect(chip.textContent).toContain('🛰️')
  // A skill with no plugin artwork keeps the glyph its name picks.
  expect(host.querySelector('[data-chat-skill="run"] [data-skill-glyph]')).not.toBeNull()
})

test('the skills used lately on this machine lead, as chips, and drop away while searching', () => {
  rememberSkillUse('run', 1)
  rememberSkillUse('github:file-pr', 2)
  rememberSkillUse('gone-now', 3)
  renderCard()
  const chips = Array.from(host.querySelectorAll<HTMLElement>('[data-chat-skill-recent]')).map(
    (chip) => chip.dataset.chatSkillRecent,
  )
  expect(chips).toEqual(['github:file-pr', 'run'])
  type('pr')
  expect(host.querySelector('[data-chat-skill-recent]')).toBeNull()
})

test('search matches names and descriptions, and says so when nothing matches', () => {
  const { onPick } = renderCard()
  type('charts')
  expect(rows()).toEqual(['dataviz'])
  type('PR')
  expect(rows()).toEqual(['github:babysit-pr', 'github:file-pr'])
  key('ArrowDown')
  key('Enter')
  expect(onPick).toHaveBeenCalledWith(expect.objectContaining({ name: 'github:file-pr' }))
  type('zzz')
  expect(rows()).toEqual([])
  expect(card()?.textContent).toContain('No skill matches “zzz”.')
})

test('clicking a skill picks it, and a chip does too', () => {
  rememberSkillUse('run', 1)
  const { onPick } = renderCard()
  act(() => host.querySelector<HTMLElement>('[data-chat-skill="backlog"]')!.click())
  expect(onPick).toHaveBeenLastCalledWith(expect.objectContaining({ name: 'backlog' }))
  act(() => host.querySelector<HTMLElement>('[data-chat-skill-recent="run"]')!.click())
  expect(onPick).toHaveBeenLastCalledWith(expect.objectContaining({ name: 'run' }))
})

test('the card says it is reading, and that a chat has none, rather than showing nothing', () => {
  renderCard({ skills: [], loading: true })
  expect(card()?.textContent).toContain('Reading the skills this chat can use')
  renderCard({ skills: [], loading: false })
  expect(card()?.textContent).toContain('no skills yet')
})

test('Esc and a press outside close the card; the Skills pill itself does not', () => {
  const { onClose } = renderCard()
  act(() => {
    search().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  })
  expect(onClose).toHaveBeenLastCalledWith(true)
  const pill = document.createElement('button')
  pill.dataset.chatPill = 'skills'
  document.body.append(pill)
  onClose.mockClear()
  act(() => pill.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })))
  expect(onClose).not.toHaveBeenCalled()
  act(() => document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })))
  expect(onClose).toHaveBeenCalledWith(false)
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
}

function Row() {
  const facts = useChatPillFacts(QUIET)
  return <ChatPillsRow facts={facts} onHide={() => undefined} />
}

const skillsButton = () => host.querySelector<HTMLButtonElement>('[data-chat-skills-button]')

test('the Skills button beside the "+" is quiet grey, with the count, and clicking it toggles the card', () => {
  const onToggle = vi.fn()
  const skills: ChatSkillsPill = { count: 5, recent: ['run'], open: false, cardId: 'skills-card', onToggle }
  act(() => root.render(<SkillsComposerButton skills={skills} />))
  expect(skillsButton()!.getAttribute('aria-label')).toBe('Skills, 5 this chat can use')
  expect(skillsButton()!.textContent).toBe('Skills5')
  expect(skillsButton()!.className).toContain('text-[color:var(--text-muted)]')
  expect(skillsButton()!.getAttribute('aria-expanded')).toBe('false')
  act(() => skillsButton()!.click())
  expect(onToggle).toHaveBeenCalledTimes(1)
  act(() => root.render(<SkillsComposerButton skills={{ ...skills, open: true }} />))
  expect(skillsButton()!.getAttribute('aria-controls')).toBe('skills-card')
})

test('a count not known yet leaves the button without one', () => {
  act(() =>
    root.render(
      <SkillsComposerButton skills={{ count: null, recent: [], open: false, cardId: 'c', onToggle: () => undefined }} />,
    ),
  )
  expect(skillsButton()!.getAttribute('aria-label')).toBe('Skills')
  expect(skillsButton()!.textContent).toBe('Skills')
})

test('a quiet chat draws no row: Skills is not one of the pills', () => {
  act(() => root.render(<Row />))
  expect(host.querySelector('[data-chat-pills]')).toBeNull()
})
