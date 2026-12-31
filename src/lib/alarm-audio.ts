let context: AudioContext | null = null;
let repeat: number | null = null;

function audio() {
  if (typeof window === "undefined" || !("AudioContext" in window)) return null;
  context ??= new window.AudioContext();
  return context;
}

function tone() {
  const ctx = context;
  if (!ctx || ctx.state !== "running") return;
  [880, 660, 880].forEach((frequency, index) => {
    const start = ctx.currentTime + index * 0.24;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.14, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.19);
    oscillator.connect(gain); gain.connect(ctx.destination);
    oscillator.start(start); oscillator.stop(start + 0.2);
  });
}

export async function enableAlarmSound() {
  const ctx = audio();
  if (!ctx) return false;
  try {
    await ctx.resume();
    if (ctx.state !== "running") return false;
    localStorage.setItem("daymark:alarm-sound", "on");
    tone();
    return true;
  } catch { return false; }
}
export function isAlarmSoundEnabled() {
  return typeof window !== "undefined" && localStorage.getItem("daymark:alarm-sound") === "on";
}
export function disableAlarmSound() {
  localStorage.removeItem("daymark:alarm-sound");
  stopAlarmSound();
}
export async function unlockAlarmSound() {
  const ctx = audio();
  if (!ctx) return false;
  try { await ctx.resume(); return ctx.state === "running"; } catch { return false; }
}
export function startAlarmSound() {
  const ctx = audio();
  if (!ctx) return;
  if (ctx.state === "running") tone();
  else void ctx.resume().then(tone).catch(() => {});
  if (repeat !== null) window.clearInterval(repeat);
  repeat = window.setInterval(tone, 1800);
}
export function stopAlarmSound() {
  if (typeof window !== "undefined" && repeat !== null) window.clearInterval(repeat);
  repeat = null;
}
