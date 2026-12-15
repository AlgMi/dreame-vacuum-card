// Map editor: merge and split rooms, no-go and no-mop zones, virtual walls,
// carpets, and map management (backup, restore, rename, delete, new map).
// Shown in place of the modes, quick settings and actions; the card passes
// mapProps() to the map element and routes its events here.
// Restriction and carpet changes are kept as drafts until Apply, because the
// integration replaces the whole set on each call.

import { html, nothing, type TemplateResult } from "lit";
import type { StringKey } from "./localize";
import { DOMAIN, RUNNING } from "./entities";
import { carpetPayload, readCarpets, readRestrictions, restrictionPayload, sameRect, type CarpetDraft, type RestrictionDraft } from "./map/edit";
import type { HassEntity, Point, Zone } from "./types";

export type EditTool = "merge" | "split" | "nogo" | "nomop" | "wall" | "carpet" | "map";

const GROUPS: Array<{ name: "rooms" | "zones" | "carpets" | "map"; icon: string; tools: EditTool[] }> = [
  { name: "rooms", icon: "mdi:floor-plan", tools: ["merge", "split"] },
  { name: "zones", icon: "mdi:shape-square-plus", tools: ["nogo", "nomop", "wall"] },
  { name: "carpets", icon: "mdi:rug", tools: ["carpet"] },
  { name: "map", icon: "mdi:map-legend", tools: ["map"] },
];

const TOOL_ICONS: Record<EditTool, string> = {
  merge: "mdi:call-merge",
  split: "mdi:call-split",
  nogo: "mdi:cancel",
  nomop: "mdi:water-off-outline",
  wall: "mdi:wall",
  carpet: "mdi:rug",
  map: "mdi:map-legend",
};

/** Shortest wall that is kept, in mm. */
const MIN_WALL = 200;

export interface EditorHost {
  t(key: StringKey, vars?: Record<string, string | number>): string;
  call(domain: string, service: string, data: Record<string, unknown>): Promise<boolean>;
  readonly vacuum?: HassEntity;
  readonly mapCamera?: HassEntity;
  readonly vacuumId?: string;
  requestUpdate(): void;
}

export class MapEditor {
  tool?: EditTool;
  private rooms: number[] = [];
  private line?: [Point, Point];
  private restr?: RestrictionDraft;
  private carpets?: CarpetDraft & { detected: Zone[] };
  private hadCarpets = false;
  private dirty = false;
  private pickedWall?: number;
  private confirming?: string;
  private mapName?: string;

  constructor(private host: EditorHost) {}

  private get locked(): boolean {
    const v = this.host.vacuum;
    return !v || RUNNING.has(v.state);
  }

  private groupOf(tool?: EditTool) {
    return GROUPS.find((g) => tool && g.tools.includes(tool));
  }

  /** Switches tool; drafts survive switching inside a group (no-go, no-mop and walls share one). */
  open(tool: EditTool) {
    if (this.dirty && this.groupOf(tool) !== this.groupOf(this.tool)) return;
    this.tool = tool;
    this.rooms = [];
    this.line = undefined;
    this.pickedWall = undefined;
    this.confirming = undefined;
    this.mapName = undefined;
    const attrs = this.host.mapCamera?.attributes;
    if (this.groupOf(tool)?.name === "zones" && !this.restr) this.restr = readRestrictions(attrs);
    if (tool === "carpet" && !this.carpets) {
      this.carpets = readCarpets(attrs);
      this.hadCarpets = this.carpets.carpets.length > 0;
    }
    this.host.requestUpdate();
  }

  close() {
    this.tool = undefined;
    this.restr = undefined;
    this.carpets = undefined;
    this.dirty = false;
    this.rooms = [];
    this.line = undefined;
    this.pickedWall = undefined;
    this.confirming = undefined;
    this.host.requestUpdate();
  }

  private changed() {
    this.dirty = true;
    this.confirming = undefined;
    this.host.requestUpdate();
  }

  /** The list of rectangles the current tool draws and moves. */
  private get editable(): Zone[] | undefined {
    if (this.tool === "nogo") return this.restr?.zones;
    if (this.tool === "nomop") return this.restr?.noMops;
    if (this.tool === "carpet") return this.carpets?.carpets;
    return undefined;
  }

