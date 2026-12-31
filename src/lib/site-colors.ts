import type { CSSProperties } from "react";
import type { DomainKey } from "./constants";

// Low-chroma earth and botanical tones. Colour is a quiet cue, never a dominant surface.
const COLORS: Record<DomainKey, [number, number, number]> = {
  time_action: [78, 0.83, 0.045],
  network: [155, 0.83, 0.025],
  admin: [92, 0.83, 0.035],
  growth: [118, 0.83, 0.035],
  wealth: [105, 0.82, 0.035],
  creativity: [22, 0.83, 0.045],
  health: [42, 0.82, 0.04],
  mind_soul: [320, 0.82, 0.03],
};

export function hue(key: DomainKey): CSSProperties {
  const [h, l, c] = COLORS[key];
  return { "--h": h, "--l": l, "--c": c } as CSSProperties;
}
