export const SHOTS = {
  overview: [2400, 1500],
  tree: [2210, 1478],
  power: [1600, 1034],
  items: [1504, 1508],
  calcs: [2400, 1264],
  optimize: [1416, 1508],
  poe1: [1500, 950],
  poe2: [1500, 950],
} as const;

export type ShotName = keyof typeof SHOTS;
