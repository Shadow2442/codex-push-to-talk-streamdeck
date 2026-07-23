; Codex / ChatGPT push-to-talk helper for Stream Deck.
; Stream Deck should send and hold F13 while the button is held.
;
; Press/hold F13:
;   1. Bring the ChatGPT/Codex window to the foreground.
;   2. Mute Windows speaker output so background audio is not transcribed.
;   3. Hold Ctrl+Shift+D to start dictation.
; Release F13:
;   1. Release Ctrl+Shift+D to stop dictation.
;   2. Wait briefly for transcription.
;   3. Press Enter to send.
;   4. Restore the previous Windows speaker mute state.

F13::
SoundGet, PreviousMasterMute, MASTER, MUTE
SoundSet, 1, MASTER, MUTE
WinActivate, ChatGPT ahk_exe ChatGPT.exe
WinWaitActive, ChatGPT ahk_exe ChatGPT.exe,, 2
Sleep 300
Send {Ctrl down}{Shift down}{d down}
KeyWait F13
Send {d up}{Shift up}{Ctrl up}
Sleep 5000
Send {Enter}
if (PreviousMasterMute = "Off")
    SoundSet, 0, MASTER, MUTE
else if (PreviousMasterMute = "On")
    SoundSet, 1, MASTER, MUTE
return
