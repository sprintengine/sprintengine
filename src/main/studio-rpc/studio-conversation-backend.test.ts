import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test, vi } from 'vitest'

import { testChatDatabase } from '../../../tests/studio-database'
import { createConversationGatewayHost } from '../../server/core/conversation-host'

import type { ConversationSessionSummary } from '../../shared/conversation-runtime'
import { createTailnetFileUploads } from '../automation/tailnet/tailnet-file-uploads'
import { ConversationRuntime } from '../conversation-runtime'
import { createMockConversationProvider } from '../providers/mock-conversation-provider'
import { createStudioConversationBackend } from './studio-conversation-backend'

const key = { workspaceRoot: '/Users/dev/app', workspaceId: 'ws-1', agentId: 'agent-1' }
const session = (extra: Partial<ConversationSessionSummary> = {}): ConversationSessionSummary => ({
  sessionId: 's-1',
  workspaceId: 'ws-1',
  agentId: 'agent-1',
  providerId: 'claude-agent',
  modelId: 'default',
  status: 'ready',
  createdAt: 1,
  updatedAt: 1,
  permissionPreset: 'manual',
  ...extra,
})

function backend(sessions: ConversationSessionSummary[]) {
  return createStudioConversationBackend({
    host: {} as never,
    launch: async () => ({ ok: false, code: 'unused', message: 'unused' }),
    listSessions: () => ({ ok: true, sessions }),
    stopSession: async () => ({ ok: true, session: session({ status: 'stopped' }) }),
    getWorkspaceAgents: () => [],
  })
}

test("a command's limit reaches the conversation host, which holds the command to it as it runs", async () => {
  const asked: unknown[] = []
  const carried = createStudioConversationBackend({
    host: {
      command: async (...args: unknown[]) => {
        asked.push(args)
        return { ok: true }
      },
    } as never,
    launch: async () => ({ ok: false, code: 'unused', message: 'unused' }),
    listSessions: () => ({ ok: true, sessions: [] }),
    stopSession: async () => ({ ok: true, session: session() }),
    getWorkspaceAgents: () => [],
  })
  await carried.command(key, 'client-1', 'client:client-1:c1', { kind: 'send', message: 'go' }, 'print', 'auto')
  await carried.command(key, 'owner', 'owner:c2', { kind: 'send', message: 'go' }, 'print')
  assert.deepEqual(asked, [
    [key, 'client-1', 'client:client-1:c1', { kind: 'send', message: 'go' }, 'print', { limit: 'auto' }],
    [key, 'owner', 'owner:c2', { kind: 'send', message: 'go' }, 'print', undefined],
  ])
})

test('replies are redacted as the tailnet lane redacts them', () => {
  assert.deepEqual(backend([]).redact({ headers: { authorization: 'Bearer x' }, usage: { inputTokens: 4 } }), {
    headers: { authorization: '[redacted]' },
    usage: { inputTokens: 4 },
  })
})

test('a create carries New chat’s options to the launch service, and "No project" gets a folder of its own', async () => {
  const launched: unknown[] = []
  const made: Array<string | null> = []
  const create = createStudioConversationBackend({
    host: {} as never,
    launch: async (request) => {
      launched.push(request)
      return { ok: false, code: 'stop_here', message: 'stop here' }
    },
    listSessions: () => ({ ok: true, sessions: [] }),
    stopSession: async () => ({ ok: true, session: session() }),
    getWorkspaceAgents: () => [],
    makeProjectlessFolder: async (prompt) => {
      made.push(prompt)
      return '/Users/dev/No project/fix-it-abc123'
    },
  }).create
  await create(
    { workspaceId: 'ws-1', newChat: true, worktree: true, worktreeName: 'fix', effort: 'high', prompt: 'fix it' },
    'launch-1',
    { kind: 'person' },
  )
  await create({ workspaceId: 'ws-1', newChat: true, inWorktree: '/Users/dev/app-wt' }, 'launch-2', { kind: 'person' })
  await create({ noProject: true, prompt: 'fix it' }, 'launch-3', { kind: 'person' })
  await create({ workspaceId: 'ws-1', newChat: true, mode: 'plan' }, 'launch-4', { kind: 'person' })
  assert.deepEqual(launched, [
    {
      workspaceId: 'ws-1',
      newChat: true,
      newWorktree: true,
      worktreeName: 'fix',
      reasoningEffort: 'high',
      prompt: 'fix it',
      launchCommandId: 'launch-1',
      startedBy: { kind: 'person' },
    },
    {
      workspaceId: 'ws-1',
      newChat: true,
      existingWorktreePath: '/Users/dev/app-wt',
      launchCommandId: 'launch-2',
      startedBy: { kind: 'person' },
    },
    {
      newChatIn: { folderPath: '/Users/dev/No project/fix-it-abc123' },
      prompt: 'fix it',
      launchCommandId: 'launch-3',
      startedBy: { kind: 'person' },
    },
    // The mode every turn runs in, which the launch holds on the chat.
    {
      workspaceId: 'ws-1',
      newChat: true,
      mode: 'plan',
      launchCommandId: 'launch-4',
      startedBy: { kind: 'person' },
    },
  ])
  assert.deepEqual(made, ['fix it'])
})

