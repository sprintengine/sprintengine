const assert = require("node:assert/strict");
const { test } = require("node:test");
const {
  nextMcpRead,
  phoneMcpPill,
  readPhoneMcpServers,
} = require("../../../.mobile-test-build/mobile/src/features/conversations/chatMcpLogic.js");
const { phonePillRow } = require("../../../.mobile-test-build/mobile/src/features/conversations/chatPillsLogic.js");
const { createTailnetWorkspacesApi } = require("../../../.mobile-test-build/mobile/src/api/tailnetWorkspaces.js");
const { fakeDesktopStudio } = require("../../../.mobile-test-build/mobile/src/__verify__/fakeDesktopStudio.js");
const { closeDesktopStudios } = require("../../../.mobile-test-build/mobile/src/api/desktopStudio.js");

const answer = {
  workspaceId: "ws-1",
  skills: [],
  servers: [
    { id: "postgres", status: "failed", error: "Connection refused\non port 5432." },
    { id: "figma", status: "needs-auth" },
    {
      id: "plugin:github:github",
      status: "connected",
      toolCount: 3,
      plugin: "github@curated",
      tools: [
        { name: "get_pull_request", description: "Read a pull request,\nits checks", readOnly: true },
        { name: "merge_pull_request", description: "Merge it", destructive: true },
        { name: "", description: "no name" },
      ],
    },
    { id: "plugin:github:github", status: "failed" },
    { id: "", status: "connected" },
    { id: "odd", status: "ready", toolCount: -1, tools: "not a list" },
  ],
};

test("the desktop's answer is read fail-soft, each tool's words cut to one line", () => {
  const servers = readPhoneMcpServers(answer);
  assert.deepEqual(
    servers.map((server) => server.id),
    ["postgres", "figma", "plugin:github:github", "odd"],
  );
  assert.equal(servers[0].error, "Connection refused on port 5432.");
  assert.deepEqual(servers[2].tools, [
    { name: "get_pull_request", description: "Read a pull request, its checks", readOnly: true },
    { name: "merge_pull_request", description: "Merge it", destructive: true },
  ]);
  assert.equal(servers[2].plugin, "github@curated");
  // A state the phone does not know is no state, and a list that is not one is no list.
  assert.deepEqual(servers[3], { id: "odd" });
  assert.deepEqual(readPhoneMcpServers(null), []);
  assert.deepEqual(readPhoneMcpServers({ servers: "x" }), []);
});

test("the button counts only the connected servers, shows once a read names any, and warns for one that needs the person", () => {
  assert.equal(phoneMcpPill({ state: "idle" }, true), null);
  assert.equal(phoneMcpPill({ state: "ready", servers: [] }, true), null);
  const servers = readPhoneMcpServers(answer);
  // One failed and one waits on a sign-in: neither is counted, but both need the person.
  assert.deepEqual(phoneMcpPill({ state: "ready", servers }, true), { connected: 1, total: 4, known: true, needing: 2 });
  // An agent that never says how its servers connected, and servers no chat has reported yet, are not counted,
  // and what was never reported cannot be said to need attention.
  assert.equal(phoneMcpPill({ state: "ready", servers }, false).known, false);
  assert.equal(phoneMcpPill({ state: "ready", servers }, false).needing, 0);
  assert.equal(phoneMcpPill({ state: "ready", servers: [{ id: "linear" }] }, true).known, false);
  // MCP is a button beside the "+", not a pill: it does not draw the row.
  assert.equal(phonePillRow({ order: [] }, { knowledge: null }).draws, false);
});

test("a read that fails keeps what the last one said", () => {
  const ready = { state: "ready", servers: [{ id: "playwright", status: "connected" }] };
  assert.equal(nextMcpRead(ready, { ok: false, message: "offline" }), ready);
  assert.deepEqual(nextMcpRead({ state: "loading" }, { ok: false, message: "offline" }), {
    state: "failed",
    message: "offline",
  });
  assert.deepEqual(nextMcpRead({ state: "loading" }, { ok: true, data: [] }), { state: "ready", servers: [] });
});

test("the phone reads a chat's servers where it runs on the desktop: the read names the chat", async () => {
  // A chat may run in a worktree apart from its workspace's folder, and the
  // desktop's CLI reports its servers under that worktree, so the read carries
  // the chat's id and the desktop answers for where the chat runs.
  const desktop = fakeDesktopStudio({
    answer: (method, params) =>
      method === "workspaces.extensions"
        ? {
            workspaceId: params.workspaceId,
            skills: [],
            servers: params.agentId === "agent-wt" ? [{ id: "linear", status: "connected", toolCount: 2 }] : [],
          }
        : { error: { code: "unknown_method", message: "?" } },
  });
  try {
    const api = createTailnetWorkspacesApi(
      { baseUrl: "http://mac-mini.tail1234.ts.net:8471", deviceToken: "mctn_test" },
      { fetchImpl: desktop.fetchImpl, WebSocket: desktop.WebSocket },
    );
    const read = await api.readMcpServers("ws-1", "claude-code", "agent-wt");
    assert.deepEqual(read.ok && read.data.map((server) => server.id), ["linear"]);
    assert.deepEqual(
      desktop.requests.filter((request) => request.method === "workspaces.extensions").map((request) => request.params),
      [{ workspaceId: "ws-1", cli: "claude-code", agentId: "agent-wt" }],
    );
  } finally {
    closeDesktopStudios();
  }
});
