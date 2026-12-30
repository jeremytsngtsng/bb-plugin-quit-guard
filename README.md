# Quit Guard

Press ⌘Q twice to quit bb. The first press shows a message. A second press within 3 seconds quits. Holding the keys down does not quit.

## Install

```
bb plugin install git:https://github.com/jeremytsngtsng/bb-plugin-quit-guard
```

## Turn it off

Open Settings → Installed plugins, or run:

```
bb plugin config quit-guard set warnBeforeQuit false
```

## Limits

- It works in the macOS desktop app only.
- It does not catch Quit from the app menu or the Dock.
- It does not catch ⌘Q while a browser tab, DevTools or the log viewer has focus.
- When agents are running, bb's own quit dialog still follows. Its setting is `confirmDesktopQuit`.
