// The desktop that the app clone runs on: the card shows BuildDog's dawn
// wallpaper (app-clone-desktop.css), and a dock sits at the bottom. The dock
// holds BuildDog's own app icon, marked as running, and four plain icons of
// our own, all drawn in one style.

const DOCK_ICONS = {
  folder: '<path d="M5 9.5a2 2 0 0 1 2-2h5.2l2.3 2.6H25a2 2 0 0 1 2 2V22a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/>',
  terminal: '<rect x="4.5" y="6.5" width="23" height="19" rx="3.5"/><path d="m9.5 12.5 4 3.5-4 3.5M16.5 20h6"/>',
  browser: '<circle cx="16" cy="16" r="11"/><path d="m20.5 11.5-2.6 6.4-6.4 2.6 2.6-6.4z"/>',
  settings: '<circle cx="16" cy="16" r="3.6"/><path d="M16 5v3M16 24v3M5 16h3M24 16h3M8.2 8.2l2.1 2.1M21.7 21.7l2.1 2.1M8.2 23.8l2.1-2.1M21.7 10.3l2.1-2.1"/>',
}

function dockTile(name) {
  return `<span class="ac-dock-tile"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DOCK_ICONS[name]}</svg></span>`
}

function desktopHtml() {
  return `
  <div class="ac-dock-bar">
    ${dockTile('folder')}
    ${dockTile('browser')}
    <span class="ac-dock-app running"><img src="brand/stable-app-icon.svg" alt="" /></span>
    ${dockTile('terminal')}
    ${dockTile('settings')}
  </div>`
}
