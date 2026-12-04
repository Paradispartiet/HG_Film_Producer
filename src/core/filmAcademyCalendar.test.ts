import assert from "node:assert/strict";
import test from "node:test";
import {CALENDAR_LIMIT,parseCalendarDate,calendarWeek,parseFilmCalendar,addCalendarEvent,changeCalendarDate,toggleCalendarDone,calendarSuggestions,eventsForDates,exportFilmCalendar,type FilmCalendarEvent} from "./filmAcademyCalendar.js";
import type {StudyPlan,StudyPlanRow} from "./filmAcademyStudyPlan.js";
const e:FilmCalendarEvent={id:"one",date:"2026-12-04",kind:"film",refId:"film1",done:false};
test("calendar uses valid local dates and weeks across year boundary",()=>{
 assert.equal(parseCalendarDate("2026-02-29"),null);assert.ok(parseCalendarDate("2028-02-29"));
 assert.deepEqual(calendarWeek(new Date(2027,0,1,12)),["2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03"]);
});
test("parser rejects duplicate slots, IDs and invalid date or kind",()=>{
 assert.deepEqual(parseFilmCalendar(JSON.stringify([e,{...e,id:"two"},{...e,kind:"project"},{...e,id:"bad",date:"2026-13-01"},{...e,id:"bad2",kind:"unknown"}])),[e]);
 assert.deepEqual(parseFilmCalendar("{"),[]);
});
test("adding and moving preserve unique slots and independent completion",()=>{
 const two={...e,id:"two",date:"2026-12-05"};
 const events=addCalendarEvent([e],two);
 assert.equal(addCalendarEvent(events,{...e,id:"three"}),events);
 assert.equal(changeCalendarDate(events,"two",e.date),events);
 const moved=changeCalendarDate(events,"two","2026-12-06");
 assert.equal(moved[1]?.date,"2026-12-06");assert.equal(toggleCalendarDone(moved,"two")[1]?.done,true);
 assert.equal(eventsForDates(moved,["2026-12-06"]).length,1);
});
test("suggestions use unfinished plan and available watch list with no duplicate references",()=>{
 const plan:StudyPlan={week:"2026-11-30",target:3,focus:"all",workshopIds:["a","b","missing"]};
 const rows:StudyPlanRow[]=[{id:"a",workshopId:"a",title:"A",year:2000,questions:[{id:"q",area:"camera",options:[{id:"yes"}]}],answers:{q:"yes"}},{id:"b",workshopId:"b",title:"B",year:2000,questions:[{id:"q",area:"camera",options:[{id:"yes"}]}]}];
 assert.deepEqual(calendarSuggestions(plan,rows,["film1","film1","missing"],["film1"],["p1"]),[{kind:"workshop",refId:"b"},{kind:"film",refId:"film1"},{kind:"project",refId:"p1"}]);
});
test("bounded storage preserves existing activities and export contains only manual events",()=>{
 const full:FilmCalendarEvent[]=Array.from({length:CALENDAR_LIMIT},(_,i)=>({...e,id:"e"+i,refId:"f"+i}));
 assert.equal(addCalendarEvent(full,e),full);assert.equal(toggleCalendarDone(full,"e0")[0]?.done,true);
 assert.deepEqual(JSON.parse(exportFilmCalendar([e])),{version:1,events:[e]});
});
