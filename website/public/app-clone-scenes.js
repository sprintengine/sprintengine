// Scene 1: a conversation in which Claude Code charts a frame-time log and
// the chart renders inline in its reply. Every part that arrives in turn
// carries `data-beat`, and app-clone-play.js shows the beats one by one.

const ASK = 'The frame-time log from last night’s soak run is in perf/frames.csv. Chart it inline so I can see where the spikes are.'

const REPLY_1 = 'Here is last night’s soak run. Frame time holds near 9 ms, but it jumps past the 16.7 ms budget three times.'
const REPLY_2 = 'Each spike lands within a second of an autosave, at 0:40, 1:20 and 1:52. Moving the save off the main thread should flatten all three.'

function stepRow(glyph, title, path, time) {
  return `<div class="ac-step">${glyph}<span class="ac-step-title">${title}</span><span class="ac-step-path">${path}</span><span class="ac-step-time">${time}</span>${ICON.chevron}</div>`
}

function chatSceneHtml() {
  return `
  <div class="ac-chat">
    <div class="ac-column ac-transcript ac-follow">
      <div class="ac-ask" data-beat="1"><div class="ac-bubble">${ASK}</div></div>
      <div class="ac-turn">
        <div class="ac-fold ac-thought" data-beat="2">${ICON.bulb}<span class="ac-fold-label"><span class="live">Thinking</span><span class="done">Thought for 6s</span></span><span class="ac-fold-preview">The CSV has a timestamp and a frame time in milliseconds on each row.</span>${ICON.chevron}</div>
        <div class="ac-fold ac-ran open" data-beat="3">${ICON.prompt}<span class="ac-fold-label"><span class="live">Running</span><span class="done">Ran 2 commands</span></span>${ICON.chevron}</div>
        <div class="ac-steps" data-beat="3">
          ${stepRow(ICON.prompt, 'Ran head', '-n 3 perf/frames.csv', '0.1s')}
          ${stepRow(ICON.prompt, 'Ran python3', 'scripts/frame_stats.py perf/frames.csv', '1.4s')}
        </div>
        <p class="ac-reply" data-beat="4">${REPLY_1}</p>
        <div class="ac-visual" data-beat="5">
          <div class="ac-visual-head">${ICON.html}<span>Visual</span></div>
          <div class="ac-visual-body">${chartHtml()}</div>
        </div>
        <p class="ac-reply" data-beat="6">${REPLY_2}</p>
        <div class="ac-turn-meta" data-beat="6">38s · 3 steps · 10:15</div>
      </div>
    </div>
    <div class="ac-column ac-dock">
      <div class="ac-pills">
        <span class="ac-pill" style="--pill: var(--sem-color-pill-agents)"><span class="ac-pill-logos"><i>${ICON.claude}</i><i>${ICON.claude}</i></span><b>2</b>agents</span>
        <span class="ac-pill" style="--pill: var(--sem-color-pill-tasks)"><span class="ac-pill-glyph ac-tasks">${taskRing(1, 3)}</span>Tasks<b class="ac-tasks-count">1/3</b></span>
        <span class="ac-pill" style="--pill: var(--sem-color-pill-pr)"><span class="ac-pill-glyph">${ICON.pr}</span>#214 open</span>
        <span class="ac-pill" style="--pill: var(--sem-color-pill-running)"><span class="ac-pill-glyph">${ICON.server}</span><code>:5173</code></span>
        <span class="ac-pills-gap"></span>
        <span class="ac-pill" style="--pill: var(--sem-color-pill-mcp)"><span class="ac-pill-glyph">${ICON.mcp}</span>MCP<b>3</b></span>
        <span class="ac-pill" style="--pill: var(--sem-color-pill-skills)"><span class="ac-pill-glyph">${ICON.skills}</span>Skills<b>12</b></span>
        <span class="ac-pill-min">${ICON.minimise}</span>
      </div>
      <div class="ac-composer">
        <div class="ac-field"><span class="ac-placeholder">Ask anything. / for commands and skills</span></div>
        <div class="ac-composer-row">
          <span class="ac-plus">${ICON.plus}</span>
          <span class="ac-grow"></span>
          <span class="ac-model"><span class="ac-model-logo">${ICON.claude}</span>Opus 5.5<span class="ac-effort">· high</span><span class="ac-caret">${ICON.caret}</span></span>
          <span class="ac-send">${ICON.send}</span>
        </div>
      </div>
    </div>
  </div>`
}
