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

  // Each swipe: white-noise filtered to sound like paper sliding over paper.
  // dur controls total length; the gain fades to near-zero by t0+dur so the
  // next swipe starts into silence.
  function playSwipe(
    delayMs: number,
    pitchFactor: number,
    volume: number,
    dur: number,      // seconds — fade to zero by this time
    addBass: boolean,
  ) {
    const ctx = getCtx();
    const t0 = ctx.currentTime + Math.max(0, delayMs) / 1000;

    const bufLen = Math.ceil(ctx.sampleRate * (dur + 0.05));
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = rand01() * 2 - 1;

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

    // Quick attack → hold to 15 % of dur → long exponential fade to silence
    const holdEnd = t0 + Math.max(0.028, dur * 0.15);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume * 0.38, t0 + 0.020);
    gain.gain.setValueAtTime(volume * 0.38, holdEnd);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(lp);
    lp.connect(gain);
    gain.connect(ctx.destination);

    src.start(t0);
    src.stop(t0 + dur + 0.03);

    if (addBass) {
      const bassDur = Math.min(dur * 0.65, 0.32);
      const bassLen = Math.ceil(ctx.sampleRate * bassDur);
      const bassBuf = ctx.createBuffer(1, bassLen, ctx.sampleRate);
      const bd = bassBuf.getChannelData(0);
      for (let j = 0; j < bassLen; j++) bd[j] = rand01() * 2 - 1;

      const bassSrc = ctx.createBufferSource();
      bassSrc.buffer = bassBuf;

      const bassLp = ctx.createBiquadFilter();
      bassLp.type = "lowpass";
      bassLp.frequency.value = 280;
      bassLp.Q.value = 1.2;

      const bassGain = ctx.createGain();
      bassGain.gain.setValueAtTime(0.0001, t0);
      bassGain.gain.linearRampToValueAtTime(volume * 0.22, t0 + 0.016);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, t0 + bassDur);

      bassSrc.connect(bassLp);
      bassLp.connect(bassGain);
      bassGain.connect(ctx.destination);
      bassSrc.start(t0);
      bassSrc.stop(t0 + bassDur + 0.02);
    }
  }

  // delaysMs: per-image animation delays (used only for count; timing is
  // recomputed here with exponential spacing so each swipe fades before the next).
  function play(delaysMs: number[]) {
    const count = Math.min(delaysMs.length, 7);
    if (count === 0) return;

    // Base gap between swipe starts: grows with cluster size.
    // 1 image → ~90 ms; 7 images → ~200 ms base gap.
    const baseGap = (90 + (count / 7) * 110) / 1000; // seconds

    // Exponential growth factor: each gap is 28 % longer than the previous.
    const K = 1.28;

    // Compute cumulative start delays and per-swipe durations.
    // gap_i = baseGap * K^i  →  delay_i = baseGap * (K^i - 1) / (K - 1)
    // dur_i  = gap_i * 0.72  (sound fades to ~zero before next starts)
    // last sound gets gap_last * 0.88 so it lingers naturally.
    const startDelays: number[] = [];
    const durations: number[] = [];

    for (let i = 0; i < count; i++) {
      const gap = baseGap * Math.pow(K, i);
      const cumDelay = i === 0 ? 0 : baseGap * (Math.pow(K, i) - 1) / (K - 1);
      startDelays.push(cumDelay);
      const isLast = i === count - 1;
      durations.push(gap * (isLast ? 0.88 : 0.72));
    }

    const baseVol = (0.28 + (count / 7) * 0.52) * 0.30;
    const addBassIdx = count >= 5 ? count - 1 : -1;

    for (let i = 0; i < count; i++) {
      const delayMs = startDelays[i] * 1000;
      const dur     = durations[i] + rand01() * 0.02;
      const pitch   = 0.82 + rand01() * 0.38;
      const fade    = Math.pow(0.86, i);            // each swipe slightly quieter
      const vol     = baseVol * (0.72 + rand01() * 0.28) * fade;
      playSwipe(delayMs, pitch, vol, dur, i === addBassIdx);
    }
  }

  return { play };
}
