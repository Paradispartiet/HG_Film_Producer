export type VisualLabKind = "motion" | "timing";
export type VisualLabVariant = "a" | "b";
export const VISUAL_LAB_FRAME_COUNT = 12;
export function getNorwegianVisualLab(id: string): VisualLabKind | undefined {
  if (id === "scenario_pinchcliffe_grand_prix_1975") return "motion";
  if (id === "scenario_ninjababy_2021") return "timing";
  return undefined;
}
export function clampVisualLabFrame(frame: number): number {
  return Number.isFinite(frame) ? Math.max(0, Math.min(VISUAL_LAB_FRAME_COUNT - 1, Math.trunc(frame))) : 0;
}
export function motionPosition(frame: number, variant: VisualLabVariant): number {
  const t = clampVisualLabFrame(frame) / (VISUAL_LAB_FRAME_COUNT - 1);
  return 20 + 200 * (variant === "a" ? t : t * t);
}
export function timingState(frame: number, variant: VisualLabVariant) {
  const f = clampVisualLabFrame(frame);
  const gestureFrame = variant === "a" ? 3 : 8;
  return { gesture: f >= gestureFrame && f < gestureFrame + 2, reaction: f >= 5 && f < 7 };
}

export const VISUAL_LAB_PLAYBACK_RATES = [2,4,8] as const;
export type VisualLabPlaybackRate = (typeof VISUAL_LAB_PLAYBACK_RATES)[number];
export function visualLabFrameDuration(rate:VisualLabPlaybackRate):number {
  return 1000/rate;
}
export function visualLabAdvance(frame:number,loop:boolean):{frame:number;finished:boolean}{
  const current=clampVisualLabFrame(frame);
  if(current===VISUAL_LAB_FRAME_COUNT-1)return loop?{frame:0,finished:false}:{frame:current,finished:true};
  return {frame:current+1,finished:false};
}
