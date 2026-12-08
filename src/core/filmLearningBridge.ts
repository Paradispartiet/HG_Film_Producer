import type { FilmSchoolRouteCourse } from "./filmverketRoutes.js";
/** Link only directly corresponding areas, preferring the most represented supported craft. */
export function schoolCourseForWorkshop(questions: readonly {readonly area:string}[]): FilmSchoolRouteCourse | undefined {
 const counts = {camera:0,editingSound:0};
 for(const q of questions){if(q.area==="camera")counts.camera++; else if(q.area==="editing"||q.area==="sound")counts.editingSound++;}
 if(!counts.camera&&!counts.editingSound)return undefined;
 return counts.camera>=counts.editingSound?"camera":"editingSound";
}
