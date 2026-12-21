import test from "node:test";import assert from "node:assert/strict";import {validateHandoff,renderHandoff} from "../src/index.js";
test("validates complete handoff",()=>{assert.equal(validateHandoff({project:"demo",owner:"Lucas",status:"done",evidence:"tests pass",next_step:"review"}).valid,true)});
test("reports missing fields",()=>{assert.deepEqual(validateHandoff({project:"demo"}).missing,["owner","status","evidence","next_step"])});
test("renders markdown",()=>{assert.match(renderHandoff({project:"demo",owner:"Lucas",status:"done",evidence:"tests pass",next_step:"review"}),/# Handoff: demo/)});
