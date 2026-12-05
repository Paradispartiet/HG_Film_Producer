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
