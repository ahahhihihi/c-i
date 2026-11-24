# Audio

Every sound file in this folder is picked up by the museum automatically. You don't need to change any code.

## 1. Interview voices (already done)

`chen-wei-1.mp3`, `alex-2.mp3`, and the rest are the answers the people give when you talk to them, one file per answer. They were made on this computer with **Kokoro**, a free voice model.

To remake them after you change the interview text in `src/data/dialogues.ts`:

```bash
node tools/export-lines.mjs                 # writes tools/lines.json
python tools/make-voices.py --force         # remakes every audio/<id>.mp3
```

Kokoro was installed in `~/.cache/tts/venv`, so first run `. ~/.cache/tts/venv/bin/activate`. If Hugging Face gives an error, put `HF_HUB_DISABLE_IMPLICIT_TOKEN=1` before the python command.

To replace a single answer with your own recording, save it here with the same name (for example `yuki-3.mp3`). `.mp3`, `.wav`, `.m4a` and `.ogg` all work. `make-voices.py` never overwrites a file unless you pass `--force`.

## 2. Audio guide (made by you, in NotebookLM)

NotebookLM makes a talk between two hosts about your sources. It sounds very natural, but it does not read a script word for word, and it always uses its own two voices. That makes it a poor fit for the interview answers, and a very good fit for an **audio guide**. Visitors press **G**, or the 🎧 button at the bottom left, to hear about the part of the museum they are standing in.

See `notebooklm/HOW-TO.md` for the steps and the exact text to paste. You will download up to six files and save them here:

| File | Plays in |
|---|---|
| `guide-intro.mp3` | Welcome area |
| `guide-skill.mp3` | Wing A, SKILL |
| `guide-time.mp3` | Wing B, TIME |
| `guide-speed.mp3` | Wing C, SPEED |
| `guide-backstage.mp3` | Backstage, RULES |
| `guide-outro.mp3` | Exit |

You can make just one long file instead and call it `guide.mp3`. It will play in the welcome area.

NotebookLM downloads are often `.wav` or `.m4a`. Those work too. Just rename them, for example to `guide-skill.m4a`.

After you add files, restart `npm run dev`, or run `npm run build` again.
