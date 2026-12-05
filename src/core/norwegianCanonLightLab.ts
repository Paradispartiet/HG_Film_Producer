export type LightLabKind = "direction" | "contrast";
export type LightLabVariant = "a" | "b";
export function getNorwegianLightLab(id: string): LightLabKind | undefined {
  if (id === "scenario_death_is_a_caress_1949") return "direction";
  if (id === "scenario_the_ugly_stepsister_2025") return "contrast";
  return undefined;
}
export function lightLabScene(kind: LightLabKind, variant: LightLabVariant) {
  return {
    direction: kind === "direction" && variant === "a" ? "front" : "side",
    shadowOpacity: kind === "contrast" && variant === "a" ? 0.18 : 0.72,
  } as const;
}
