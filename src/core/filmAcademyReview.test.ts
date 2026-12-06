import assert from "node:assert/strict";
import test from "node:test";
import {buildReviewRoom,type ReviewRow} from "./filmAcademyReview.js";
const q=(id:string,area:string)=>({id,area,bestSupportedOptionId:"a",options:[{id:"a"},{id:"b"}]});
const rows:ReviewRow[]=[
 {id:"fa",workshopId:"a",title:"A",year:2000,questions:[q("1","camera"),q("2","sound"),q("3","camera")],answers:{"1":"b","2":"b","3":"bad"}},
 {id:"fb",workshopId:"b",title:"B",year:1920,questions:[q("1","camera"),q("2","editing")],answers:{"1":"a"}},
 {id:"fc",workshopId:"c",title:"C",year:1930,questions:[q("1","camera")],answers:{"1":"b"}}
];
test("only valid alternative choices enter review; duplicate workshops count once",()=>{
 const room=buildReviewRoom([...rows,rows[0]!]);
 assert.equal(room.count,3);assert.deepEqual(room.items.map(x=>x.id),["fa","fc"]);
 assert.deepEqual(room.items[0]?.areas,["camera","sound"]);
});
test("craft filtering and deterministic chronological tie order",()=>{
 const room=buildReviewRoom(rows,"camera");
 assert.equal(room.count,2);assert.deepEqual(room.items.map(x=>x.id),["fc","fa"]);
 assert.equal(buildReviewRoom(rows,"editing").count,0);
});
test("changing or clearing an answer updates review without separate state",()=>{
 const next=rows.map(r=>({...r,answers:{}}));
 assert.equal(buildReviewRoom(next).count,0);
 assert.equal(buildReviewRoom([{...rows[0]!,answers:{"1":"a","2":"b"}}]).count,1);
});
test("missing source-supported option cannot create a review item",()=>{
 const row:ReviewRow={...rows[0]!,questions:[{...q("1","camera"),bestSupportedOptionId:"missing"}]};
 assert.equal(buildReviewRoom([row]).count,0);
});
