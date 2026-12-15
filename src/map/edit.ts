// Map editor drafts: restrictions and carpets read from the map camera's
// attributes (robot mm) and turned back into the integration's service data.
// Both services replace the whole set, so the draft always holds everything.

import type { Zone } from "../types";

export interface RestrictionDraft {
  walls: Zone[];
  zones: Zone[];
  noMops: Zone[];
}

export interface CarpetDraft {
  carpets: Zone[];
  /** Detected carpets the robot should ignore. */
  ignored: Zone[];
}

const num = (v: unknown) => Math.round(Number(v));

/** Bounding rectangle of an area attribute ({x0, y0, ... x3, y3}); the integration keeps these axis-aligned. */
export function rectOf(a: any): Zone | undefined {
  const xs = [a?.x0, a?.x1, a?.x2, a?.x3].map(num).filter(Number.isFinite);
  const ys = [a?.y0, a?.y1, a?.y2, a?.y3].map(num).filter(Number.isFinite);
  if (xs.length < 2 || ys.length < 2) return undefined;
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

/** A wall attribute ({x0, y0, x1, y1}) as [x0, y0, x1, y1]. */
export function lineOf(a: any): Zone | undefined {
  const l = [a?.x0, a?.y0, a?.x1, a?.y1].map(num);
  return l.every(Number.isFinite) ? (l as Zone) : undefined;
}

const list = <T>(v: unknown, f: (a: any) => T | undefined): T[] => (Array.isArray(v) ? v.map(f).filter((x): x is T => !!x) : []);

export function readRestrictions(attrs: Record<string, any> | undefined): RestrictionDraft {
  return { walls: list(attrs?.virtual_walls, lineOf), zones: list(attrs?.no_go_areas, rectOf), noMops: list(attrs?.no_mopping_areas, rectOf) };
}

export function readCarpets(attrs: Record<string, any> | undefined): CarpetDraft & { detected: Zone[] } {
  return { carpets: list(attrs?.carpets, rectOf), ignored: list(attrs?.deleted_carpets, rectOf), detected: list(attrs?.detected_carpets, rectOf) };
}

/** Data for dreame_vacuum.vacuum_set_restricted_zone. */
export function restrictionPayload(d: RestrictionDraft) {
  return { walls: d.walls.map((z) => z.map(num)), zones: d.zones.map((z) => z.map(num)), no_mops: d.noMops.map((z) => z.map(num)) };
}

/** Data for dreame_vacuum.vacuum_set_carpet_area. */
export function carpetPayload(d: CarpetDraft) {
  return { carpets: d.carpets.map((z) => z.map(num)), deleted_carpets: d.ignored.map((z) => z.map(num)) };
}

/** Same rectangle within a few mm (detected and ignored carpets come back slightly rounded). */
export const sameRect = (a: Zone, b: Zone, tol = 20) => a.every((v, i) => Math.abs(v - b[i]) <= tol);

