// Chat pills: the row above a chat's composer that says what the chat has
// going on, one pill each, and the card a pill opens; and the quiet buttons
// beside the composer's "+" for what the chat can use. The same file holds the
// round minimise button, the one minimise control in the chat (owner,
// 2026-12-03, round 11): pointing down it hides the pills, minimises the tray
// and closes a pill's card; the minimised tray's line ends in it pointing up.
//
// Spec: design-system/components/chat-pill/component.md.
//
// A pill is calm while all is well (owner, 2026-12-05): a neutral fill and
// hairline, its hue in the glyph alone, the words in text ink and the count in
// muted ink. A pill whose state needs the person (a sub-agent waiting on an
// answer, a workflow agent that failed, a scheduled message that did not go)
// wears that state's tone instead: the tone's wash and hairline, and the count
// in the tone. Nothing moves or grows under the pointer (owner ruling
// 2026-11-30); hover deepens the fill. Nothing is shown on hover alone, since
// live activity has to stay in sight.

import React, { useCallback, useLayoutEffect, useRef, type JSX } from 'react'

import { FOCUS_RING_CLASS } from './tokens'

export type ChatPillHue =
  'agents' | 'workflow' | 'tasks' | 'pr' | 'running' | 'scheduled' | 'mcp' | 'skills' | 'knowledge'

/** A state that needs the person: `warn` waits on them, `error` went wrong. */
export type ChatPillAttention = 'warn' | 'error'

/** The hue's ink, for a glyph drawn in a pill's colour outside the pill (its card's rows). */
export function chatPillInk(hue: ChatPillHue): string {
  return `var(--sem-color-pill-${hue})`
}

// A pill that needs the person takes its tone's wash and hairline at rest,
// under the pointer, and open, at the fixed strengths the spec's table has.
//
// The wash is mixed toward `--pill-ground` where a row sets one, and toward
// transparent where none does. A row that floats over the transcript sets it
// to the chat's own ground, so the pill looks as it would on the bare ground
// but is opaque, and the text that scrolls beneath it does not show through
// its words. A calm pill's neutral fill is opaque already.
const PILL_GROUND = 'var(--pill-ground, transparent)'

function attentionStyle(attention: ChatPillAttention, open: boolean): React.CSSProperties {
  const tone = `var(--tone-${attention})`
  return {
    ['--pill-tone' as string]: tone,
    ['--pill-wash' as string]: `color-mix(in srgb, ${tone} ${open ? 26 : 11}%, ${PILL_GROUND})`,
    ['--pill-wash-hover' as string]: `color-mix(in srgb, ${tone} ${open ? 26 : 19}%, ${PILL_GROUND})`,
    borderColor: `color-mix(in srgb, ${tone} ${open ? 62 : 34}%, transparent)`,
  }
}

const CALM_CLASS = 'border-[color:var(--border-default)] bg-[color:var(--bg-hover)] hover:bg-[color:var(--bg-active)]'
const CALM_OPEN_CLASS = 'border-[color:var(--border-strong)] bg-[color:var(--bg-active)]'
const ATTENTION_CLASS = 'bg-[color:var(--pill-wash)] hover:bg-[color:var(--pill-wash-hover)]'

export type ChatPillProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  hue: ChatPillHue
  /** Its card is up. */
  open?: boolean
  /**
   * Its state needs the person, which its accessible name says in words too:
   * the pill wears the tone rather than its calm fill.
   */
  attention?: ChatPillAttention | null
  /** The pill's glyph or logos, drawn in its hue. */
  glyph?: React.ReactNode
  /** The words, which the row drops before it would overflow. */
  label?: React.ReactNode
  /** What stays when the words go: a number, a port, a pull request's number. */
  children?: React.ReactNode
  /** A count or a fraction, in muted ink, or in the tone while the pill needs the person. */
  count?: React.ReactNode
}

export const ChatPill = React.forwardRef<HTMLButtonElement, ChatPillProps>(function ChatPill(
  { hue, open = false, attention = null, glyph, label, children, count, className, style, type, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      aria-expanded={open}
      data-chat-pill={hue}
      data-attention={attention ?? undefined}
      {...rest}
      style={{
        ['--pill-hue' as string]: chatPillInk(hue),
        ...(attention ? attentionStyle(attention, open) : {}),
        ...style,
      }}
      className={[
        'inline-flex h-[var(--sem-size-chat-pill)] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border',
        'pl-1.5 pr-2.5 group-data-[tight]/pills:pr-2',
        attention ? ATTENTION_CLASS : open ? CALM_OPEN_CLASS : CALM_CLASS,
        'text-meta leading-none text-[color:var(--text-strong)]',
        FOCUS_RING_CLASS,
        className ?? '',
      ].join(' ')}
    >
      {glyph ? (
        <span aria-hidden="true" className="flex shrink-0 items-center text-[color:var(--pill-hue)]">
          {glyph}
        </span>
      ) : null}
      {children}
      {label ? <span className="group-data-[tight]/pills:hidden">{label}</span> : null}
      {count !== undefined && count !== null ? (
        <span
          className={`font-medium tabular-nums ${
            attention ? 'text-[color:var(--pill-tone)]' : 'text-[color:var(--text-muted)]'
          }`}
        >
          {count}
        </span>
      ) : null}
    </button>
  )
})

