import assert from "node:assert/strict";
import test from "node:test";
import { buildSpecialization,buildSpecializations,parseSpecialization,specializationEra } from "./filmAcademySpecialization.js";
import type {WorkshopLearningRow} from "./filmWorkshopLearning.js";
const q=(id:string,area:string)=>({id,area,options:[{id:"a"},{id:"b"}]});
const rows:WorkshopLearningRow[]=[
 {id:"a",title:"A",year:1920,questions:[q("1","camera"),q("2","sound")]},
 {id:"b",title:"B",year:1940,questions:[q("1","camera")]},
 {id:"c",title:"C",year:1959,questions:[q("1","camera")]},
 {id:"d",title:"D",year:1960,questions:[q("1","camera")]},
 {id:"e",title:"E",year:1989,questions:[q("1","camera")]},
 {id:"f",title:"F",year:1990,questions:[q("1","camera")]},
 {id:"g",title:"G",year:2020,questions:[q("1","camera")]},
 {id:"h",title:"H",year:2000,questions:[q("1","editing")]}
];
test("five tracks and strict historical boundaries",()=>{
 assert.deepEqual(buildSpecializations(rows).map(t=>t.area),["camera","editing","sound","animation","research"]);
 assert.deepEqual([1959,1960,1989,1990,2020].map(specializationEra),["early","middle","middle","recent","recent"]);
 assert.equal(parseSpecialization("sound"),"sound");assert.equal(parseSpecialization("bad"),"camera");
});
test("track selects up to two distinct films per era and stays stable with answers or input order",()=>{
 const before=buildSpecialization(rows,"camera");
 assert.deepEqual(before.groups.flatMap(g=>g.lessons.map(l=>l.id)),["a","c","d","e","f","g"]);
 assert.equal(before.available,7);
 const after=buildSpecialization([...rows].reverse().map(r=>({...r,answers:{1:"a"}})),"camera");
 assert.deepEqual(after.groups.flatMap(g=>g.lessons.map(l=>l.id)),["a","c","d","e","f","g"]);
 assert.equal(after.completed,6);assert.equal(after.next,undefined);
});
test("only valid answers in the selected craft count, duplicates and missing coverage are safe",()=>{
 const row={...rows[0]!,answers:{1:"invalid",2:"a"}};
 const result=buildSpecialization([row,row],"camera");
 assert.equal(result.total,1);assert.equal(result.answered,0);assert.equal(result.next?.id,"a");
 assert.equal(result.groups[1]?.available,0);
 assert.equal(buildSpecialization([row],"sound").completed,1);
 assert.equal(buildSpecialization([],"animation").total,0);
});
