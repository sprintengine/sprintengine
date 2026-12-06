import { useState, type ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

import { BottomSheet } from "../../components/BottomSheet";
import { MinimiseButton } from "../../components/MinimiseButton";
import { PrimaryButton } from "../../components/PrimaryButton";
import {
  AgentsGlyph,
  CheckIcon,
  ChevronIcon,
  CliLogo,
  KnowledgeGlyph,
  iconSize,
  PullRequestStateGlyph,
  ScheduleIcon,
  WorkflowGlyph,
} from "../../components/glyphs";
import { useTheme, useThemedStyles } from "../../theme/ThemeProvider";
import { fontWeight, radius, space, typography, type Theme, type ThemeColors } from "../../theme/tokens";
import { monoFontFamily } from "../../theme/fonts";
import { copy } from "../../../../src/shared/copy";
import type { ChatStatusPillId } from "../../../../packages/conversation-timeline/src/public";
import { cliForChatProvider } from "./conversationListLogic";
import {
  phonePillAttention,
  phonePillRow,
  type PhonePillAgent,
  type PhonePillFacts,
  type PhonePillPullRequest,
} from "./chatPillsLogic";

// The pills above a chat's composer on the phone: what the chat has going on,
// one pill each, shown only while it has something to say (the desktop's row,
// `agentChat/chatPills.tsx`, in the phone's shapes). A pill opens a sheet,
// since a card above the box would sit under the thumb and the keyboard. The
// row scrolls sideways rather than wrapping; the round button at its end hides
// it, and a small pill in its place brings it back.
//
// After them stands Knowledge, while the chat's project has a knowledge base:
// its sheet names where it is and nothing else (owner, 2026-12-03). MCP and
// Skills are quiet buttons beside the composer's "+" (`ChatToolButtons.tsx`,
// owner, 2026-12-05), as on the desktop.
//
// A pill is calm, a neutral fill with its hue in the glyph alone and its count
// in muted ink, until its state needs the person (`phonePillAttention`): then
// it wears that tone's wash and hairline, and its label says why.

const words = copy.phone.conversations.chatPills;
// The words the phone says as the desktop does: the Knowledge pill's, and a hidden row's pill with nothing to count.
const desktopWords = copy.panels.agentChat.chatPills;
const workflowWords = copy.panels.agentChat.workflows;

const HUE: Readonly<Record<ChatStatusPillId, keyof ThemeColors>> = {
  agents: "pillAgents",
  workflow: "pillWorkflow",
  tasks: "pillTasks",
  pr: "pillPr",
  running: "pillRunning",
  scheduled: "pillScheduled",
};

/** How far along the list is, as a ring on the 16-grid. */
function TaskRing({ done, color }: { done: number; color: string }) {
  const circumference = 2 * Math.PI * 5.5;
  return (
    <Svg width={iconSize.sm} height={iconSize.sm} viewBox="0 0 16 16" fill="none">
      <Circle cx={8} cy={8} r={5.5} stroke={color} strokeOpacity={0.3} strokeWidth={2} />
      <Circle
        cx={8}
        cy={8}
        r={5.5}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={`${(circumference * Math.min(1, Math.max(0, done))).toFixed(2)} ${circumference.toFixed(2)}`}
        transform="rotate(-90 8 8)"
      />
    </Svg>
  );
}

/** A server or shell the chat left running: a plug, as the desktop's Running pill. */
function PlugGlyph({ color }: { color: string }) {
  return (
    <Svg width={iconSize.sm} height={iconSize.sm} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4"
        stroke={color}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** A step's mark: a check for done, a ring with its centre filled for the step in hand, an empty ring to come. */
function StepMark({ status, color }: { status: "completed" | "in_progress" | "pending"; color: string }) {
  if (status === "completed") return <CheckIcon size={iconSize.xs} tone="textSubtle" />;
  return (
    <Svg width={iconSize.xs} height={iconSize.xs} viewBox="0 0 16 16" fill="none">
      <Circle cx={8} cy={8} r={5} stroke={color} strokeWidth={1.4} />
      {status === "in_progress" ? <Circle cx={8} cy={8} r={2} fill={color} /> : null}
    </Svg>
  );
}

/**
 * A pill's ground and hairline: neutral while calm, and the tone's wash while
 * its state needs the person, as the desktop's `ChatPill` draws them.
 */
function pillGround(
  colors: ThemeColors,
  tone: "warn" | "error" | null,
  pressedOrOpen: boolean,
): { borderColor: string; backgroundColor: string } {
  if (!tone)
    return {
      borderColor: pressedOrOpen ? colors.borderStrong : colors.borderDefault,
      backgroundColor: pressedOrOpen ? colors.bgActive : colors.bgHover,
    };
  const ink = tone === "warn" ? colors.toneWarn : colors.toneError;
  return { borderColor: wash(ink, pressedOrOpen ? 0.62 : 0.34), backgroundColor: wash(ink, pressedOrOpen ? 0.22 : 0.11) };
}

/** The tone's ink, for the count of a pill that needs the person. */
function toneInk(colors: ThemeColors, tone: "warn" | "error"): string {
  return tone === "warn" ? colors.toneWarn : colors.toneError;
}

/** The hue at a strength, as the desktop mixes its wash: `#rrggbb` plus alpha. */
function wash(hex: string, alpha: number): string {
  if (!/^#[0-9a-f]{6}$/iu.test(hex)) return hex;
  return `${hex}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, "0")}`;
}

export type ChatPillsProps = {
  facts: PhonePillFacts;
  shown: boolean;
  onShownChange: (shown: boolean) => void;
  /** Opens a sub-agent, where the phone can. */
  onOpenAgent?: (agent: PhonePillAgent) => void;
  /** Opens the running workflow's board, a screen of its own. */
  onOpenWorkflow?: (taskId: string) => void;
  onOpenPullRequest: (pr: PhonePillPullRequest) => void;
  /** Stops what the chat left running, where this phone may. */
  onStopBackground?: () => void;
  /** The scheduled messages' rows, with their Send now, Edit and Delete. */
  scheduledRows: ReactNode;
  /** Where the chat's knowledge base is, as a person reads it: the Knowledge pill shows while there is one. */
  knowledge?: string | null;
};

export function ChatPills({
  facts,
  shown,
  onShownChange,
  onOpenAgent,
  onOpenWorkflow,
  onOpenPullRequest,
  onStopBackground,
  scheduledRows,
  knowledge = null,
}: ChatPillsProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const [openId, setOpen] = useState<ChatStatusPillId | "knowledge" | null>(null);
  // A pill whose facts went away takes its sheet with it: the sheet reads them.
  const open =
    openId === "knowledge" ? (knowledge ? openId : null) : openId !== null && facts.shown[openId] ? openId : null;
  const row = phonePillRow(facts, { knowledge });
  if (!row.draws) return null;

  if (!shown) {
    // A hidden pill that needs the person still shows, in its tone and words.
    const needs = facts.order.map((id) => phonePillAttention(id, facts)).filter((attention) => attention !== null);
    const tone = needs.some((attention) => attention.tone === "error") ? "error" : needs.length > 0 ? "warn" : null;
    return (
      <View style={styles.row}>
        <Pressable
          accessibilityLabel={
            needs.length > 0
              ? desktopWords.needsYou(words.showPills, needs.map((attention) => attention.why).join(", "))
              : words.showPills
          }
          accessibilityRole="button"
          hitSlop={space.sm}
          onPress={() => onShownChange(true)}
          style={({ pressed }) => [styles.pill, styles.showPill, pillGround(colors, tone, pressed)]}
        >
          <ChevronIcon direction="up" size={iconSize.xs} tone="textMuted" />
          {row.hiddenCount !== null ? (
            <Text style={[styles.count, { color: tone ? toneInk(colors, tone) : colors.textMuted }]}>
              {row.hiddenCount}
            </Text>
          ) : null}
        </Pressable>
      </View>
    );
  }

  const face = (id: ChatStatusPillId): { glyph: ReactNode; text: string; count?: string; label: string } => {
    const ink = colors[HUE[id]];
    switch (id) {
      case "agents": {
        const clis = [
          ...new Set(facts.agents.map((agent) => cliForChatProvider(agent.providerId)).filter(Boolean)),
        ].slice(0, 3);
        return {
          glyph: clis.length ? (
            <View style={styles.logos}>
              {clis.map((cli, index) => (
                <View key={cli} style={index > 0 ? styles.logoOverlap : undefined}>
                  <CliLogo cli={cli} size={iconSize.sm} />
                </View>
              ))}
            </View>
          ) : (
            <AgentsGlyph size={iconSize.sm} ink={ink} />
          ),
          text: String(facts.agents.length),
          label: words.agentsWorking(facts.agents.length),
        };
      }
      case "workflow": {
        const pill = facts.workflow!;
        const name = pill.workflow.name ?? workflowWords.workflow;
        return {
          glyph: <WorkflowGlyph size={iconSize.sm} ink={ink} />,
          text: workflowWords.workflow,
          // With no agent list from the runtime there is nothing to count.
          ...(pill.workflow.agentsReported
            ? { count: pill.total > 0 ? `${pill.done}/${pill.total}` : workflowWords.running(pill.running) }
            : {}),
          label: workflowWords.pill(name, pill.done, pill.total, pill.running),
        };
      }
      case "tasks":
        return facts.tasks
          ? {
              glyph: <TaskRing done={facts.tasks.total ? facts.tasks.completed / facts.tasks.total : 0} color={ink} />,
              text: words.tasks,
              count: `${facts.tasks.completed}/${facts.tasks.total}`,
              label: words.tasksPill(facts.tasks.completed, facts.tasks.total),
            }
          : {
              glyph: <TaskRing done={facts.goal?.status === "complete" ? 1 : 0} color={ink} />,
              text: words.goal,
              label: facts.goal ? words.goalPill(facts.goal.objective) : words.goal,
            };
      case "pr": {
        const [first] = facts.pullRequests;
        const more = facts.pullRequests.length - 1;
        return {
          glyph: <PullRequestStateGlyph state={first.state} size={iconSize.sm} color={ink} />,
          text: `#${first.number}`,
          ...(more > 0 ? { count: `+${more}` } : {}),
          label: words.pullRequestPill(first.number, more),
        };
      }
      case "running": {
        const running = facts.running!;
        return {
          glyph: <PlugGlyph color={ink} />,
          text: running.port !== null ? `:${running.port}` : words.running,
          ...(running.more > 0 ? { count: running.port !== null ? `+${running.more}` : String(running.more) } : {}),
          label: words.runningPill(running.servers.length, running.tasks.length),
        };
      }
      case "scheduled":
        return {
          glyph: <ScheduleIcon size={iconSize.sm} ink={ink} />,
          text: words.scheduled,
          count: String(facts.scheduledCount),
          label: words.scheduledPill(facts.scheduledCount),
        };
    }
  };

  const sheetTitle = open === "knowledge" ? desktopWords.knowledgeBase : open ? face(open).label : "";
  return (
    <>
      <ScrollView
        accessibilityLabel={words.rowLabel}
        contentContainerStyle={styles.row}
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
      >
        {facts.order.map((id) => {
          const { glyph, text, count, label } = face(id);
          const attention = phonePillAttention(id, facts);
          const tone = attention?.tone ?? null;
          return (
            <Pressable
              key={id}
              accessibilityLabel={attention ? desktopWords.needsYou(label, attention.why) : label}
              accessibilityRole="button"
              accessibilityState={{ expanded: open === id }}
              onPress={() => {
                // The Workflow pill goes to the board, a screen of its own.
                if (id === "workflow") {
                  if (facts.workflow) onOpenWorkflow?.(facts.workflow.workflow.taskId);
                } else setOpen(id);
              }}
              style={({ pressed }) => [styles.pill, pillGround(colors, tone, pressed || open === id)]}
            >
              {glyph}
              <Text style={styles.pillText}>{text}</Text>
              {count ? (
                <Text style={[styles.count, { color: tone ? toneInk(colors, tone) : colors.textMuted }]}>{count}</Text>
              ) : null}
            </Pressable>
          );
        })}
        {knowledge ? (
          <Pressable
            accessibilityLabel={desktopWords.knowledgePill(knowledge)}
            accessibilityRole="button"
            accessibilityState={{ expanded: open === "knowledge" }}
            onPress={() => setOpen("knowledge")}
            style={({ pressed }) => [styles.pill, pillGround(colors, null, pressed || open === "knowledge")]}
          >
            <KnowledgeGlyph size={iconSize.sm} ink={colors.pillKnowledge} />
            <Text style={styles.pillText}>{desktopWords.knowledge}</Text>
          </Pressable>
        ) : null}
        <MinimiseButton label={words.hide} onPress={() => onShownChange(false)} />
      </ScrollView>
      <BottomSheet visible={open !== null} onClose={() => setOpen(null)} title={sheetTitle}>
        {open === "agents"
          ? facts.agents.map((agent) => (
              <Pressable
                key={agent.key}
                accessibilityRole={onOpenAgent ? "button" : undefined}
                disabled={!onOpenAgent}
                onPress={() => {
                  setOpen(null);
                  onOpenAgent?.(agent);
                }}
                style={styles.sheetRow}
              >
                <CliLogo cli={cliForChatProvider(agent.providerId)} size={iconSize.md} />
                <View style={styles.sheetRowMain}>
                  <Text numberOfLines={1} style={styles.sheetRowName}>
                    {agent.name}
                  </Text>
                  {agent.workflow !== undefined || agent.startedBy ? (
                    <View style={styles.tag}>
                      {agent.workflow !== undefined ? (
                        <WorkflowGlyph size={iconSize.xs} ink={colors.pillWorkflow} />
                      ) : null}
                      <Text numberOfLines={1} style={styles.tagText}>
                        {agent.workflow !== undefined
                          ? agent.workflow || workflowWords.workflow
                          : desktopWords.startedBy(agent.startedBy!)}
                      </Text>
                    </View>
                  ) : null}
                </View>
                <Text numberOfLines={1} style={styles.sheetRowMeta}>
                  {agent.now ?? (agent.subagent?.status === "needs_input" ? words.waitingOnYou : words.working)}
                </Text>
              </Pressable>
            ))
          : null}
        {open === "tasks" ? (
          <View style={styles.sheetBody}>
            {facts.goal ? (
              <Text style={styles.goal}>
                <Text style={styles.goalLabel}>{words.goal} </Text>
                {facts.goal.objective}
              </Text>
            ) : null}
            {facts.tasks?.steps.map((step, index) => (
              <View key={index} style={styles.step}>
                <View style={styles.stepMark}>
                  <StepMark status={step.status} color={colors.pillTasks} />
                </View>
                <Text
                  accessibilityLabel={`${words.step[step.status]}: ${step.label}`}
                  style={[
                    styles.stepText,
                    step.status === "completed"
                      ? styles.stepDone
                      : step.status === "in_progress"
                        ? styles.stepNow
                        : null,
                  ]}
                >
                  {step.label}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
        {open === "pr"
          ? facts.pullRequests.map((pr) => (
              <Pressable
                key={pr.url}
                accessibilityRole="link"
                onPress={() => {
                  setOpen(null);
                  onOpenPullRequest(pr);
                }}
                style={styles.sheetRow}
              >
                <PullRequestStateGlyph state={pr.state} size={iconSize.md} color={colors.pillPr} />
                <Text numberOfLines={2} style={styles.sheetRowText}>
                  {pr.title || `#${pr.number}`}
                </Text>
                <Text style={styles.sheetRowMeta}>{`#${pr.number}`}</Text>
              </Pressable>
            ))
          : null}
        {open === "running" && facts.running ? (
          <View style={styles.sheetBody}>
            {facts.running.servers.map((server) => (
              <View key={server.id} style={styles.sheetRow}>
                <Text numberOfLines={1} style={styles.sheetRowText}>
                  {server.title}
                </Text>
                <Text style={styles.sheetRowMeta}>{`:${server.port}`}</Text>
              </View>
            ))}
            {facts.running.tasks.map((task) => (
              <View key={task.taskId} style={styles.sheetRow}>
                <Text numberOfLines={2} style={styles.sheetRowText}>
                  {task.description ?? words.taskKind[task.kind]}
                </Text>
                <Text style={styles.sheetRowMeta}>{words.taskKind[task.kind]}</Text>
              </View>
            ))}
            {facts.running.tasks.length > 0 && onStopBackground ? (
              <PrimaryButton
                label={words.stop}
                variant="ghost"
                onPress={() => {
                  setOpen(null);
                  onStopBackground();
                }}
              />
            ) : null}
          </View>
        ) : null}
        {open === "scheduled" ? <View style={styles.sheetBody}>{scheduledRows}</View> : null}
        {open === "knowledge" && knowledge ? (
          <Text selectable style={styles.knowledgeLocation}>
            {knowledge}
          </Text>
        ) : null}
      </BottomSheet>
    </>
  );
}

function createStyles(theme: Theme) {
  const { colors } = theme;
  return StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.xs,
      paddingHorizontal: space.lg,
      paddingBottom: space.sm,
    },
    pill: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.xs,
      minHeight: 32,
      paddingLeft: space.sm,
      paddingRight: space.md,
      borderRadius: radius.chip,
      borderWidth: StyleSheet.hairlineWidth * 2,
    },
    showPill: { alignSelf: "flex-start" },
    pillText: { ...typography.meta, color: colors.textPrimary },
    count: { ...typography.meta, fontWeight: fontWeight.emphasis, fontVariant: ["tabular-nums"] },
    logos: { flexDirection: "row", alignItems: "center" },
    logoOverlap: { marginLeft: -space.xs },
    pressed: { opacity: 0.7 },
    sheetBody: { gap: space.xs },
    sheetRow: { flexDirection: "row", alignItems: "center", gap: space.md, paddingVertical: space.sm },
    sheetRowText: { ...typography.body, color: colors.textPrimary, flex: 1 },
    sheetRowMeta: { ...typography.meta, color: colors.textSubtle, flexShrink: 1, maxWidth: "45%" },
    sheetRowMain: { flex: 1, gap: space["3xs"] },
    sheetRowName: { ...typography.body, color: colors.textPrimary },
    tag: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      gap: space["2xs"],
      paddingHorizontal: space.xs,
      borderRadius: radius.chip,
      borderWidth: StyleSheet.hairlineWidth * 2,
      borderColor: colors.borderDefault,
    },
    tagText: { ...typography.meta, color: colors.textSubtle },
    goal: { ...typography.meta, color: colors.textDefault, paddingBottom: space.xs },
    goalLabel: { color: colors.textMuted, fontWeight: fontWeight.emphasis },
    step: { flexDirection: "row", alignItems: "flex-start", gap: space.sm, paddingVertical: space["2xs"] },
    stepMark: { paddingTop: space["3xs"] },
    stepText: { ...typography.meta, color: colors.textMuted, flex: 1 },
    stepDone: { color: colors.textSubtle },
    stepNow: { color: colors.textPrimary },
    knowledgeLocation: { ...typography.meta, fontFamily: monoFontFamily, color: colors.textPrimary, paddingVertical: space.sm },
  });
}