/**
 * A quiet button beside the composer's "+" for what the chat can use rather
 * than what it has going on: MCP and Skills (owner, 2026-12-05). Grey glyph,
 * words and count, and no fill until the pointer is on it, as the "+" beside
 * it. While something there needs the person (an MCP server that failed or
 * waits on a sign-in), it wears the warning tone, glyph, words and fill, and
 * its accessible name says why.
 */
export const ChatToolButton = React.forwardRef<
  HTMLButtonElement,
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
    glyph: React.ReactNode
    label: React.ReactNode
    count?: React.ReactNode
    /** Its card is up. */
    open?: boolean
    /** Something here needs the person. */
    warn?: boolean
  }
>(function ChatToolButton({ glyph, label, count, open = false, warn = false, className, type, ...rest }, ref) {
  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      aria-expanded={open}
      data-chat-tool=""
      data-attention={warn ? 'warn' : undefined}
      {...rest}
      className={[
        'interactive inline-flex h-control-sm shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm px-2',
        'text-meta leading-none',
        warn
          ? 'bg-[color:var(--tone-warn-soft)] text-[color:var(--tone-warn)]'
          : open
            ? 'bg-[color:var(--bg-active)] text-[color:var(--text-strong)]'
            : 'text-[color:var(--text-muted)] hover:bg-[color:var(--bg-hover)] hover:text-[color:var(--text-strong)]',
        FOCUS_RING_CLASS,
        className ?? '',
      ].join(' ')}
    >
      <span aria-hidden="true" className="flex shrink-0 items-center">
        {glyph}
      </span>
      <span>{label}</span>
      {count !== undefined && count !== null ? <span className="tabular-nums">{count}</span> : null}
    </button>
  )
})

/**
 * One line of pills, never two. Before the row would overflow it drops every
 * pill's words (`data-tight`), keeping each glyph and count; it measures again
 * whenever it or what is in it changes size.
 */
