import { CLOCKS, clocksFor, type Clock } from "../data/clocks";
import { LICENSES, type LicenseId, type LicenseType } from "../data/licenses";
import { regulatorsFor, type Regulator } from "../data/regulators";
import {
  LICENSE_REQUIREMENTS,
  pendingNotesFor,
  requirementFor,
  type LicenseRequirement,
  type PendingNote,
} from "../data/requirements";
import { SOURCES, sourceList, type Source } from "../data/sources";
import { STATES, type StateRecord } from "../data/states";

export interface TimelineRecord {
  state: StateRecord;
  license: LicenseType;
  licenseRequired: boolean;
  requirement?: LicenseRequirement;
  pendingNotes: PendingNote[];
  typicalPublished: boolean;
  typicalLabel: string;
  clockLabel: string;
  clocks: Clock[];
  regulators: Regulator[];
  sources: Source[];
}

export function typicalLabel(clocks: Clock[]): { published: boolean; label: string } {
  const published = clocks.find((c) => c.kind === "published_typical" && !c.adjacent);
  if (published) return { published: true, label: published.label };
  const ownClocks = clocks.filter((c) => !c.adjacent);
  if (ownClocks.length) {
    return {
      published: false,
      label: "Typical range unknown. Statutory clock cited",
    };
  }
  if (clocks.some((c) => c.adjacent)) {
    return { published: false, label: "Typical range unknown. Adjacent clock cited" };
  }
  return { published: false, label: "Typical range unknown" };
}

export function recordFor(state: StateRecord, license: LicenseType): TimelineRecord {
  const clocks = clocksFor(state.code, license.id);
  const requirement = requirementFor(state.code, license.id);
  const licenseRequired = requirement?.licenseRequired !== false;
  const pendingNotes = pendingNotesFor(state.code, license.id);
  const { published, label } = licenseRequired
    ? typicalLabel(clocks)
    : { published: true, label: requirement!.label };
  const sourceIds = new Set<string>(["nmls_checklist"]);
  for (const clock of clocks) {
    for (const id of clock.sourceIds) sourceIds.add(id);
  }
  if (requirement) {
    for (const id of requirement.sourceIds) sourceIds.add(id);
  }
  for (const note of pendingNotes) {
    for (const id of note.sourceIds) sourceIds.add(id);
  }
  if (license.id === "mortgage") sourceIds.add("safe_act");
  if (license.id === "money-transmitter") {
    sourceIds.add("csbs_mtma");
    sourceIds.add("csbs_mtma_model");
  }
  const clockLabel = !licenseRequired
    ? requirement!.label
    : (clocks.find((c) => !c.adjacent)?.label ?? clocks[0]?.label ?? "None cited");
  return {
    state,
    license,
    licenseRequired,
    requirement,
    pendingNotes,
    typicalPublished: published,
    typicalLabel: label,
    clockLabel,
    clocks,
    regulators: regulatorsFor(state.code, license.id),
    sources: sourceList([...sourceIds]),
  };
}

export function allRecords(): TimelineRecord[] {
  const rows: TimelineRecord[] = [];
  for (const state of STATES) {
    for (const license of LICENSES) {
      rows.push(recordFor(state, license));
    }
  }
  return rows;
}

export function pathsForSitemap(): string[] {
  const staticPaths = [
    "/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/methodology/",
    "/delays/",
    "/expedite/",
    "/guides/how-long-does-a-business-license-take/",
    "/licenses/",
    "/states/",
  ];
  const licensePaths = LICENSES.map((l) => `/licenses/${l.slug}/`);
  const statePaths = STATES.map((s) => `/states/${s.slug}/`);
  const pairPaths = STATES.flatMap((s) =>
    LICENSES.map((l) => `/licenses/${l.slug}/${s.slug}/`),
  );
  return [...staticPaths, ...licensePaths, ...statePaths, ...pairPaths];
}

export function citedClockCount() {
  return CLOCKS.length;
}

export function statutoryClockCount(license?: LicenseId) {
  return CLOCKS.filter((clock) => clock.kind === "statutory" && (!license || clock.license === license)).length;
}

export function publishedTypicalCount(license?: LicenseId) {
  return CLOCKS.filter(
    (clock) => clock.kind === "published_typical" && (!license || clock.license === license),
  ).length;
}

export function deemedApprovalCount(license?: LicenseId) {
  return CLOCKS.filter((clock) => clock.deemedApproval && (!license || clock.license === license)).length;
}

export function nonLicensingRequirements(license?: LicenseId) {
  return LICENSE_REQUIREMENTS.filter(
    (row) => row.licenseRequired === false && (!license || row.license === license),
  );
}

export function nonLicensingCount(license?: LicenseId) {
  return nonLicensingRequirements(license).length;
}

export function licenseById(id: LicenseId) {
  return LICENSES.find((l) => l.id === id)!;
}

export { SOURCES };
