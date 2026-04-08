# Tab Nav Shortcuts (useful for vertical tabs in Chrome)

Custom keyboard shortcuts for switching between tabs in Chrome. Especially handy if you use vertical tabs, where Chrome's built-in Ctrl+Tab (cycle in most-recently-used order) and Ctrl+PageUp/PageDown feel unnatural.

**No permissions required.** This extension does not access any websites or browsing data.

## Default Shortcuts

| Action | Mac | Windows/Linux |
|---|---|---|
| Previous tab | Opt+Shift+Up | Alt+Shift+Up |
| Next tab | Opt+Shift+Down | Alt+Shift+Down |
| First tab | *Not set* | *Not set* |
| Last tab | Opt+Shift+0 | Alt+Shift+0 |

Navigation wraps around: pressing "next" on the last tab jumps to the first, and vice versa.

All shortcuts are customizable at `chrome://extensions/shortcuts`.

## Install

1. Download or clone this repo
2. Open `chrome://extensions`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked** and select this folder

## Why?

Chrome's built-in tab shortcuts (Ctrl+1-8, Ctrl+Tab) are designed for horizontal tab bars. With vertical tabs, you want Up/Down navigation that matches the visual layout. Other extensions that do this tend to request broad site access permissions they don't need. This one uses only `chrome.tabs` — zero permissions.
