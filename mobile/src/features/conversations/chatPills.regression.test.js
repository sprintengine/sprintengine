/* global __dirname */
const assert = require("node:assert/strict");
const path = require("node:path");
const test = require("node:test");

const buildRoot = path.resolve(__dirname, "../../../.mobile-test-build/mobile");
const { phonePillFacts } = require(path.join(buildRoot, "src/features/conversations/chatPillsLogic.js"));

const QUIET = {
  entries: [],
  activeTurn: false,
  goal: null,
  backgroundTasks: [],
  lanes: [],
  subagents: [],
  providerId: "claude-code",
  pullRequests: undefined,
  localServers: undefined,
  scheduledCount: 0,
};

const todo = {
  kind: "tool",
  id: "todo",
  turnId: "t1",
  name: "TodoWrite",
  toolKind: "todo",
  status: "done",
  input: {
    todos: [
      { content: "Read the config", status: "completed" },
      { content: "Write the test", status: "in_progress" },
    ],
  },
};

test("a quiet chat has no pills", () => {
  assert.deepEqual(phonePillFacts(QUIET).order, []);
});

test("the phone shows the same pills the desktop does, in the same order", () => {
  const facts = phonePillFacts({
    ...QUIET,
    entries: [
      { kind: "user", id: "u1", text: "go" },
      { kind: "assistant", turnId: "t1", text: "", reasoning: "", status: "complete" },
      todo,
    ],
    lanes: [
      { id: "l1", turn: "t1", task: "Review", status: "running", startedAt: 1, messages: [] },
      { id: "l2", turn: "t1", task: "Nested", status: "running", parentId: "l1", startedAt: 1, messages: [] },
      { id: "l3", turn: "t1", task: "Finished", status: "done", startedAt: 1, messages: [] },
    ],
    subagents: [
      {
        agentId: "s1",
        title: "Second opinion",
        status: "working",
        providerId: "codex",
        readOnly: true,
        task: "",
        startedAt: 1,
      },
    ],
    pullRequests: [
      { number: 782, state: "merged", url: "u-782", title: "Old" },
      { number: 783, state: "open", url: "u-783", title: "New" },
    ],
    localServers: [{ id: "a", url: "http://localhost:5173/", title: "Vite", port: 5173, state: "running" }],
    scheduledCount: 2,
  });
  assert.deepEqual(facts.order, ["agents", "tasks", "pr", "running", "scheduled"]);
  assert.deepEqual(
    facts.agents.map((agent) => agent.key),
    ["chat:s1", "lane:l1"],
    "live ones only, and a lane's own lanes are its",
  );
  assert.equal(facts.tasks.completed, 1);
  assert.equal(facts.tasks.total, 2);
  assert.equal(facts.pullRequests[0].number, 783, "the open one first");
  assert.equal(facts.running.port, 5173);
});

test("a goal alone keeps Tasks; a stopped server alone shows no Running", () => {
  const facts = phonePillFacts({
    ...QUIET,
    goal: { objective: "Ship it", status: "active" },
    localServers: [{ id: "a", url: "http://localhost:5173/", title: "Vite", port: 5173, state: "stopped" }],
  });
  assert.deepEqual(facts.order, ["tasks"]);
});

test("the row draws for a knowledge base alone, and its hidden pill counts only the status pills", () => {
  const { phonePillRow } = require(path.join(buildRoot, "src/features/conversations/chatPillsLogic.js"));
  const quiet = phonePillFacts(QUIET);
  assert.deepEqual(phonePillRow(quiet, { knowledge: null }), { draws: false, hiddenCount: null });
  assert.deepEqual(phonePillRow(quiet, { knowledge: "~/notes/studio-knowledge" }), {
    draws: true,
    hiddenCount: null,
  });
  const busy = phonePillFacts({ ...QUIET, entries: [todo], scheduledCount: 2 });
  assert.deepEqual(phonePillRow(busy, { knowledge: "acme/studio-knowledge" }), {
    draws: true,
    hiddenCount: 2,
  });
});

