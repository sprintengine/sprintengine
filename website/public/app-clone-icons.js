// The glyphs that the app clone draws with. Each one is the app's own inline
// SVG, copied from src/renderer/src/components (AppRail, AppIcons, CliIcon,
// PullRequestGlyph and the chat pills), so the clone wears the same marks.

const svg = (box, body, extra = '') => `<svg viewBox="${box}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`

const ICON = {
  claude: '<svg viewBox="0 0 248 248" aria-hidden="true"><path fill="#D97757" d="M52.4 162.9L98.8 136.9L99.5 134.6L98.8 133.3H96.5L88.7 132.9L62.2 132.2L39.3 131.2L17 130L11.4 128.8L6.2 121.9L6.7 118.4L11.4 115.3L18.2 115.8L33.1 116.9L55.5 118.4L71.7 119.4L95.7 121.9H99.5L100.1 120.3L98.8 119.4L97.8 118.4L74.6 102.7L49.5 86.2L36.4 76.6L29.4 71.8L25.8 67.3L24.3 57.4L30.7 50.3L39.3 50.9L41.5 51.5L50.3 58.2L69 72.7L93.4 90.7L97 93.6L98.4 92.7L98.7 92L97 89.3L83.8 65.3L69.6 40.8L63.3 30.7L61.6 24.6C61 22.1 60.6 20 60.6 17.4L67.8 7.5L71.9 6.2L81.7 7.5L85.8 11L91.9 25L101.7 46.8L117 76.6L121.5 85.5L123.9 93.6L124.8 96.1H126.3V94.7L127.6 77.9L129.9 57.4L132.2 30.9L132.9 23.5L136.6 14.5L144 9.6L149.7 12.3L154.4 19.1L153.8 23.5L151 41.6L145.5 70.1L142 89.3H144L146.4 86.8L156.1 74L172.3 53.7L179.4 45.7L187.8 36.8L193.2 32.5H203.3L210.7 43.7L207.4 55.1L197 68.3L188.3 79.6L175.9 96.2L168.2 109.6L168.9 110.7L170.7 110.5L198.8 104.5L213.9 101.8L232 98.7L240.1 102.5L241 106.4L237.9 114.3L218.5 119L195.8 123.6L162.1 131.6L161.7 131.9L162.1 132.5L177.4 133.9L183.9 134.3H199.8L229.4 136.5L237.2 141.6L241.8 147.9L241 152.7L229.1 158.7L213 155L175.4 146L162.6 142.8H160.8V143.8L171.5 154.4L191.2 172.1L215.8 195L217.1 200.7L213.9 205.2L210.6 204.7L188.9 188.4L180.5 181.1L161.7 165.1H160.4V166.8L164.8 173.2L187.8 207.8L188.9 218.4L187.3 221.8L181.3 224L174.8 222.8L161.2 203.8L147.3 182.5L136.1 163.3L134.7 164.2L128.1 235.4L125 239.1L117.9 241.8L111.9 237.3L108.7 230L111.9 215.5L115.7 196.5L118.8 181.5L121.6 162.9L123.3 156.6L123.1 156.2L121.8 156.4L107.7 175.8L86.3 204.7L69.4 222.8L65.3 224.4L58.3 220.8L58.9 214.3L62.9 208.5L86.3 178.7L100.4 160.2L109.6 149.5L109.5 148L109 147.9L46.7 188.5L35.6 189.9L30.8 185.4L31.4 178.1L33.7 175.8L52.4 162.9Z"/></svg>',
  home: svg('0 0 16 16', '<path d="M2.5 7.6 8 3l5.5 4.6V13a.5.5 0 0 1-.5.5H9.6V10H6.4v3.5H3a.5.5 0 0 1-.5-.5V7.6Z" stroke-width="1.4"/>'),
  extensions: svg('0 0 16 16', '<rect x="2.5" y="2.5" width="4.6" height="4.6" rx="1.1" stroke-width="1.4"/><rect x="8.9" y="2.5" width="4.6" height="4.6" rx="1.1" stroke-width="1.4"/><rect x="2.5" y="8.9" width="4.6" height="4.6" rx="1.1" stroke-width="1.4"/><rect x="8.9" y="8.9" width="4.6" height="4.6" rx="1.1" stroke-width="1.4"/>'),
  settings: svg('0 0 24 24', '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" stroke-width="1.6"/><circle cx="12" cy="12" r="3" stroke-width="1.6"/>'),
  back: svg('0 0 16 16', '<path d="M10 3.5 5.5 8l4.5 4.5" stroke-width="1.5"/>'),
  forward: svg('0 0 16 16', '<path d="M6 3.5 10.5 8 6 12.5" stroke-width="1.5"/>'),
  search: svg('0 0 16 16', '<circle cx="7" cy="7" r="4.3" stroke-width="1.5"/><path d="m10.2 10.2 3.3 3.3" stroke-width="1.5"/>'),
  sidebar: svg('0 0 24 24', '<rect x="4" y="5" width="16" height="14" rx="2.5" stroke-width="1.8"/><path d="M10 5v14" stroke-width="1.8"/>'),
  newChat: svg('0 0 24 24', '<path d="M12 4H6.5C5.4 4 4.5 4.9 4.5 6v11.5c0 1.1.9 2 2 2H18c1.1 0 2-.9 2-2V12" stroke-width="1.6"/><path d="M17.6 4a1.6 1.6 0 0 1 2.4 2.4l-7.3 7.3a2 2 0 0 1-.85.5l-2.4.66a.5.5 0 0 1-.62-.62l.66-2.4a2 2 0 0 1 .5-.85z" stroke-width="1.6"/>'),
  schedule: svg('0 0 16 16', '<circle cx="8" cy="8" r="5.6" stroke-width="1.4"/><path d="M8 4.9V8l2.1 1.4" stroke-width="1.4"/>'),
  folder: svg('0 0 16 16', '<path d="M2.5 4.5a1 1 0 0 1 1-1h3l1.4 1.6h4.6a1 1 0 0 1 1 1v6.4a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z" stroke-width="1.4"/>'),
  branch: svg('0 0 16 16', '<circle cx="4.5" cy="4" r="1.7" stroke-width="1.4"/><circle cx="4.5" cy="12" r="1.7" stroke-width="1.4"/><circle cx="11.5" cy="5.5" r="1.7" stroke-width="1.4"/><path d="M4.5 5.7v4.6M11.5 7.2c0 2.4-3.2 2.3-7 2.9" stroke-width="1.4"/>'),
  pr: svg('0 0 16 16', '<circle cx="4.5" cy="3.5" r="1.6" stroke-width="1.4"/><circle cx="4.5" cy="12.5" r="1.6" stroke-width="1.4"/><circle cx="11.5" cy="12.5" r="1.6" stroke-width="1.4"/><path d="M4.5 5.1v5.8M11.5 10.9V6.2a1.9 1.9 0 0 0-1.9-1.9H7.9M9.6 2.6 7.9 4.3l1.7 1.7" stroke-width="1.4"/>'),
  server: svg('0 0 16 16', '<circle cx="8" cy="8" r="1.6" stroke-width="1.4"/><path d="M5.2 5.2a4 4 0 0 0 0 5.6M10.8 5.2a4 4 0 0 1 0 5.6M3.1 3.1a6.9 6.9 0 0 0 0 9.8M12.9 3.1a6.9 6.9 0 0 1 0 9.8" stroke-width="1.4"/>'),
  skills: svg('0 0 24 24', '<path d="M11 3.5l1.9 5.1 5.1 1.9-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9z" stroke-width="1.9"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" stroke-width="1.9"/>'),
  mcp: svg('0 0 16 16', '<rect x="2.5" y="3" width="11" height="4" rx="1.2" stroke-width="1.4"/><rect x="2.5" y="9" width="11" height="4" rx="1.2" stroke-width="1.4"/><path d="M5 5h.01M5 11h.01" stroke-width="2"/>'),
  chevron: svg('0 0 12 12', '<path d="M4.5 2.5 8 6l-3.5 3.5" stroke-width="1.4"/>'),
  caret: svg('0 0 16 16', '<path d="M4 6l4 4 4-4" stroke-width="1.6"/>'),
  bulb: svg('0 0 16 16', '<path d="M6 12.5h4M6.6 14.5h2.8M8 1.8a4.4 4.4 0 0 0-2.6 8c.4.3.6.8.6 1.3v.4h4v-.4c0-.5.2-1 .6-1.3A4.4 4.4 0 0 0 8 1.8Z" stroke-width="1.4"/>'),
  prompt: svg('0 0 16 16', '<path d="M3.5 4.5 7 8l-3.5 3.5M8.5 11.5h4" stroke-width="1.4"/>'),
  edit: svg('0 0 16 16', '<path d="M10.6 2.9a1.4 1.4 0 0 1 2 2L6 11.5l-2.6.7.7-2.6z" stroke-width="1.4"/>'),
  html: svg('0 0 16 16', '<path d="M5.5 5 2.5 8l3 3M10.5 5l3 3-3 3" stroke-width="1.4"/>'),
  plus: svg('0 0 16 16', '<path d="M8 3.2v9.6M3.2 8h9.6" stroke-width="1.5"/>'),
  send: svg('0 0 16 16', '<path d="M8 12.8V3.6M4.3 7.3 8 3.6l3.7 3.7" stroke-width="1.6"/>'),
  minimise: svg('0 0 16 16', '<path d="M4 6l4 4 4-4" stroke-width="1.6"/>'),
  more: svg('0 0 16 16', '<path d="M3.5 8h.01M8 8h.01M12.5 8h.01" stroke-width="2.2"/>'),
  mic: svg('0 0 16 16', '<rect x="6" y="2" width="4" height="7.5" rx="2" stroke-width="1.4"/><path d="M3.8 7.8a4.2 4.2 0 0 0 8.4 0M8 12v2" stroke-width="1.4"/>'),
  terminal: svg('0 0 16 16', '<rect x="2" y="3" width="12" height="10" rx="2" stroke-width="1.3"/><path d="m4.8 6.3 1.9 1.7-1.9 1.7M8.4 10h2.8" stroke-width="1.3"/>'),
}

// The working mark: three dots that hop in turn, in the working green.
const WORKING = '<span class="ac-working"><i></i><i></i><i></i></span>'

// The task ring: a small progress ring whose arc shows how much is done.
function taskRing(done, total) {
  const c = 2 * Math.PI * 5.5
  return `<svg class="ac-ring" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="2" opacity=".3"/><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="${(c * done) / total} ${c}" transform="rotate(-90 8 8)"/></svg>`
}