export function ChatPillRow({
  children,
  ariaLabel,
  className,
}: {
  children: React.ReactNode
  ariaLabel: string
  className?: string
}): JSX.Element {
  const ref = useRef<HTMLDivElement>(null)
  // Imperative, not state: dropping the words is decided by measuring the row
  // with them, which a state change would draw a frame of first.
  const fit = useCallback(() => {
    const row = ref.current
    if (!row) return
    delete row.dataset.tight
    if (row.scrollWidth > row.clientWidth + 1) row.dataset.tight = ''
  }, [])
  useLayoutEffect(() => {
    fit()
  })
  useLayoutEffect(() => {
    const row = ref.current
    if (!row || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(fit)
    observer.observe(row)
    return () => observer.disconnect()
  }, [fit])
  return (
    <div
      ref={ref}
      role="toolbar"
      aria-label={ariaLabel}
      data-chat-pill-row=""
      className={`group/pills flex min-h-[var(--sem-size-chat-pill)] flex-nowrap items-center gap-1.5 overflow-hidden ${className ?? ''}`}
    >
      {children}
    </div>
  )
}

function ChevronGlyph({ direction }: { direction: 'up' | 'down' }): JSX.Element {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="icon-xs">
      <path
        d={direction === 'down' ? 'M4 6l4 4 4-4' : 'M4 10l4-4 4 4'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * The one minimise control: round, a hairline, a chevron. Down hides or closes
 * downward (the pills, the tray, a pill's card); up opens the minimised tray.
 */
export const MinimiseButton = React.forwardRef<
  HTMLButtonElement,
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
    direction?: 'up' | 'down'
    label: string
  }
>(function MinimiseButton({ direction = 'down', label, className, type, ...rest }, ref) {
  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      aria-label={label}
      data-minimise-button={direction}
      {...rest}
      className={[
        'interactive inline-grid size-[var(--sem-size-chat-pill)] shrink-0 place-items-center rounded-full',
        // On the row's ground where it sets one (see PILL_GROUND above), so
        // it stays legible over the transcript as the pills do.
        'border border-[color:var(--border-default)] bg-[color:var(--pill-ground,transparent)] text-[color:var(--text-muted)]',
        'hover:bg-[color:var(--bg-hover)] hover:text-[color:var(--text-strong)]',
        FOCUS_RING_CLASS,
        className ?? '',
      ].join(' ')}
    >
      <ChevronGlyph direction={direction} />
    </button>
  )
})

/** A fitted card's width: its content's, between 280 and 440 pixels, and never wider than what holds it. */
const CHAT_PILL_CARD_FIT_CLASS = 'w-max min-w-[min(280px,100%)] max-w-[min(440px,100%)]'

/**
 * Where a fitted card stands over the pill that opened it, in pixels from the
 * row's left edge. A pill in the row's left half has the card's left edge at
 * its own; one in the right half (Knowledge, at the far end) has the card's
 * right edge at its own. Either way the card moves in as far as it must to
 * stay inside the row, and never starts left of it.
 */
export function fitCardLeft({
  rowWidth,
  pillLeft,
  pillWidth,
  cardWidth,
}: {
  rowWidth: number
  pillLeft: number
  pillWidth: number
  cardWidth: number
}): number {
  const wanted = pillLeft + pillWidth / 2 > rowWidth / 2 ? pillLeft + pillWidth - cardWidth : pillLeft
  return Math.max(0, Math.min(wanted, rowWidth - cardWidth))
}

/**
 * Keeps a fitted card over its pill (`fitCardLeft`) while the card is up: it
 * places the card before the frame is drawn, again on every render (a pill
 * before it may have come or gone), and whenever the row, a pill or the card
 * changes size. `anchor` names the open pill, and `pill` reads its element.
 */
export function useCardOverPill(
  rowRef: React.RefObject<HTMLElement | null>,
  cardRef: React.RefObject<HTMLElement | null>,
  anchor: string | null,
  pill: () => HTMLElement | null | undefined,
): void {
  const pillRef = useRef(pill)
  pillRef.current = pill
  const place = useCallback(() => {
    const row = rowRef.current
    const card = cardRef.current
    const button = pillRef.current()
    if (!row || !card || !button) return
    const rowBox = row.getBoundingClientRect()
    const pillBox = button.getBoundingClientRect()
    const left = fitCardLeft({
      rowWidth: rowBox.width,
      pillLeft: pillBox.left - rowBox.left,
      pillWidth: pillBox.width,
      cardWidth: card.getBoundingClientRect().width,
    })
    card.style.left = `${Math.round(left)}px`
  }, [rowRef, cardRef])
  useLayoutEffect(() => {
    if (anchor !== null) place()
  })
  useLayoutEffect(() => {
    const row = rowRef.current
    const card = cardRef.current
    if (anchor === null || !row || !card || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(place)
    observer.observe(row)
    observer.observe(card)
    // A pill that widens on its own (a logo or a font arriving late) moves the
    // pills after it without the row changing size.
    for (const other of row.querySelectorAll('[data-chat-pill]')) observer.observe(other)
    return () => observer.disconnect()
  }, [anchor, place, rowRef, cardRef])
}

/**
 * The card a pill opens, floating above the row: a head with the title, a
 * quieter line beside it, anything the head offers (a link to the panel), and
 * the minimise button that closes it; then its body, which scrolls. A card you
 * search through (Skills, MCP) puts its search field in the head in place of
 * the title and the line beside it, and spans the conversation's width.
 *
 * A card that holds a few short rows (Actions, Tasks, Running, the pull
 * request, Scheduled, Knowledge, Agents) is `fit`: as wide as its content,
 * between 280 and 440 pixels and never wider than the conversation, standing
 * over its own pill (`useCardOverPill`) rather than across the whole column
 * (owner, 2026-12-04).
 */
export const ChatPillCard = React.forwardRef<
  HTMLDivElement,
  {
    id?: string
    ariaLabel: string
    title: React.ReactNode
    sub?: React.ReactNode
    /** A search field, standing where the title would. */
    search?: React.ReactNode
    extra?: React.ReactNode
    closeLabel: string
    onClose: () => void
    children: React.ReactNode
    className?: string
    /**
     * The body is laid out in columns that each scroll on their own (the MCP
     * card's servers and tools), so it takes the card's height rather than
     * scrolling as one.
     */
    columns?: boolean
    /** As wide as its content, within 280 to 440 pixels, rather than the conversation's width. */
    fit?: boolean
  }
>(function ChatPillCard(
  { id, ariaLabel, title, sub, search, extra, closeLabel, onClose, children, className, columns, fit },
  ref,
) {
  return (
    <div
      ref={ref}
      id={id}
      role="dialog"
      aria-label={ariaLabel}
      data-chat-pill-card={fit ? 'fit' : ''}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        event.stopPropagation()
        onClose()
      }}
      className={[
        'flex max-h-[min(360px,50vh)] flex-col overflow-hidden rounded-[var(--sem-radius-shell)] border',
        'border-[color:var(--border-default)] bg-[color:var(--bg-surface-raised)] shadow-[var(--shadow-popover)]',
        'text-body text-[color:var(--text-default)]',
        fit ? CHAT_PILL_CARD_FIT_CLASS : '',
        className ?? '',
      ].join(' ')}
    >
      <div className="flex shrink-0 items-center gap-2 pb-1 pl-3 pr-2 pt-1.5">
        {search ? (
          <div className="flex min-w-0 max-w-[360px] flex-1 items-center">{search}</div>
        ) : (
          <div className="flex min-w-0 flex-1 items-baseline gap-2">
            <span className="min-w-0 truncate font-medium text-[color:var(--text-strong)]">{title}</span>
            {sub ? <span className="min-w-0 truncate text-meta text-[color:var(--text-subtle)]">{sub}</span> : null}
          </div>
        )}
        {search ? <span className="flex-1" /> : null}
        {extra}
        <MinimiseButton label={closeLabel} onClick={onClose} />
      </div>
      <div className={columns ? 'flex min-h-0 flex-1 flex-col' : 'min-h-0 overflow-y-auto p-1.5'}>{children}</div>
    </div>
  )
})
