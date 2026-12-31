export type EditingLabKind = "chronology" | "suspense";
export type EditingShot = "a" | "b" | "c";
export type EditingOrder = readonly [EditingShot, EditingShot, EditingShot];
export const ORIGINAL_EDIT: EditingOrder = ["a","b","c"];
export function getNorwegianEditingLab(id: string): EditingLabKind | undefined {
 if (id === "scenario_reprise_2006") return "chronology";
 if (id === "scenario_cold_tracks_1962") return "suspense";
 return undefined;
}
export function moveEditingShot(order: EditingOrder, index: number, direction: -1 | 1): EditingOrder {
 const target = index + direction;
 if (!Number.isInteger(index) || index < 0 || index > 2 || target < 0 || target > 2 || (direction !== -1 && direction !== 1)) return order;
 const next: [EditingShot,EditingShot,EditingShot] = [...order];
 const source = next[index], destination = next[target];
 if (source === undefined || destination === undefined) return order;
 next[index] = destination;
 next[target] = source;
 return next;
}
export function editingOrderKey(order: EditingOrder): string {
 return order.join("");
}

export type EditingDurations = Readonly<Record<EditingShot,number>>;
export const DEFAULT_EDITING_DURATIONS:EditingDurations = Object.freeze({a:1500,b:1500,c:1500});
export const EDITING_DURATION_MIN=500;
export const EDITING_DURATION_MAX=4000;
export const EDITING_DURATION_STEP=500;
export function changeEditingDuration(durations:EditingDurations,shot:EditingShot,delta:-1|1):EditingDurations {
 if(!Object.hasOwn(durations,shot)||(delta!==-1&&delta!==1))return durations;
 const next=Math.max(EDITING_DURATION_MIN,Math.min(EDITING_DURATION_MAX,durations[shot]+delta*EDITING_DURATION_STEP));
 return next===durations[shot]?durations:{...durations,[shot]:next};
}
export function editingTimeline(order:EditingOrder,durations:EditingDurations){
 let end=0;
 return order.map(shot=>{const start=end;end+=durations[shot];return {shot,start,end,duration:durations[shot]};});
}
export function editingTotalDuration(order:EditingOrder,durations:EditingDurations):number{
 return order.reduce((sum,shot)=>sum+durations[shot],0);
}
export function editingShotAtTime(order:EditingOrder,durations:EditingDurations,time:number):number{
 const t=Number.isFinite(time)?Math.max(0,time):0;
 const index=editingTimeline(order,durations).findIndex(clip=>t<clip.end);
 return index<0?2:index;
}