test('a create in a folder there starts a new chat of its own in it, when the folder is there', async () => {
  const root = mkdtempSync(join(tmpdir(), 'folder-create-'))
  try {
    const launched: unknown[] = []
    const create = createStudioConversationBackend({
      host: {} as never,
      launch: async (request) => {
        launched.push(request)
        return { ok: false, code: 'stop_here', message: 'stop here' }
      },
      listSessions: () => ({ ok: true, sessions: [] }),
      stopSession: async () => ({ ok: true, session: session() }),
      getWorkspaceAgents: () => [],
    }).create
    await create({ folder: root, worktree: true, worktreeName: 'fix', prompt: 'fix it' }, 'launch-1', {
      kind: 'person',
    })
    assert.deepEqual(launched, [
      {
        newChatIn: { folderPath: root },
        newChat: true,
        newWorktree: true,
        worktreeName: 'fix',
        prompt: 'fix it',
        launchCommandId: 'launch-1',
        startedBy: { kind: 'person' },
      },
    ])
    // A folder that is not there is said, and nothing is launched.
    const missing = await create({ folder: join(root, 'gone') }, 'launch-2', { kind: 'person' })
    assert.equal(missing.ok, false)
    assert.equal(!missing.ok && missing.code, 'folder_missing')
    const file = join(root, 'a-file')
    writeFileSync(file, '')
    assert.equal((await create({ folder: file }, 'launch-3', { kind: 'person' })).ok, false)
    assert.equal(launched.length, 1)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('a "No project" create the launch refuses leaves no empty folder behind', async () => {
  const root = mkdtempSync(join(tmpdir(), 'projectless-'))
  try {
    const folder = join(root, 'fix-it-abc123')
    const outcome = await createStudioConversationBackend({
      host: {} as never,
      launch: async () => ({ ok: false, code: 'unknown_cli', message: 'no such CLI' }),
      listSessions: () => ({ ok: true, sessions: [] }),
      stopSession: async () => ({ ok: true, session: session() }),
      getWorkspaceAgents: () => [],
      makeProjectlessFolder: async () => {
        mkdirSync(folder)
        return folder
      },
    }).create({ noProject: true, prompt: 'fix it' }, 'launch-1', { kind: 'person' })
    assert.equal(outcome.ok, false)
    assert.equal(existsSync(folder), false)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('a keyed send’s uploads are staged with the host under the client, for the chat', async () => {
  const root = mkdtempSync(join(tmpdir(), 'studio-backend-uploads-'))
  try {
    const registered: Array<Record<string, unknown>> = []
    const staged = createStudioConversationBackend({
      host: {
        list: async () => [
          { workspaceId: 'ws-1', agentId: 'agent-1', sessionId: 's-1', capabilities: { images: true } },
          { workspaceId: 'ws-1', agentId: 'words-only', sessionId: 's-2', capabilities: { images: false } },
        ],
        registerUpload: (input: Record<string, unknown>) => {
          registered.push(input)
          return `id-${registered.length}`
        },
      } as never,
      launch: async () => ({ ok: false, code: 'unused', message: 'unused' }),
      listSessions: () => ({ ok: true, sessions: [] }),
      stopSession: async () => ({ ok: true, session: session({ status: 'stopped' }) }),
      getWorkspaceAgents: () => [],
      fileUploads: createTailnetFileUploads({ root }),
    }).followed!.stageUploads!
    const made = await staged(key, 'client:phone', [
      { purpose: 'picture', mediaType: 'image/png', name: 'shot.png', bytes: Buffer.from('png') },
      { purpose: 'attachment', mediaType: 'text/plain', name: 'notes.txt', bytes: Buffer.from('notes') },
    ])
    assert.deepEqual(made, { ok: true, ids: ['id-1', 'id-2'] })
    assert.deepEqual(
      registered.map(({ deviceId, workspaceId, agentId, name, kind, bytes }) => ({
        deviceId,
        workspaceId,
        agentId,
        name,
        kind,
        bytes,
      })),
      [
        {
          deviceId: 'client:phone',
          workspaceId: 'ws-1',
          agentId: 'agent-1',
          name: 'shot.png',
          kind: undefined,
          bytes: 3,
        },
        {
          deviceId: 'client:phone',
          workspaceId: 'ws-1',
          agentId: 'agent-1',
          name: 'notes.txt',
          kind: 'file',
          bytes: 5,
        },
      ],
    )
    // The file is kept under Studio's store, the picture where the host reads it into the turn.
    assert.ok(String(registered[1]!.path).startsWith(root))
    assert.ok(existsSync(String(registered[0]!.path)))
    // A chat whose agent reads no pictures takes none, and nothing is left registered.
    const refused = await staged({ ...key, agentId: 'words-only' }, 'client:phone', [
      { purpose: 'picture', mediaType: 'image/png', bytes: Buffer.from('png') },
    ])
    assert.equal(refused.ok, false)
    assert.equal(registered.length, 2)
    const unknown = await staged({ ...key, agentId: 'gone' }, 'client:phone', [
      { purpose: 'picture', mediaType: 'image/png', bytes: Buffer.from('png') },
    ])
    assert.deepEqual(unknown.ok ? null : unknown.code, 'not_found')
    for (const entry of registered) (entry.dispose as () => void)()
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('a chat’s picture is read through the host’s record of it', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'studio-backend-picture-'))
  try {
    // A PNG's signature is what makes it one.
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3])
    writeFileSync(join(folder, 'step.png'), png)
    const read = createStudioConversationBackend({
      host: {
        toolImagePath: async (_key: unknown, toolUseId: string) =>
          toolUseId === 'tool-1' ? { ok: true, path: join(folder, 'step.png') } : { ok: false, code: 'unknown_image' },
        sentImage: async (_key: unknown, ref: string) =>
          ref === 'ref-1'
            ? { ok: true, mediaType: 'image/jpeg', bytes: Buffer.from('jpeg') }
            : { ok: false, code: 'unknown_image' },
      } as never,
      launch: async () => ({ ok: false, code: 'unused', message: 'unused' }),
      listSessions: () => ({ ok: true, sessions: [] }),
      stopSession: async () => ({ ok: true, session: session({ status: 'stopped' }) }),
      getWorkspaceAgents: () => [],
    }).followed!.picture!
    const step = await read(key, { toolUseId: 'tool-1' })
    assert.deepEqual(step.ok && { mediaType: step.mediaType, bytes: [...step.bytes] }, {
      mediaType: 'image/png',
      bytes: [...png],
    })
    const sent = await read(key, { attachment: 'ref-1' })
    assert.equal(sent.ok && sent.mediaType, 'image/jpeg')
    assert.equal((await read(key, { toolUseId: 'tool-2' })).ok, false)
    assert.equal((await read(key, { attachment: 'ref-2' })).ok, false)
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
})

// A chat this Studio has no session for in memory: one it has not run since
// the app started, or one whose session was stopped. The conversation host
// lists it with no `sessionId`, but a send resumes it, so a picture sent with
// that send must be taken rather than refused.
for (const rest of ['restarted', 'stopped'] as const)
  test(`a picture sent to a chat that has history but no live session (${rest}) is taken, and the send carries it`, async () => {
    const workspaceRoot = mkdtempSync(join(tmpdir(), 'studio-backend-resting-'))
    const chat = { workspaceRoot, workspaceId: 'workspace', agentId: 'agent' }
    const adapter = createMockConversationProvider()
    const runtimeOn = () =>
      new ConversationRuntime({ database: testChatDatabase(), adapters: [adapter], getProviderById: () => undefined })
    let runtime = runtimeOn()
    try {
      const started = await runtime.startSession({
        ...chat,
        providerId: adapter.id,
        modelId: adapter.listModels()[0],
        permissionPreset: 'bypass',
      })
      assert.ok(started.ok)
      await runtime.sendTurn({ sessionId: started.session.sessionId, message: '/tools' })
      if (rest === 'stopped') await runtime.stopSession({ sessionId: started.session.sessionId })
      else {
        // The transcript stays on disk; the sessions in memory go with the app.
        await runtime.shutdown()
        runtime = runtimeOn()
      }
      const host = createConversationGatewayHost(
        runtime,
        (id) => (id === chat.workspaceId ? workspaceRoot : null),
        () => [{ workspaceRoot, workspaceId: chat.workspaceId }],
      )
      const listed = (await host.list()).find((thread) => thread.agentId === chat.agentId)
      assert.equal(listed?.sessionId, undefined, 'the chat is listed at rest, with no session')
      const stage = createStudioConversationBackend({
        host,
        launch: async () => ({ ok: false, code: 'unused', message: 'unused' }),
        listSessions: () => ({ ok: true, sessions: [] }),
        stopSession: async () => ({ ok: true, session: session({ status: 'stopped' }) }),
        getWorkspaceAgents: () => [],
      }).followed!.stageUploads!
      const made = await stage(chat, 'client:phone', [
        { purpose: 'picture', mediaType: 'image/png', name: 'shot.png', bytes: Buffer.from('png') },
      ])
      assert.ok(made.ok, made.ok ? '' : made.message)
      const send = vi.spyOn(runtime, 'sendTurn')
      const sent = await host.command(chat, 'client:phone', 'with-picture', {
        kind: 'send',
        message: 'look',
        uploadIds: made.ids,
      })
      assert.equal(sent.ok, true, sent.ok ? '' : (sent.message ?? ''))
      assert.equal(send.mock.calls.length, 1)
      assert.notEqual(send.mock.calls[0]![0].sessionId, started.session.sessionId, 'sent on the resumed session')
      assert.equal(send.mock.calls[0]![0].attachments?.[0]?.dataBase64, Buffer.from('png').toString('base64'))
    } finally {
      await runtime.shutdown()
      rmSync(workspaceRoot, { recursive: true, force: true })
    }
  })
