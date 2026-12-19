let context: AudioContext | undefined;
let enabled = false;
let last = -Infinity;

// A short, damped two-part tone. Never create audio from hover.
export function chime(hz: number) {
  const audio = context;
  if (!enabled || !audio || audio.state !== "running" || document.hidden) return;
  const now = audio.currentTime;
  if (now - last < .045) return;
  last = now;
  for (const ratio of [1, 2.01]) {
    const voice = audio.createOscillator();
    const volume = audio.createGain();
    voice.frequency.value = hz * ratio;
    volume.gain.setValueAtTime(0, now);
    volume.gain.linearRampToValueAtTime(.042 / ratio, now + .006);
    volume.gain.exponentialRampToValueAtTime(.0001, now + .19);
    voice.connect(volume).connect(audio.destination);
    voice.start(now);
    voice.stop(now + .2);
  }
}

let pending: AbortController | undefined;

export function setSound(on: boolean) {
  pending?.abort();
  enabled = on;
  if (!on) return true;

  try {
    const audio = context ??= new AudioContext();
    const start = new AbortController();
    pending = start;
    const options = { signal: start.signal };

    function playOnce() {
      if (audio.state !== "running" || document.hidden) return;
      start.abort();
      chime(660);
    }

    // Autoplay can leave a new context suspended until a trusted gesture.
    function resume(event?: Event) {
      if (event?.target instanceof Element && event.target.closest(".sound-switch")) return;
      if (audio.state === "suspended") void audio.resume().catch(() => {});
    }

    audio.addEventListener("statechange", playOnce, options);
    document.addEventListener("visibilitychange", playOnce, options);
    window.addEventListener("click", resume, options);
    window.addEventListener("keydown", resume, options);
    playOnce();
    if (navigator.userActivation?.isActive) resume();
    return true;
  } catch {
    enabled = false;
    return false;
  }
}

let paper: AudioBuffer | undefined;

// Cache a short burst of noise with two soft creases and a quieter tail.
export function rustle() {
  const audio = context;
  if (!enabled || !audio || audio.state !== "running" || document.hidden) return;
  const now = audio.currentTime;
  if (now - last < .06) return;
  last = now;
  if (!paper) {
    paper = audio.createBuffer(1, Math.ceil(audio.sampleRate * .105), audio.sampleRate);
    const samples = paper.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
      const ms = i * 1000 / audio.sampleRate;
      const crease = (center: number, width: number) => Math.exp(-(((ms - center) / width) ** 2));
      const envelope = .55 * crease(18, 8) + crease(43, 12) + .42 * crease(71, 13);
      samples[i] = (Math.random() * 2 - 1) * envelope * .055;
    }
  }
  const source = audio.createBufferSource();
  source.buffer = paper;
  source.playbackRate.value = .93 + Math.random() * .14;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1750, now);
  filter.frequency.exponentialRampToValueAtTime(880, now + .095);
  filter.Q.value = 1.1;
  source.connect(filter).connect(audio.destination);
  source.start();
}
