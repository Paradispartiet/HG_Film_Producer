export type CameraLabKind = "framing" | "height" | "distance";
export type CameraLabVariant = "a" | "b";
export function getNorwegianCameraLab(id: string): CameraLabKind | undefined {
  if (id === "scenario_fant_1937") return "framing";
  if (id === "scenario_betrayal_1981") return "height";
  if (id === "scenario_armand_2024") return "distance";
  return undefined;
}
export function cameraLabScene(kind: CameraLabKind, variant: CameraLabVariant) {
  return {
    viewBox: kind === "distance" && variant === "b" ? "95 27 130 73.125" : "0 0 320 180",
    occluded: kind === "framing" && variant === "a",
    horizon: kind === "height" && variant === "a" ? 116 : 65,
  };
}
