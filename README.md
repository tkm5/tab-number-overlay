# Tab Number Overlay

A Chrome extension that displays tab numbers in an overlay when holding the Meta (Cmd) key.

## Features

- Hold the Meta key (Cmd on Mac) for 300ms to display an overlay listing all tabs in the current window
- Each tab shows its number, favicon, and title
- Release the Meta key to dismiss the overlay
- Does not interfere with keyboard shortcuts (e.g., Cmd+Shift+4)

## Installation

1. Clone this repository
2. Open `chrome://extensions` in Chrome
3. Enable "Developer mode"
4. Click "Load unpacked"
5. Select the cloned folder

## Files

- `manifest.json` - Extension configuration
- `background.js` - Service worker for tab information retrieval
- `content.js` - Key event detection and overlay rendering
- `styles.css` - Overlay styles
