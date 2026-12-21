import test from "node:test";import assert from "node:assert/strict";import {validateHandoff,renderHandoff} from "../src/index.js";
test("validates complete handoff",()=>{assert.equal(validateHandoff({project:"demo",owner:"Lucas",status:"done",evidence:"tests pass",next_step:"review"}).valid,true)});
test("reports missing fields",()=>{assert.deepEqual(validateHandoff({project:"demo"}).missing,["owner","status","evidence","next_step"])});
test("renders markdown",()=>{assert.match(renderHandoff({project:"demo",owner:"Lucas",status:"done",evidence:"tests pass",next_step:"review"}),/# Handoff: demo/)});
test("treats whitespace-only fields as missing",()=>{assert.deepEqual(validateHandoff({project:"demo",owner:" ",status:"done",evidence:"tests pass",next_step:"review"}).missing,["owner"])});
test("renders optional blocker, date and author when present",()=>{const out=renderHandoff({project:"demo",owner:"Lucas",status:"blocked",evidence:"CI link",next_step:"review",blocker:"waiting for review",date:"2026-12-21",author:"Muse 02"});assert.match(out,/- Blocker: waiting for review/);assert.match(out,/- Date: 2026-12-21/);assert.match(out,/- Author: Muse 02/)});
