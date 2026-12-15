import { test } from "node:test";
import assert from "node:assert/strict";
import { carpetPayload, readCarpets, readRestrictions, restrictionPayload, sameRect } from "../src/map/edit";
import { readCarpets as readMapCarpets } from "../src/map/model";

const area = (x0: number, y0: number, x1: number, y1: number) => ({ x0, y0, x1: x1, y1: y0, x2: x1, y2: y1, x3: x0, y3: y1, angle: 0 });

test("restrictions round trip from camera attributes to the service", () => {
  const d = readRestrictions({
    virtual_walls: [{ x0: 10.4, y0: 20, x1: 300, y1: 20 }],
    no_go_areas: [area(-500, 100, 200, 900)],
    no_mopping_areas: [area(1000, -200, 1500, 300)],
  });
  assert.deepEqual(restrictionPayload(d), { walls: [[10, 20, 300, 20]], zones: [[-500, 100, 200, 900]], no_mops: [[1000, -200, 1500, 300]] });
});

test("missing attributes give empty lists, so applying clears nothing by accident", () => {
  assert.deepEqual(restrictionPayload(readRestrictions(undefined)), { walls: [], zones: [], no_mops: [] });
});

test("carpets keep added and ignored lists apart", () => {
  const c = readCarpets({ carpets: [area(0, 0, 800, 600)], deleted_carpets: [area(1000, 1000, 1400, 1400)], detected_carpets: [area(1001, 999, 1400, 1401)] });
  assert.deepEqual(carpetPayload(c), { carpets: [[0, 0, 800, 600]], deleted_carpets: [[1000, 1000, 1400, 1400]] });
  assert.ok(sameRect(c.detected[0], c.ignored[0]));
});

test("the map draws added and detected carpets, but not ignored ones", () => {
  const drawn = readMapCarpets({ carpets: [area(0, 0, 800, 600)], detected_carpets: [area(2000, 0, 2500, 500), area(1001, 999, 1400, 1401)], deleted_carpets: [area(1000, 1000, 1400, 1400)] });
  assert.equal(drawn.length, 2);
  assert.deepEqual(drawn[1], [2000, 0, 2500, 0, 2500, 500, 2000, 500]);
});
