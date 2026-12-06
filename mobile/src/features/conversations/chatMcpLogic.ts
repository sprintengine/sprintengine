// The MCP sheet's rules on the phone: what the desktop's MCP card shows
// (`agentChat/chatMcp.tsx`), read through the shared rules in the timeline
// package. Pure, so the regression suite reads what the pill and the sheet
// draw.

import {
  mcpPillOf,
  mcpPlainText,
  readMcpTools,
  type ChatMcpServer,
  type ChatMcpServerState,
} from "../../../../packages/conversation-timeline/src/public";

const STATES: ReadonlySet<string> = new Set<ChatMcpServerState>([
  "connected",
  "pending",
  "needs-auth",
  "failed",
  "disabled",
]);

/**
 * The servers in a `workspaces.extensions` answer, read fail-soft: a row with
 * no id is dropped, a state the phone does not know is no state, and a tool's
 * words are the server's own, so they are cut to one line of a known length
 * here as they are on the desktop.
 */
export function readPhoneMcpServers(answer: unknown): ChatMcpServer[] {
  const rows = answer && typeof answer === "object" ? (answer as { servers?: unknown }).servers : undefined;
  if (!Array.isArray(rows)) return [];
  const servers: ChatMcpServer[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const record = row as Record<string, unknown>;
    const id = mcpPlainText(record.id, 200);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const status = typeof record.status === "string" && STATES.has(record.status) ? (record.status as ChatMcpServerState) : undefined;
    const error = mcpPlainText(record.error, 300);
    const tools = readMcpTools(record.tools);
    const plugin = mcpPlainText(record.plugin, 200);
    const toolCount =
      typeof record.toolCount === "number" && Number.isSafeInteger(record.toolCount) && record.toolCount >= 0
        ? record.toolCount
        : undefined;
    servers.push({
      id,
      ...(status ? { status } : {}),
      ...(error ? { error } : {}),
      ...(toolCount !== undefined ? { toolCount } : {}),
      ...(tools ? { tools } : {}),
      ...(plugin ? { plugin } : {}),
    });
  }
  return servers;
}

/** What the MCP sheet shows while it reads, once it has, or when it could not. */
export type McpRead =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "ready"; servers: readonly ChatMcpServer[] }
  | { state: "failed"; message: string };

/**
 * The MCP button beside the composer's "+": shown once a read names any
 * server, counting the connected ones only (owner ruling 2026-12-03). `known`
 * is false until a server's state is known, and always for an agent that
 * never says (an ACP agent): the button then names the servers without
 * counting. `needing` is how many failed or wait on a sign-in, which the
 * button wears the warning tone for (owner, 2026-12-05); never any while the
 * state is not known. Null before a read, or with none.
 */
export function phoneMcpPill(
  read: McpRead,
  reported: boolean,
): { connected: number; total: number; known: boolean; needing: number } | null {
  if (read.state !== "ready") return null;
  const pill = mcpPillOf(read.servers);
  if (!pill) return null;
  const known = reported && pill.stateKnown;
  return {
    connected: pill.connected.length,
    total: pill.servers.length,
    known,
    needing: known ? pill.needsAction.length : 0,
  };
}

/** A read that failed keeps what the last one said: the pill does not go with a dropped connection. */
export function nextMcpRead(
  current: McpRead,
  answer: { ok: true; data: readonly ChatMcpServer[] } | { ok: false; message: string },
): McpRead {
  if (answer.ok) return { state: "ready", servers: answer.data };
  return current.state === "ready" ? current : { state: "failed", message: answer.message };
}
