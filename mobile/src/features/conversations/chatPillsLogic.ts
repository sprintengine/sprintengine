// The pills above a chat's composer on the phone: which show and what each
// counts, from what the desktop already sends (the chat's events, its listed
// pull requests and servers, its sub-agents and scheduled messages). The rules
// are the timeline package's, shared with the desktop's row
// (`packages/conversation-timeline/src/chatPills.ts`), so both screens agree
// on which pill shows. No react-native import, so `node --test` can pin it.

import {
  CHAT_STATUS_PILLS,
  deriveTaskList,
  liveAgentsForPill,
  pullRequestsForPill,
  runningPillOf,
  tasksPillShows,
  withoutWorkflowTasks,
  workflowPillOf,
  type AgentLane,
  type WorkflowPill,
  type ChatStatusPillId,
  type RunningPill,
  type TodoProgress,
  type TranscriptEntry,
} from "../../../../packages/conversation-timeline/src/public";
import type {
  ConversationBackgroundTask,
  ConversationGoal,
  ConversationSubagent,
  ConversationWireLocalServer,
  ConversationWorkflow,
} from "../../../../packages/conversation-protocol/src/public";
import { copy } from "../../../../src/shared/copy";

const words = copy.panels.agentChat.chatPills;

/** A pull request as the listed chat carries it: the fields the pill reads. */
export type PhonePillPullRequest = {
  url: string;
  number: number;
  title?: string;
  state: "open" | "merged" | "closed";
  openedAt?: number;
};

/** A live sub-agent: a lane in the agent's turn, or a chat the desktop started for this one. */
export type PhonePillAgent = {
  key: string;
  live: boolean;
  name: string;
  providerId: string | null;
  lane?: AgentLane;
  subagent?: ConversationSubagent;
  /** The workflow it is an agent of, by name, as its row is tagged. */
  workflow?: string;
  /** The workflow agent that started it, by name. */
  startedBy?: string;
  /** Its latest step, where the runtime said. */
  now?: string;
};

export type PhonePillFacts = {
  agents: PhonePillAgent[];
  tasks: TodoProgress | null;
  goal: ConversationGoal | null;
  running: RunningPill<ConversationWireLocalServer> | null;
  /** The running workflow the Workflow pill names, and how far along it is. */
  workflow: WorkflowPill | null;
  pullRequests: PhonePillPullRequest[];
  scheduledCount: number;
  /** The scheduled messages that did not send. */
  scheduledFailed: number;
  shown: Record<ChatStatusPillId, boolean>;
  /** The pills that show, in row order. */
  order: ChatStatusPillId[];
};

const ENDED = new Set(["completed", "failed", "stopped"]);

