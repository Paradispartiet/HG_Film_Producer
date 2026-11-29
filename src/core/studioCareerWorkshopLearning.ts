import type { StudioCareerActivePhase } from "./studioCareerFlow.js";
import type { WorkshopArea } from "./filmWorkshopLearning.js";

const phaseAreas: Readonly<Record<StudioCareerActivePhase, readonly WorkshopArea[]>> = {
  development: ["research"],
  "pre-production": ["research", "camera", "sound"],
  shoot: ["camera", "sound", "animation"],
  "post-production": ["editing", "sound", "animation"],
  release: ["research"],
  "career-application": ["research", "editing", "camera", "sound", "animation"],
};

/** Optional study suggestions, not a game requirement or career score modifier. */
export function getCareerWorkshopAreas(phase: StudioCareerActivePhase): readonly WorkshopArea[] {
  return phaseAreas[phase];
}
