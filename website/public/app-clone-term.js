// Scene 2: a workspace with two terminals side by side. The left one runs
// Claude Code, which writes a test. The right one runs the dev server, and
// the tests stream their results under it. Each line carries `data-t`, the
// moment in the scene (in seconds) when it appears.

const C = {
  dim: (s) => `<span class="t-dim">${s}</span>`,
  b: (s) => `<span class="t-b">${s}</span>`,
  green: (s) => `<span class="t-green">${s}</span>`,
  red: (s) => `<span class="t-red">${s}</span>`,
  yellow: (s) => `<span class="t-yellow">${s}</span>`,
  cyan: (s) => `<span class="t-cyan">${s}</span>`,
  claude: (s) => `<span class="t-claude">${s}</span>`,
}

const line = (t, html = '&nbsp;', cls = '') => `<div class="tl ${cls}" data-t="${t}">${html}</div>`

function claudeTuiHtml() {
  return `
    ${line(0, `<div class="t-box">${C.claude('✻')} ${C.b('Welcome to Claude Code')}<br>${C.dim('  /help for help')}<br>${C.dim('  cwd: /Users/dev/orbit')}</div>`)}
    ${line(0)}
    ${line(0.6, `${C.dim('&gt;')} <span class="t-type" data-text="Add a test that fails when a frame takes longer than 16.7 ms"></span>`)}
    ${line(3.2)}
    ${line(3.4, `${C.claude('✻')} ${C.claude('Thinking…')} ${C.dim('(2s · esc to interrupt)')}`, 'until-4')}
    ${line(4.6, `${C.b('●')} I’ll add a budget test next to the soak harness.`)}
    ${line(4.6)}
    ${line(5.4, `${C.green('●')} ${C.b('Write')}(test/budget.test.ts)`)}
    ${line(5.6, `  ${C.dim('⎿')}  Wrote 24 lines`)}
    ${line(5.6)}
    ${line(6.6, `${C.green('●')} ${C.b('Bash')}(npx vitest run budget)`)}
    ${line(8.2, `  ${C.dim('⎿')}  ${C.red('1 failed')}, ${C.green('2 passed')}`)}
    ${line(8.2)}
    ${line(9.0, `${C.b('●')} The autosave frame takes 23.5 ms. I’ll move the save to a worker.`)}
    ${line(9.0)}
    ${line(10.0, `${C.green('●')} ${C.b('Update')}(src/save/autosave.ts)`)}
    ${line(10.2, `  ${C.dim('⎿')}  18 additions, 6 removals`)}
    ${line(10.2)}
    ${line(11.6, `${C.green('●')} ${C.b('Bash')}(npx vitest run budget)`)}
    ${line(12.6, `  ${C.dim('⎿')}  ${C.green('3 passed')}`)}
    ${line(12.6)}
    ${line(13.2, `${C.b('●')} Every frame is inside the budget now. The slowest is 12.9 ms.`)}
    ${line(13.2)}
    ${line(13.4, `<div class="t-input">${C.dim('&gt;')} </div>`)}
    ${line(13.4, C.dim('  ? for shortcuts'))}
  `
}

function devServerHtml() {
  return `
    ${line(0, `${C.dim('$')} npm run dev`)}
    ${line(0)}
    ${line(0.3, `  ${C.green(C.b('VITE'))} ${C.green('v7.1.3')}  ${C.dim('ready in')} ${C.b('412')} ${C.dim('ms')}`)}
    ${line(0.3)}
    ${line(0.4, `  ${C.green('➜')}  ${C.b('Local')}:   ${C.cyan('http://localhost:5173/')}`)}
    ${line(0.4, `  ${C.green('➜')}  ${C.dim('Network: use --host to expose')}`)}
    ${line(0.4)}
    ${line(1.2, ` ${C.cyan(C.b('DEV'))}  ${C.dim('v3.2.4')} vitest watching`)}
    ${line(1.2)}
    ${line(1.8, ` ${C.green('✓')} soak.test.ts ${C.dim('(6 tests) 41ms')}`)}
    ${line(2.1, ` ${C.green('✓')} octree.test.ts ${C.dim('(12 tests) 88ms')}`)}
    ${line(2.4, ` ${C.green('✓')} trails.test.ts ${C.dim('(4 tests) 9ms')}`)}
    ${line(5.9, ` ${C.yellow('❯')} budget.test.ts ${C.dim('(3 tests |')} ${C.red('1 failed')}${C.dim(')')}`)}
    ${line(6.2, `   ${C.green('✓')} keeps the median under 10 ms`)}
    ${line(6.4, `   ${C.green('✓')} keeps the 99th under 14 ms`)}
    ${line(6.6, `   ${C.red('×')} keeps every frame in budget`)}
    ${line(6.8, `     ${C.red('→ expected 23.5 to be ≤ 16.7')}`)}
    ${line(6.8)}
    ${line(7.2, ` ${C.dim('Test Files')}  ${C.red(C.b('1 failed'))} ${C.dim('|')} ${C.green(C.b('3 passed'))} ${C.dim('(4)')}`)}
    ${line(7.2, `      ${C.dim('Tests')}  ${C.red(C.b('1 failed'))} ${C.dim('|')} ${C.green(C.b('24 passed'))} ${C.dim('(25)')}`)}
    ${line(7.2)}
    ${line(10.4, `${C.dim('12:04:31')} ${C.cyan(C.b('[vite]'))} ${C.green('hmr update')} ${C.dim('/src/save/autosave.ts')}`)}
    ${line(10.4)}
    ${line(10.8, ` ${C.b(C.cyan('RERUN'))}  ${C.dim('src/save/autosave.ts')}`)}
    ${line(10.8)}
    ${line(11.4, ` ${C.green('✓')} budget.test.ts ${C.dim('(3 tests) 14ms')}`)}
    ${line(11.4)}
    ${line(11.6, ` ${C.dim('Test Files')}  ${C.green(C.b('4 passed'))} ${C.dim('(4)')}`)}
    ${line(11.6, `      ${C.dim('Tests')}  ${C.green(C.b('25 passed'))} ${C.dim('(25)')}`)}
  `
}

function termCard(title, glyph, body, focused) {
  return `
  <div class="ac-term${focused ? ' focused' : ''}">
    <div class="ac-term-strip"><span class="ac-term-tab">${glyph}${title}</span></div>
    <div class="ac-term-screen">${body}</div>
  </div>`
}

// Claude Code runs where the chat was, in the app window.
function termSceneHtml() {
  return `<div class="ac-terms">${termCard('claude', `<span class="ac-term-glyph">${ICON.claude}</span>`, claudeTuiHtml(), true)}</div>`
}

// The dev server runs in a second, smaller app window that stands in front
// of the first, lower down and to the right, and runs off the card's edge.
function devWindowHtml() {
  return `
  <div class="ac-devwin">
    <div class="ac-lights"><i></i><i></i><i></i></div>
    ${termCard('npm run dev', `<span class="ac-term-glyph">${ICON.terminal}</span>`, devServerHtml(), false)}
  </div>`
}
