"""
Make one voice clip per interview answer with Kokoro (local, free, Apache 2.0).

  node tools/export-lines.mjs          # writes tools/lines.json
  python tools/make-voices.py          # writes audio/<id>.mp3

Needs: pip install "kokoro>=0.9.4" soundfile, and ffmpeg on the PATH.
Existing files are skipped, so recorded clips (e.g. from NotebookLM) are never overwritten.
Use --force to remake them all.
"""
import json, os, subprocess, sys, tempfile
import numpy as np
import soundfile as sf
from kokoro import KPipeline

# One voice per person. Kokoro's best English voices are American (a) and British (b).
VOICES = {
    'chen-wei':    ('a', 'am_michael', 1.0),
    'xiao-mei':    ('a', 'af_heart',   1.02),
    'zhang-ming':  ('a', 'am_fenrir',  0.96),
    'mr-zhou':     ('b', 'bm_george',  0.94),
    'alex':        ('a', 'am_puck',    1.03),
    'yuki':        ('a', 'af_bella',   0.98),
    'manager-liu': ('b', 'bm_fable',   0.97),
    'dev-zhang':   ('a', 'am_echo',    1.0),
}
# Spell some words the way they should sound
SAY = {'Kings?': 'Kings.', '2 AM': 'two A M', 'HoYoverse': 'Hoyo-verse', 'NetEase': 'Net Ease', 'Sanwa': 'Sahn-wah', 'ISBN': 'I S B N', 'QR': 'Q R', 'AI': 'A I'}

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lines = json.load(open(os.path.join(root, 'tools', 'lines.json')))
outdir = os.path.join(root, 'audio')
os.makedirs(outdir, exist_ok=True)
force = '--force' in sys.argv
pipes = {}

for ln in lines:
    out = os.path.join(outdir, f"{ln['id']}.mp3")
    if os.path.exists(out) and not force:
        print('skip', ln['id']); continue
    lang, voice, speed = VOICES[ln['speaker']]
    pipe = pipes.get(lang) or pipes.setdefault(lang, KPipeline(lang_code=lang))
    text = ln['text']
    for k, v in SAY.items():
        text = text.replace(k, v)
    parts = [a for _, _, a in pipe(text, voice=voice, speed=speed)]
    gap = np.zeros(int(24000 * 0.25), dtype=np.float32)
    audio = np.concatenate([gap] + [np.concatenate([p, gap]) for p in parts])
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp:
        sf.write(tmp.name, audio, 24000)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp.name, '-af', 'loudnorm=I=-16:TP=-1.5',
                        '-codec:a', 'libmp3lame', '-q:a', '3', out], check=True)
    os.unlink(tmp.name)
    print('made', ln['id'], f'{len(audio) / 24000:.1f}s')
