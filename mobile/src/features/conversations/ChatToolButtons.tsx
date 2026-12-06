import { Pressable, StyleSheet, Text } from "react-native";
import Svg, { Path } from "react-native-svg";

import { iconSize } from "../../components/glyphs";
import { useTheme, useThemedStyles } from "../../theme/ThemeProvider";
import { radius, space, touchSlop, typography, type Theme } from "../../theme/tokens";
import { copy } from "../../../../src/shared/copy";
import { ToolKindGlyph } from "./toolGlyphs";

// What the chat can use rather than what it has going on, as quiet buttons
// beside the composer's "+": its MCP servers and its skills, as on the
// desktop (`agentChat/chatMcp.tsx`, `agentChat/chatSkills.tsx`; owner,
// 2026-12-05). Grey glyph, word and count, with no ground until pressed, as
// the "+" beside them. The MCP button wears the warning tone while a server
// failed or waits on a sign-in, since that needs the person to act, and its
// label says so in words.

const skillWords = copy.panels.agentChat.chatSkills;
const mcpWords = copy.panels.agentChat.chatMcp;

// The composer's controls are this high, padded out to the touch floor.
const CONTROL_SIZE = 36;

/** A four-pointed spark with a smaller one beside it: the Skills button's mark, as on the desktop. */
function SkillsGlyph({ color }: { color: string }) {
  return (
    <Svg width={iconSize.sm} height={iconSize.sm} viewBox="0 0 24 24" fill="none">
      <Path
        d="M11 3.5l1.9 5.1 5.1 1.9-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9z"
        stroke={color}
        strokeWidth={1.9}
        strokeLinejoin="round"
      />
      <Path
        d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"
        stroke={color}
        strokeWidth={1.9}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** "Skills" and how many this chat can use, beside the "+"; it opens the Skills sheet. */
export function SkillsComposerButton({ count, onOpen }: { count: number | null; onOpen: () => void }) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityLabel={skillWords.pill(count)}
      accessibilityRole="button"
      hitSlop={touchSlop(CONTROL_SIZE, CONTROL_SIZE)}
      onPress={onOpen}
      style={({ pressed }) => [styles.button, pressed ? styles.pressed : null]}
    >
      <SkillsGlyph color={colors.textMuted} />
      <Text style={styles.text}>{skillWords.skills}</Text>
      {count !== null ? <Text style={[styles.text, styles.count]}>{String(count)}</Text> : null}
    </Pressable>
  );
}

/** "MCP" and how many servers connected, beside the "+"; it opens the MCP sheet. */
export function McpComposerButton({
  connected,
  total,
  known,
  needing,
  onOpen,
}: {
  connected: number;
  total: number;
  known: boolean;
  needing: number;
  onOpen: () => void;
}) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const warn = needing > 0;
  const name = known ? mcpWords.pill(connected, total) : mcpWords.pillServers(total);
  const ink = warn ? colors.toneWarn : colors.textMuted;
  return (
    <Pressable
      accessibilityLabel={warn ? `${name}, ${mcpWords.needsAction(needing)}` : name}
      accessibilityRole="button"
      hitSlop={touchSlop(CONTROL_SIZE, CONTROL_SIZE)}
      onPress={onOpen}
      style={({ pressed }) => [styles.button, warn ? styles.warn : null, pressed ? styles.pressed : null]}
    >
      <ToolKindGlyph kind="mcp" color={ink} size={iconSize.sm} />
      <Text style={[styles.text, { color: ink }]}>{mcpWords.mcp}</Text>
      {known && connected > 0 ? <Text style={[styles.text, styles.count, { color: ink }]}>{String(connected)}</Text> : null}
    </Pressable>
  );
}

function createStyles({ colors }: Theme) {
  return StyleSheet.create({
    // Ghost, as the "+": no edge and no ground until pressed.
    button: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.xs,
      height: CONTROL_SIZE,
      paddingHorizontal: space.sm,
      borderRadius: radius.chip,
    },
    warn: { backgroundColor: colors.toneWarnSoft },
    pressed: { backgroundColor: colors.bgHover },
    text: { ...typography.meta, color: colors.textMuted },
    count: { fontVariant: ["tabular-nums"] },
  });
}