/** What the row says, read off the chat. */
export function phonePillFacts(input: {
  entries: readonly TranscriptEntry[];
  activeTurn: boolean;
  goal: ConversationGoal | null;
  backgroundTasks: readonly ConversationBackgroundTask[];
  lanes: readonly AgentLane[];
  subagents: readonly ConversationSubagent[];
  /** The chat's own runtime, which its lanes run on. */
  providerId: string | null;
  pullRequests: readonly PhonePillPullRequest[] | undefined;
  localServers: readonly ConversationWireLocalServer[] | undefined;
  scheduledCount: number;
  /** The scheduled messages that did not send, which turn the Scheduled pill to the error tone. */
  scheduledFailed?: number;
  /** The workflows the chat's agent started. */
  workflows?: readonly ConversationWorkflow[];
}): PhonePillFacts {
  const workflows = input.workflows ?? [];
  // Every agent of a workflow that runs, tagged with its workflow, and the
  // agents those started through the runtime's own agent tool.
  // Every agent below a workflow's agent, however deep, tagged with the one
  // that started it, and listed while it runs even after the workflow's own
  // agent has ended.
  const startedBelow = (parentId: string, by: string): PhonePillAgent[] =>
    input.lanes
      .filter((child) => child.parentId === parentId)
      .flatMap((child) => {
        const name = child.subagentType || child.task;
        return [
          {
            key: `lane:${child.id}`,
            live: child.status === "running",
            name,
            providerId: input.providerId,
            lane: child,
            startedBy: by,
          },
          ...startedBelow(child.id, name),
        ];
      });
  const fromWorkflows = workflows.flatMap((workflow) =>
    workflow.agents.flatMap((agent): PhonePillAgent[] => {
      const lane = input.lanes.find((candidate) => candidate.id === agent.laneId);
      return [
        ...(agent.state === "running"
          ? [
              {
                key: `workflow:${agent.laneId}`,
                live: true,
                name: agent.label,
                providerId: input.providerId,
                ...(lane ? { lane } : {}),
                workflow: workflow.name ?? "",
                ...(agent.lastStep ? { now: agent.lastStep } : {}),
              },
            ]
          : []),
        ...startedBelow(agent.laneId, agent.label),
      ];
    }),
  );
  const agents = liveAgentsForPill<PhonePillAgent>([
    ...input.subagents.map((subagent) => ({
      key: `chat:${subagent.agentId}`,
      live: !ENDED.has(subagent.status),
      name: subagent.title,
      providerId: subagent.providerId ?? null,
      subagent,
    })),
    ...input.lanes
      .filter((lane) => !lane.parentId)
      .map((lane) => ({
        key: `lane:${lane.id}`,
        live: lane.status === "running",
        name: lane.subagentType || lane.task,
        providerId: input.providerId,
        lane,
      })),
    ...fromWorkflows,
  ]);
  const tasks = deriveTaskList(input.entries, input.activeTurn);
  // A workflow has a pill of its own, so the Running pill leaves it out.
  const running = runningPillOf(input.localServers, withoutWorkflowTasks(input.backgroundTasks, workflows));
  const workflow = workflowPillOf(workflows);
  const pullRequests = pullRequestsForPill(input.pullRequests);
  const shown: Record<ChatStatusPillId, boolean> = {
    agents: agents.length > 0,
    workflow: workflow !== null,
    tasks: tasksPillShows(tasks, input.goal),
    pr: pullRequests.length > 0,
    running: running !== null,
    scheduled: input.scheduledCount > 0,
  };
  return {
    agents,
    tasks,
    goal: input.goal,
    running,
    workflow,
    pullRequests,
    scheduledCount: input.scheduledCount,
    scheduledFailed: input.scheduledFailed ?? 0,
    shown,
    order: CHAT_STATUS_PILLS.filter((id) => shown[id]),
  };
}

/**
 * Whether a pill's state needs the person, and why in words, as the desktop's
 * row reads it (`pillAttention` in `agentChat/chatPills.tsx`): a sub-agent
 * waiting on an answer is the warning tone, a workflow agent that failed or a
 * scheduled message that did not send the error tone. Every other state is
 * calm (owner, 2026-12-05).
 */
export function phonePillAttention(
  id: ChatStatusPillId,
  facts: Pick<PhonePillFacts, "agents" | "workflow" | "scheduledFailed">,
): { tone: "warn" | "error"; why: string } | null {
  switch (id) {
    case "agents": {
      const waiting = facts.agents.filter((agent) => agent.subagent?.status === "needs_input").length;
      return waiting > 0 ? { tone: "warn", why: words.agentsWaiting(waiting) } : null;
    }
    case "workflow": {
      const failed = facts.workflow?.failed ?? 0;
      return failed > 0 ? { tone: "error", why: words.workflowAgentsFailed(failed) } : null;
    }
    case "scheduled":
      return facts.scheduledFailed > 0 ? { tone: "error", why: words.scheduledNotSent(facts.scheduledFailed) } : null;
    default:
      return null;
  }
}

/**
 * Whether the row draws at all: while any status pill has something to say
 * or the chat's project has a knowledge base; and what the small pill that
 * brings a hidden row back counts. That count is the status pills only, as on
 * the desktop: a knowledge base is what the chat can use, not what it has
 * going on. MCP and Skills are buttons beside the composer's "+", not pills
 * (owner, 2026-12-05).
 */
export function phonePillRow(
  facts: Pick<PhonePillFacts, "order">,
  input: { knowledge: string | null | undefined },
): { draws: boolean; hiddenCount: number | null } {
  return {
    draws: facts.order.length > 0 || Boolean(input.knowledge),
    hiddenCount: facts.order.length > 0 ? facts.order.length : null,
  };
}
