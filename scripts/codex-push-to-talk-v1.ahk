; Codex / ChatGPT push-to-talk helper for Stream Deck.
; AutoHotkey v1.1
; Stream Deck should send and hold F13 while the button is held.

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