  /** Properties for <dreame-card-map> while editing. */
  mapProps() {
    const tool = this.tool!;
    const r = this.restr;
    const zonesGroup = this.groupOf(tool)?.name === "zones";
    const areas: Array<{ zone: Zone; cls: string }> = [];
    if (r && zonesGroup) {
      if (tool !== "nogo") areas.push(...r.zones.map((zone) => ({ zone, cls: "nogo" })));
      if (tool !== "nomop") areas.push(...r.noMops.map((zone) => ({ zone, cls: "nomop" })));
    }
    const c = this.carpets;
    if (c && tool === "carpet") areas.push(...c.detected.map((zone) => ({ zone, cls: c.ignored.some((z) => sameRect(z, zone)) ? "ignored" : "detected" })));
    let hint: StringKey = `edit.hint_${tool === "split" && this.rooms.length ? "line" : tool}` as StringKey;
    if (this.locked) hint = "edit.hint_locked";
    else if (tool === "carpet" && this.confirming === "apply" && this.hadCarpets) hint = "edit.carpet_warning";
    return {
      mode: this.editable ? "zone" : tool === "wall" ? "all" : "rooms",
      selected: tool === "merge" || tool === "split" ? this.rooms : [],
      lineTool: tool === "wall" || (tool === "split" && this.rooms.length === 1),
      line: tool === "split" ? this.line : undefined,
      zones: this.editable ?? [],
      zoneClass: tool,
      lines: zonesGroup && r ? r.walls : [],
      selectedLine: this.pickedWall,
      areas,
      hideRestrictions: zonesGroup,
      hideCarpets: tool === "carpet",
      hint: tool === "map" ? "" : this.host.t(hint),
    };
  }

  onRoomTap(id: number) {
    if (this.tool === "merge") this.rooms = this.rooms.includes(id) ? this.rooms.filter((r) => r !== id) : [...this.rooms, id].slice(-2);
    else if (this.tool === "split") {
      this.rooms = [id];
      this.line = undefined;
    } else return;
    this.confirming = undefined;
    this.host.requestUpdate();
  }

  onLine(line: [Point, Point]) {
    if (this.tool === "split") {
      this.line = line;
      this.confirming = undefined;
      this.host.requestUpdate();
    } else if (this.tool === "wall" && this.restr && Math.hypot(line[1][0] - line[0][0], line[1][1] - line[0][1]) >= MIN_WALL) {
      this.restr.walls = [...this.restr.walls, [...line[0], ...line[1]] as Zone];
      this.pickedWall = undefined;
      this.changed();
    }
  }

  onZones(zones: Zone[]) {
    if (this.tool === "nogo" && this.restr) this.restr.zones = zones;
    else if (this.tool === "nomop" && this.restr) this.restr.noMops = zones;
    else if (this.tool === "carpet" && this.carpets) this.carpets.carpets = zones;
    else return;
    this.changed();
  }

  onLineTap(index: number) {
    if (this.tool !== "wall") return;
    this.pickedWall = this.pickedWall === index ? undefined : index;
    this.host.requestUpdate();
  }

  /** Tapping a detected carpet ignores it; tapping it again takes it back. */
  onAreaTap(index: number) {
    const c = this.carpets;
    if (this.tool !== "carpet" || !c) return;
    const zone = c.detected[index];
    if (!zone) return;
    c.ignored = c.ignored.some((z) => sameRect(z, zone)) ? c.ignored.filter((z) => !sameRect(z, zone)) : [...c.ignored, zone];
    this.changed();
  }

  private deleteWall() {
    if (!this.restr || this.pickedWall === undefined) return;
    this.restr.walls = this.restr.walls.filter((_, i) => i !== this.pickedWall);
    this.pickedWall = undefined;
    this.changed();
  }

  private get ready(): boolean {
    if (this.locked) return false;
    if (this.tool === "merge") return this.rooms.length === 2;
    if (this.tool === "split") return this.rooms.length === 1 && !!this.line;
    return this.dirty;
  }

  /** Sends the change; leaves the editor when the robot took it. */
  private async apply() {
    this.confirming = undefined;
    const entity_id = this.host.vacuumId;
    const group = this.groupOf(this.tool)?.name;
    let ok = false;
    if (this.tool === "merge") ok = await this.host.call(DOMAIN, "vacuum_merge_segments", { entity_id, segments: this.rooms });
    else if (this.tool === "split" && this.line) ok = await this.host.call(DOMAIN, "vacuum_split_segments", { entity_id, segment: this.rooms[0], line: [...this.line[0], ...this.line[1]] });
    else if (group === "zones" && this.restr) ok = await this.host.call(DOMAIN, "vacuum_set_restricted_zone", { entity_id, ...restrictionPayload(this.restr) });
    else if (this.tool === "carpet" && this.carpets) ok = await this.host.call(DOMAIN, "vacuum_set_carpet_area", { entity_id, ...carpetPayload(this.carpets) });
    if (ok) this.close();
    else this.host.requestUpdate();
  }

  private ask(key: string) {
    this.confirming = key;
    this.host.requestUpdate();
  }

  /** A text button that asks once, then runs on Confirm. */
  private twoStep(key: string, label: string, run: () => Promise<unknown>) {
    const t = this.host.t.bind(this.host);
    if (this.confirming === key) {
      return html`<div class="confirm">
        <button class="text-button" @click=${() => this.ask("")}>${t("common.cancel")}</button>
        <button class="text-button strong" @click=${async () => { this.confirming = undefined; await run(); this.host.requestUpdate(); }}>${t("common.confirm")}</button>
      </div>`;
    }
    return html`<button class="text-button" ?disabled=${this.locked} @click=${() => this.ask(key)}>${label}</button>`;
  }

