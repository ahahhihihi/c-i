/**
 * Spoken answers.
 *
 * If a recorded clip exists for an answer (audio/<answer-id>.mp3, .wav,
 * .m4a or .ogg in the project root), it plays that. Otherwise it falls back
 * to the browser's built-in speech, with a stable voice per speaker.
 * Drop new files into audio/ and they are picked up automatically.
 */

const KEY = 'voice-enabled';

// Vite bundles every file in /audio and gives us its URL
const CLIP_URLS = import.meta.glob('/audio/*.{mp3,wav,m4a,ogg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const CLIPS = new Map<string, string>();
for (const [path, url] of Object.entries(CLIP_URLS)) {
  const name = path.split('/').pop()!.replace(/\.(mp3|wav|m4a|ogg)$/i, '');
  CLIPS.set(name, url);
}

let player: HTMLAudioElement | null = null;

export interface SpeakOptions {
  /** Answer id. If a clip with this name exists, it is played. */
  id?: string;
  onStart?: (durationMs: number | null) => void;
  onEnd?: () => void;
}

export const speech = {
  supported(): boolean {
    return CLIPS.size > 0 || (typeof window !== 'undefined' && 'speechSynthesis' in window);
  },

  enabled(): boolean {
    return this.supported() && localStorage.getItem(KEY) !== '0';
  },

  setEnabled(on: boolean): void {
    localStorage.setItem(KEY, on ? '1' : '0');
    if (!on) this.stop();
  },

  hasClip(id: string): boolean {
    return CLIPS.has(id);
  },

  clipUrl(id: string): string | undefined {
    return CLIPS.get(id);
  },

  stop(): void {
    if (player) { player.onended = null; player.pause(); player = null; }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  },

  speak(text: string, speaker: string, opts: SpeakOptions = {}): void {
    this.stop();
    if (!this.enabled()) { opts.onEnd?.(); return; }

    const url = opts.id ? CLIPS.get(opts.id) : undefined;
    if (url) {
      const a = new Audio(url);
      player = a;
      a.onloadedmetadata = () => opts.onStart?.(isFinite(a.duration) ? a.duration * 1000 : null);
      a.onended = () => { if (player === a) player = null; opts.onEnd?.(); };
      a.onerror = () => { if (player === a) player = null; this.speakSynth(text, speaker, opts); };
      void a.play().catch(() => this.speakSynth(text, speaker, opts));
      return;
    }
    this.speakSynth(text, speaker, opts);
  },

  speakSynth(text: string, speaker: string, opts: SpeakOptions = {}): void {
    if (!('speechSynthesis' in window)) { opts.onEnd?.(); return; }
    const synth = window.speechSynthesis;
    synth.cancel();
    let h = 0;
    for (const ch of speaker) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const u = new SpeechSynthesisUtterance(text);
    const voices = synth.getVoices().filter(v => v.lang.toLowerCase().startsWith('en'));
    if (voices.length) u.voice = voices[h % voices.length];
    u.pitch = 0.85 + (h % 5) * 0.1;
    u.rate = 0.98;
    opts.onStart?.(null);
    if (opts.onEnd) { u.onend = () => opts.onEnd!(); u.onerror = () => opts.onEnd!(); }
    synth.speak(u);
  },
};
