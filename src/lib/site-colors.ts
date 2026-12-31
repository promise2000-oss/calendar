import type { CSSProperties } from "react";
import type { DomainKey } from "./constants";

// Saturated domain colours: each life area has a distinct, recognisable signal.
const COLORS: Record<DomainKey, [number, number, number]> = {
  time_action: [250, 0.79, 0.18],
  network: [188, 0.78, 0.17],
  admin: [212, 0.78, 0.17],
  growth: [128, 0.82, 0.18],
  wealth: [158, 0.78, 0.16],
  creativity: [43, 0.83, 0.17],
  health: [10, 0.77, 0.18],
  mind_soul: [285, 0.79, 0.18],
};

export function hue(key: DomainKey): CSSProperties {
  const [h, l, c] = COLORS[key];
  return { "--h": h, "--l": l, "--c": c } as CSSProperties;
}
