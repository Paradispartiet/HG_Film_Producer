import assert from "node:assert/strict";
import test from "node:test";
import {assignProductionEvent,productionEventWeight,type EventContext} from "./studioCareerDynamicEvents.js";
import type {ProductionEvent} from "../domain/shoot.js";
type E=Pick<ProductionEvent,"id"|"type"|"severity"|"possibleUpside">;
const events=[{id:"budget" as E["id"],type:"budget",severity:"major",possibleUpside:false},{id:"cast" as E["id"],type:"conflict",severity:"moderate",possibleUpside:false},{id:"camera" as E["id"],type:"inspiration",severity:"moderate",possibleUpside:true}] as const;
const context:EventContext={projectId:"p",dayId:"d1",risk:"healthy"};
test("stable assignment cannot be rerolled by input order or reload",()=>{const first=assignProductionEvent(events,context);assert.ok(first);assert.equal(assignProductionEvent([...events].reverse(),context)?.id,first.id);assert.equal(assignProductionEvent([],context),undefined);assert.ok(new Set(Array.from({length:100},(_,i)=>assignProductionEvent(events,{...context,dayId:"d"+i})?.id)).size>1);});
test("actual budget pressure and unfinished team needs change event weights",()=>{assert.ok(productionEventWeight(events[0],{...context,risk:"over"})>productionEventWeight(events[0],context));assert.ok(productionEventWeight(events[1],{...context,previousSupport:{id:"crew_coordination",recommendedId:"performance_trust",approachFits:false,interrupted:false,takeQualityDelta:2}})>productionEventWeight(events[1],context));assert.ok(productionEventWeight(events[2],{...context,previousEventId:"camera"})<productionEventWeight(events[2],context));});
