import { useRef } from "react";

function rand01(): number {
  return Math.random();
}

export function usePaperSound() {
  const ctxRef = useRef<AudioContext | null>(null);

  function getCtx(): AudioContext {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function playSwipe(delayMs: number, pitchFactor: number, volume: number) {
    const ctx = getCtx();
    const t0 = ctx.currentTime + Math.max(0, delayMs) / 1000;
    const dur = 0.105;

    const bufLen = Math.ceil(ctx.sampleRate * (dur + 0.025));
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = rand01() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 3500 * pitchFactor;
    bp.Q.value = 1.5;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1800 * pitchFactor;

    const hs = ctx.createBiquadFilter();
    hs.type = "highshelf";
    hs.frequency.value = 5800;
    hs.gain.value = 6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume * 0.42, t0 + 0.008);
    gain.gain.setValueAtTime(volume * 0.42, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(hs);
    hs.connect(gain);
    gain.connect(ctx.destination);

    src.start(t0);
    src.stop(t0 + dur + 0.015);
  }

  function play(numImages: number) {
    const count = Math.min(numImages, 7);
    for (let i = 0; i < count; i++) {
      const baseDelay = i * 42;
      const jitter = rand01() * 14 - 7;
      const delayMs = baseDelay + jitter;

      const pitch = 0.80 + rand01() * 0.42;
      const vol = 0.70 + rand01() * 0.30;

      playSwipe(delayMs, pitch, vol);
    }
  }

  return { play };
}
