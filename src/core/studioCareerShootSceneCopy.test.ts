import assert from "node:assert/strict";
import test from "node:test";
import {nextShootScene,previousShootScene,SHOOT_SCENES} from "./studioCareerShootSceneCopy.js";
test("shoot scene navigation requires a selected event and stays within the decision sequence",()=>{for(const s of SHOOT_SCENES)assert.equal(nextShootScene(s,false),"event");assert.equal(nextShootScene("event",true),"team");assert.equal(nextShootScene("team",true),"strategy");assert.equal(nextShootScene("strategy",true),"review");assert.equal(nextShootScene("review",true),"review");assert.equal(previousShootScene("event"),"event");assert.equal(previousShootScene("review"),"strategy");});