  /** Backup, restore points, rename, delete, and the new-map choice after a mapping run. */
  private mapPanel(): TemplateResult {
    const t = this.host.t.bind(this.host);
    const call = (service: string, data: Record<string, unknown> = {}) => this.host.call(DOMAIN, service, { entity_id: this.host.vacuumId, ...data });
    const attrs = this.host.vacuum?.attributes ?? {};
    const map_id = attrs.selected_map_id;
    const maps: any[] = Array.isArray(attrs.maps) ? attrs.maps : [];
    const current = maps.find((m) => m.id === map_id);
    const points: string[] = Array.isArray(current?.recovery_map) ? current.recovery_map : [];
    const name = this.mapName ?? String(current?.custom_name || current?.name || "");
    return html`<div class="edit-panel">
      ${attrs.has_temporary_map
        ? html`<div class="edit-row">
            <span>${t("edit.new_map")}</span>
            ${this.twoStep("save-temp", t("edit.save_map"), () => call("vacuum_save_temporary_map"))}
            ${this.twoStep("discard-temp", t("edit.discard_map"), () => call("vacuum_discard_temporary_map"))}
            ${map_id !== undefined ? this.twoStep("replace-temp", t("edit.replace_map"), () => call("vacuum_replace_temporary_map", { map_id })) : nothing}
          </div>`
        : nothing}
      ${map_id !== undefined
        ? html`<div class="edit-row">
              <input class="edit-input" aria-label=${t("edit.rename")} .value=${name} @input=${(e: Event) => (this.mapName = (e.target as HTMLInputElement).value)} />
              <button class="text-button" ?disabled=${this.locked || !name.trim()} @click=${async () => { if (await call("vacuum_rename_map", { map_id, map_name: name.trim() })) this.mapName = undefined; this.host.requestUpdate(); }}>${t("edit.rename")}</button>
            </div>
            <div class="edit-row">
              <span>${t("edit.backup_hint")}</span>
              <button class="text-button" ?disabled=${this.locked} @click=${() => call("vacuum_backup_map", { map_id })}>${t("edit.backup")}</button>
            </div>
            <div class="group-title">${t("edit.restore_points")}</div>
            ${points.length
              ? points.map((label, i) => html`<div class="edit-row"><span>${label}</span>${this.twoStep(`restore-${i}`, t("edit.restore"), () => call("vacuum_restore_map", { map_id, recovery_map_index: i + 1 }))}</div>`)
              : html`<div class="edit-row"><span class="muted">${t("edit.no_backups")}</span></div>`}
            <div class="edit-row">${this.twoStep("delete-map", t("edit.delete_map"), () => call("vacuum_delete_map", { map_id }))}</div>`
        : nothing}
    </div>`;
  }

  /** Groups, tools, and apply / delete / close. */
  bar(): TemplateResult {
    const t = this.host.t.bind(this.host);
    const tool = this.tool!;
    const group = this.groupOf(tool)!;
    const confirming = this.confirming === "apply";
    const label: StringKey = tool === "merge" ? "edit.merge_rooms" : tool === "split" ? "edit.split_room" : tool === "carpet" ? "edit.save_carpets" : "edit.save_zones";
    return html`<div class="segmented" role="radiogroup">
        ${GROUPS.map((g) => html`<button class="option" role="radio" aria-checked=${g === group ? "true" : "false"} ?disabled=${this.dirty && g !== group} @click=${() => g !== group && this.open(g.tools[0])}>
          <ha-icon icon=${g.icon}></ha-icon><span>${t(`edit.group_${g.name}` as StringKey)}</span>
        </button>`)}
      </div>
      ${group.tools.length > 1
        ? html`<div class="segmented" role="radiogroup">
            ${group.tools.map((m) => html`<button class="option" role="radio" aria-checked=${tool === m ? "true" : "false"} @click=${() => this.open(m)}>
              <ha-icon icon=${TOOL_ICONS[m]}></ha-icon><span>${t(`edit.${m}` as StringKey)}</span>
            </button>`)}
          </div>`
        : nothing}
      ${tool === "map" ? this.mapPanel() : nothing}
      <div class="actions">
        ${tool === "map"
          ? nothing
          : html`<button class="button primary" ?disabled=${!this.ready} @click=${() => (confirming ? this.apply() : this.ask("apply"))}>
              <ha-icon icon=${confirming ? "mdi:check" : TOOL_ICONS[tool]}></ha-icon>
              <span>${confirming ? t("edit.confirm") : t(label)}</span>
            </button>`}
        ${this.pickedWall !== undefined
          ? html`<button class="button icon" aria-label=${t("edit.delete_wall")} title=${t("edit.delete_wall")} @click=${() => this.deleteWall()}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>
            </button>`
          : nothing}
        <button class="button icon" aria-label=${t("edit.done")} title=${t("edit.done")} @click=${() => this.close()}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>`;
  }
}