const workflow = {
  taskId: "task_flow",
  toolUseId: "toolu_flow",
  name: "build-items",
  status: "running",
  phases: [{ index: 1, title: "Build" }],
  agents: [
    { index: 0, laneId: "workflow:task_flow:0", label: "item-a", state: "done" },
    { index: 1, laneId: "workflow:task_flow:1", label: "item-b", state: "running", lastStep: "Bash: npm test" },
    { index: 2, laneId: "workflow:task_flow:2", label: "item-c", state: "queued" },
  ],
  agentsReported: true,
};

test("a running workflow has its own pill, as on the desktop, and leaves the Running pill", () => {
  const facts = phonePillFacts({
    ...QUIET,
    workflows: [workflow],
    backgroundTasks: [{ taskId: "task_flow", kind: "task", description: "Build the items" }],
    lanes: [
      { id: "workflow:task_flow:1", parentId: "toolu_flow", turn: "t1", task: "item-b", status: "running", startedAt: 1, messages: [] },
      { id: "kid", parentId: "workflow:task_flow:1", turn: "t1", task: "Review", status: "running", startedAt: 2, messages: [] },
    ],
  });
  assert.deepEqual(facts.order, ["agents", "workflow"]);
  assert.deepEqual([facts.workflow.done, facts.workflow.total], [1, 3]);
  assert.equal(facts.running, null);
  // Every live agent, tagged with its workflow or with the agent that started it.
  assert.deepEqual(
    facts.agents.map((agent) => [agent.name, agent.workflow ?? null, agent.startedBy ?? null]),
    [
      ["item-b", "build-items", null],
      ["Review", null, "item-b"],
    ],
  );
  assert.equal(phonePillFacts({ ...QUIET, workflows: [{ ...workflow, status: "completed" }] }).shown.workflow, false);
});

test("an agent started below a workflow's agent is listed while it runs, however deep, after its starter ended", () => {
  const facts = phonePillFacts({
    ...QUIET,
    workflows: [{ ...workflow, status: "completed", agents: [{ index: 0, laneId: "workflow:task_flow:0", label: "item-a", state: "done" }] }],
    lanes: [
      { id: "workflow:task_flow:0", parentId: "toolu_flow", turn: "t1", task: "item-a", status: "done", startedAt: 1, messages: [] },
      { id: "kid", parentId: "workflow:task_flow:0", turn: "t1", task: "Review", status: "running", startedAt: 2, messages: [] },
      { id: "grandkid", parentId: "kid", turn: "t1", task: "Check", status: "running", startedAt: 3, messages: [] },
    ],
  });
  assert.deepEqual(
    facts.agents.map((agent) => [agent.name, agent.startedBy]),
    [
      ["Review", "item-a"],
      ["Check", "Review"],
    ],
  );
});

test("a pill is calm until its state needs the person, as on the desktop", () => {
  const { phonePillAttention } = require(path.join(buildRoot, "src/features/conversations/chatPillsLogic.js"));
  const sub = (agentId, status) => ({ agentId, title: agentId, status, providerId: "codex" });
  const calm = phonePillFacts({ ...QUIET, entries: [todo], subagents: [sub("s1", "working")], scheduledCount: 1 });
  for (const id of calm.order) assert.equal(phonePillAttention(id, calm), null, id);
  // A sub-agent waiting on an answer is the warning tone, and says so.
  const waiting = phonePillFacts({ ...QUIET, subagents: [sub("s1", "working"), sub("s2", "needs_input")] });
  assert.deepEqual(phonePillAttention("agents", waiting), { tone: "warn", why: "1 waiting on you" });
  // A workflow agent that failed, and a scheduled message that did not send, are the error tone.
  const failing = phonePillFacts({
    ...QUIET,
    workflows: [{ ...workflow, agents: [{ ...workflow.agents[0], state: "failed" }, workflow.agents[1]] }],
    scheduledCount: 2,
    scheduledFailed: 1,
  });
  assert.deepEqual(phonePillAttention("workflow", failing), { tone: "error", why: "1 agent failed" });
  assert.deepEqual(phonePillAttention("scheduled", failing), { tone: "error", why: "1 did not send" });
});
