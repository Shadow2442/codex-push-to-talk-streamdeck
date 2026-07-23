# Codex Push-to-Talk for Stream Deck

Turn a Stream Deck button into a push-to-talk control for the ChatGPT/Codex desktop app on Windows.

Hold the button, speak, release, and the script stops dictation, waits for transcription, sends the message, and restores your audio. It also mutes system audio while you speak so YouTube, music, or meetings do not leak into your prompt.

## What It Does

- Uses a Stream Deck `Hotkey Hold` button as the trigger.
- Uses `F13` as a clean automation key that normal keyboards rarely use.
- Brings the ChatGPT/Codex desktop window to the foreground.
- Holds `Ctrl+Shift+D` to use the app's dictation mode.
- Mutes speaker output while dictation is active.
- Restores the previous mute state afterward.
- Waits for transcription to finish, then presses `Enter`.

## Requirements

- Windows 10/11
- ChatGPT/Codex desktop app
- Elgato Stream Deck
- Stream Deck Marketplace plugin: `Hotkey Hold`
- AutoHotkey v1.1

## Quick Setup

1. Install AutoHotkey v1.1 from [autohotkey.com](https://www.autohotkey.com/).
2. Install the Stream Deck `Hotkey Hold` plugin.
3. Download `codex-push-to-talk.ahk` from this repo.
4. Double-click `codex-push-to-talk.ahk` to run it.
5. In Stream Deck, create a button:
   - Action: `Hotkey Hold`
   - Hotkey: `F13`
6. Hold the Stream Deck button and talk.

If you edit the script manually, or let Codex/another AI assistant change it for you, reload the running AutoHotkey script afterward:

```text
Right-click the green AutoHotkey tray icon -> Reload Script
```

## Stream Deck Setup

Do not put `Hotkey Hold` inside a normal Multi-Action. The action itself must be the button, because the script needs to see `F13 down` when you press and `F13 up` when you release.

Correct chain:

```text
Stream Deck Hotkey Hold
-> F13 is held while the button is held
-> AutoHotkey sees F13 down/up
-> ChatGPT/Codex dictation starts/stops
```

## Timing

The default transcription buffer is `5000 ms`.

If messages send too early after long dictation, increase this line:

```ahk
Sleep 5000
```

If it feels slow, reduce it to `3000` or `4000`.

## Troubleshooting

### Nothing happens

Make sure the AutoHotkey script is running. You should see the green AutoHotkey tray icon.

If you recently edited the script, right-click the green AutoHotkey tray icon and choose `Reload Script`.

### Dictation flashes and stops immediately

You are probably using a normal Stream Deck `Hotkey` action instead of `Hotkey Hold`.

### It sends before transcription appears

Increase the final `Sleep 5000` buffer.

### It activates the wrong window

The script targets:

```ahk
ChatGPT ahk_exe ChatGPT.exe
```

If your desktop app uses a different title or process name, adjust the `WinActivate` line.

## Files

- `codex-push-to-talk.ahk` - main tested script for AutoHotkey v1.1
- `scripts/codex-push-to-talk-v1.ahk` - same v1 script copy
- `scripts/codex-push-to-talk-v2.ahk` - AutoHotkey v2 version
- `docs/` - simple GitHub Pages site

## Safety Notes

This script sends keyboard input and changes the Windows master mute state. It restores the previous mute state after sending, but you should test it with non-sensitive content first.

## License

MIT
