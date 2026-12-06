// The phone that stands beside the window on wide screens. It is drawn after
// the mobile app's conversation screen (mobile/src/features/conversations)
// and mirrors whichever scene the window is playing: the same beats and the
// same terminal moments drive both.

function phoneHeader(title, place) {
  return `
  <div class="ap-head">
    <span class="ap-circle">${ICON.back}</span>
    <div class="ap-title"><b>${title}</b><span class="ap-sub"><i>${ICON.folder}</i>orbit<i class="ap-term">${ICON.terminal}</i>${place}<i>${ICON.claude}</i>Opus 5.5</span></div>
    <span class="ap-circle">${ICON.more}</span>
  </div>`
}

function phoneComposer(branch) {
  return `
  <div class="ap-dock">
    <div class="ap-composer">
      <div class="ap-input">Reply…</div>
      <div class="ap-controls"><span class="ap-round">${ICON.plus}</span><span class="ac-grow"></span><span class="ap-model"><i>${ICON.claude}</i>Opus 5.5<i class="ap-caret">${ICON.caret}</i></span><span class="ap-round ring">${ICON.mic}</span><span class="ap-send">${ICON.send}</span></div>
    </div>
    <div class="ap-strip"><i class="ap-term">${ICON.terminal}</i><code>${branch}</code><span class="ac-grow"></span><i>${ICON.pr}</i>PR #214</div>
  </div>`
}

function phoneChatHtml() {
  return `
  <div class="ap-scene ap-scene-chat">
    ${phoneHeader('Chart the frame times', 'mac-mini')}
    <div class="ap-feed ac-follow">
      <div class="ap-bubble" data-beat="1">${ASK}</div>
      <div class="ap-step" data-beat="2">${ICON.bulb}<span>Thought for 6s</span></div>
      <div class="ap-step" data-beat="3">${ICON.prompt}<span>Ran 2 commands</span><em>1.5s</em></div>
      <p class="ap-text" data-beat="4">${REPLY_1}</p>
      <div class="ap-visual" data-beat="5">${chartHtml()}</div>
      <p class="ap-text" data-beat="6">${REPLY_2}</p>
    </div>
    ${phoneComposer('agent/frame-chart')}
  </div>`
}

function phoneTermHtml() {
  const out = (t, html) => `<div class="tl" data-t="${t}">${html}</div>`
  return `
  <div class="ap-scene ap-scene-term">
    ${phoneHeader('Dev server and tests', 'mac-mini')}
    <div class="ap-feed ac-follow">
      <div class="ap-bubble tl" data-t="2.8">Add a test that fails when a frame takes longer than 16.7 ms</div>
      <div class="ap-step tl" data-t="5.6">${ICON.edit}<span>Wrote</span><code>budget.test.ts</code></div>
      <div class="ap-step tl" data-t="6.6">${ICON.prompt}<span>Ran</span><code>npx vitest run budget</code><em class="bad">exit 1</em></div>
      <div class="ap-cmd tl" data-t="6.6">
        <div class="ap-cmd-head">$ npx vitest run budget</div>
        <div class="ap-cmd-body">${out(7.2, `${C.green('✓')} keeps the median under 10 ms`)}${out(7.4, `${C.green('✓')} keeps the 99th under 14 ms`)}${out(7.6, `${C.red('×')} keeps every frame in budget`)}${out(7.8, `  ${C.red('expected 23.5 to be ≤ 16.7')}`)}</div>
      </div>
      <p class="ap-text tl" data-t="9">The autosave frame takes 23.5 ms. I’ll move the save to a worker.</p>
      <div class="ap-step tl" data-t="10.2">${ICON.edit}<span>Edited</span><code>autosave.ts</code></div>
      <div class="ap-step tl" data-t="12.6">${ICON.prompt}<span>Ran</span><code>npx vitest run budget</code><em>3 passed</em></div>
      <p class="ap-text tl" data-t="13.2">Every frame is inside the budget now. The slowest is 12.9 ms.</p>
    </div>
    ${phoneComposer('main')}
  </div>`
}

function phoneHtml() {
  return `
  <div class="ac-phone" hidden>
    <div class="ap-screen">
      <div class="ap-status"><b>9:41</b><span class="ap-island"></span><span class="ap-bars"><i></i><i></i><i></i><i></i><u></u></span></div>
      ${phoneChatHtml()}
      ${phoneTermHtml()}
    </div>
  </div>`
}
