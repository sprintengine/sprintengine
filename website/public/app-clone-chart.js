// The chart that the agent in scene 1 draws inline in its reply: frame time
// over a two-hour soak run, with the 16.7 ms budget and the three spikes that
// follow each autosave. One series, so the title names it and there is no
// legend. The data is made up for the demo, from a fixed seed, so every
// visitor sees the same run.

function frameTimes() {
  let seed = 7
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const spikes = { 80: 23.5, 81: 18.2, 160: 21.4, 161: 17.1, 224: 25.8, 225: 19.4 }
  const out = []
  for (let i = 0; i < 240; i++) {
    const drift = 0.6 * Math.sin(i / 23) + 0.4 * Math.sin(i / 7)
    out.push(spikes[i] ?? 9 + drift + (rand() - 0.5) * 2.2)
  }
  return out
}

let chartCount = 0

function chartHtml() {
  const fill = `ac-fill-${++chartCount}`
  const data = frameTimes()
  const W = 584, H = 196, L = 30, R = 8, T = 10, B = 22
  const x = (i) => L + (i / (data.length - 1)) * (W - L - R)
  const y = (v) => T + (1 - v / 28) * (H - T - B)
  const line = data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')
  const area = `${line}L${x(data.length - 1)} ${y(0)}L${x(0)} ${y(0)}Z`
  const grid = [0, 8, 16, 24].map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${L - 8}" y="${y(v) + 3.5}" text-anchor="end">${v}</text>`).join('')
  const ticks = ['0:00', '0:30', '1:00', '1:30', '2:00'].map((t, k) => `<text x="${x((k * 239) / 4)}" y="${H - 4}" text-anchor="${k === 0 ? 'start' : k === 4 ? 'end' : 'middle'}">${t}</text>`).join('')
  const peaks = [80, 160, 224].map((i, k) => `<g class="ac-peak" style="--k:${k}"><circle cx="${x(i)}" cy="${y(data[i])}" r="4"/><text x="${x(i)}" y="${y(data[i]) - 9}" text-anchor="middle">${data[i].toFixed(1)} ms</text></g>`).join('')
  return `
  <div class="ac-chart">
    <div class="ac-chart-head">
      <div><b>Frame time over the overnight soak</b><span>7,200 frames in two hours</span></div>
      <div class="ac-chart-stat"><b>9.1 ms</b><span>median</span></div>
      <div class="ac-chart-stat"><b>3</b><span>spikes over budget</span></div>
    </div>
    <svg viewBox="0 0 ${W} ${H}" class="ac-chart-plot" aria-hidden="true">
      <defs><linearGradient id="${fill}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c84fa" stop-opacity=".28"/><stop offset="1" stop-color="#0c84fa" stop-opacity="0"/></linearGradient></defs>
      ${grid}${ticks}
      <line x1="${L}" x2="${W - R}" y1="${y(16.7)}" y2="${y(16.7)}" class="budget"/>
      <text x="${L + 6}" y="${y(16.7) - 5}" class="budget-label">16.7 ms budget</text>
      <path d="${area}" fill="url(#${fill})" class="ac-area"/>
      <path d="${line}" pathLength="1" class="ac-line"/>
      ${peaks}
    </svg>
  </div>`
}
