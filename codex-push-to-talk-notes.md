# Codex Push-To-Talk Project Notes

This project uses a Stream Deck button as a push-to-talk control for Codex/ChatGPT Desktop on Windows.

## Files

- Script: `codex-push-to-talk.ahk`

## Stream Deck

- Button action: `Hotkey Hold`
- Hotkey: `F13`
- Do not put this inside a normal Multi-Action. The button must hold `F13` down while pressed and release `F13` when released.

## AutoHotkey Behavior

The AutoHotkey script listens for `F13`.

On press:

1. Activates the `ChatGPT` window using `ChatGPT.exe`.
2. Saves the current Windows master mute state.
3. Mutes Windows speaker output so background audio is not transcribed.
4. Waits briefly.
5. Holds `Ctrl+Shift+D` to start Codex/ChatGPT dictation.

On release:

1. Releases `Ctrl+Shift+D` to stop dictation.
2. Waits `5000 ms` for transcription to finish.
3. Presses `Enter` to send.
4. Restores the previous Windows master mute state.

## Current Timing

- Foreground wait: `300 ms`
- Transcription buffer after release: `5000 ms`

If messages send too early, increase the final `Sleep 5000` value. If sending feels sluggish, lower it.

## Important

AutoHotkey must be running for the Stream Deck button to do anything useful. The green AutoHotkey tray icon indicates the script is active. After editing the script, reload it from the tray icon or restart the script.
