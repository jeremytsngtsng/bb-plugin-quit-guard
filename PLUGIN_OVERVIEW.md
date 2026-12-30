⌘Q sits next to ⌘W and ⌘Tab, and one slip closes the whole app. Quit Guard asks for a second press first.

## What you get

- The first ⌘Q keeps bb open and shows "Press ⌘Q again to quit".
- A second ⌘Q within 3 seconds quits bb as usual.
- Holding the keys down does not count as a second press.
- One setting, **Warn before quitting with ⌘Q**, turns it off. It is on by default.

## How it works

The plugin listens for ⌘Q in the bb window. It needs no account or external service, and it sends no data anywhere.

bb has its own quit dialog for when agents are running. Quit Guard does not replace it. With agents running, you see the message first, then that dialog.

## Limits

- It works in the macOS desktop app only.
- It does not catch Quit from the app menu or the Dock.
- It does not catch ⌘Q while a browser tab, DevTools or the log viewer has focus.
