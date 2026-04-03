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

  function playSwipe(
    delayMs: number,
    pitchFactor: number,
    volume: number,
    addBass: boolean,
  ) {
    const ctx = getCtx();
    const t0 = ctx.currentTime + Math.max(0, delayMs) / 1000;
    const dur = 0.16 + rand01() * 0.04;

    const bufLen = Math.ceil(ctx.sampleRate * (dur + 0.04));
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = rand01() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 380 * pitchFactor;
    hp.Q.value = 0.5;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1150 * pitchFactor;
    bp.Q.value = 0.75;

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 4000 * pitchFactor;
    lp.Q.value = 0.5;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume * 0.38, t0 + 0.024);
    gain.gain.setValueAtTime(volume * 0.38, t0 + 0.048);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(lp);
    lp.connect(gain);
    gain.connect(ctx.destination);

    src.start(t0);
    src.stop(t0 + dur + 0.025);

    if (addBass) {
      const bassLen = Math.ceil(ctx.sampleRate * 0.14);
      const bassBuf = ctx.createBuffer(1, bassLen, ctx.sampleRate);
      const bassData = bassBuf.getChannelData(0);
      for (let i = 0; i < bassLen; i++) {
        bassData[i] = rand01() * 2 - 1;
      }
      const bassSrc = ctx.createBufferSource();
      bassSrc.buffer = bassBuf;

      const bassLp = ctx.createBiquadFilter();
      bassLp.type = "lowpass";
      bassLp.frequency.value = 300;
      bassLp.Q.value = 1.2;

      const bassGain = ctx.createGain();
      bassGain.gain.setValueAtTime(0.0001, t0);
      bassGain.gain.linearRampToValueAtTime(volume * 0.25, t0 + 0.018);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);

      bassSrc.connect(bassLp);
      bassLp.connect(bassGain);
      bassGain.connect(ctx.destination);
      bassSrc.start(t0);
      bassSrc.stop(t0 + 0.16);
    }
  }

  function play(numImages: number) {
    const count = Math.min(numImages, 7);
    // overall volume is 30 % of original; fade each subsequent swipe by 12 %
    const baseVol = (0.28 + (count / 7) * 0.52) * 0.30;

    for (let i = 0; i < count; i++) {
      const baseDelay = i * 70;
      const jitter = rand01() * 20 - 10;
      const delayMs = baseDelay + jitter;

      const pitch = 0.82 + rand01() * 0.38;
      const fadeFactor = Math.pow(0.88, i);          // each swipe 12 % quieter
      const vol = baseVol * (0.72 + rand01() * 0.28) * fadeFactor;

      const addBass = count >= 5 && i === count - 1;
      playSwipe(delayMs, pitch, vol, addBass);
    }
  }

  return { play };
}
