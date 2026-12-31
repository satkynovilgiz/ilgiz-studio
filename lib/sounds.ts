import { getPreferences } from "./preferences";

export type Sound = "open" | "close" | "notice" | "lock";

/** Notes of each sound in hertz, played one after another. */
const NOTES: Record<Sound, number[]> = {
  open: [520, 780],
  close: [620, 415],
  notice: [880, 1175],
  lock: [330],
};

let audio: AudioContext | null = null;

/** Short tones made in the browser, so there are no files to load. Silent unless turned on in Settings. */
export function play(sound: Sound) {
  if (!getPreferences().sounds) return;
  // Browsers only allow audio after a click or key press; until then this stays silent.
  if (!navigator.userActivation?.hasBeenActive) return;
  audio ??= new AudioContext();
  void audio.resume();
  NOTES[sound].forEach((frequency, i) => {
    const start = audio!.currentTime + i * 0.07;
    const tone = audio!.createOscillator();
    const volume = audio!.createGain();
    tone.type = "sine";
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(0.06, start + 0.01);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
    tone.connect(volume).connect(audio!.destination);
    tone.start(start);
    tone.stop(start + 0.2);
  });
}
