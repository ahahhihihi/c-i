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
