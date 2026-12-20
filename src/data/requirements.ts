import type { LicenseId } from "./licenses";

/**
 * Pair-level licensing status. A missing row means the state licenses that core.
 * Set licenseRequired to false when the state does not issue that license.
 */
export interface LicenseRequirement {
  state: string;
  license: LicenseId;
  licenseRequired: boolean;
  label: string;
  summary: string;
  sourceIds: string[];
}

export interface PendingNote {
  state: string;
  license: LicenseId;
  title: string;
  body: string;
  sourceIds: string[];
}

export const LICENSE_REQUIREMENTS: LicenseRequirement[] = [
  {
    state: "MT",
    license: "money-transmitter",
    licenseRequired: false,
    label: "No state money transmitter license required",
    summary:
      "The Montana Division of Banking and Financial Institutions (banking.mt.gov) states that it does not regulate money transmitters. Montana does not issue a state money transmitter license. Federal FinCEN money services business registration can still apply. Other Montana licenses, including consumer finance, collection on a consumer loan, escrow, and mortgage licenses, are separate products.",
    sourceIds: ["mt_banking", "fincen_msb"],
  },
];

export const PENDING_NOTES: PendingNote[] = [
  {
    state: "DE",
    license: "money-transmitter",
    title: "Delaware S.B. 18 (2026) is enacted and not yet in force",
    body:
      "Current Delaware law, 5 Del. C. section 2308, sets no fixed day deadline for a money transmitter license decision, and silence is not approval. Senate Bill 18 (2026), enacted as 85 Del. Laws, chapter 338 and approved July 6, 2026, rewrote Chapter 23. The new chapter is implemented on the earlier of July 6, 2027 or notice by the State Bank Commissioner that final regulations have been promulgated. The pending issuance section, 5 Del. C. section 2307, requires notice when an original application is deemed complete. It does not set a 120-day decision deadline and does not treat silence as approval of that license. Deemed-approval language in the new chapter covers a change-of-control notice and a key-individual notice, not the original money transmitter license.",
    sourceIds: ["de_2308_current", "de_sb18", "de_2307_pending"],
  },
];

export function requirementFor(
  state: string,
  license: LicenseId,
): LicenseRequirement | undefined {
  return LICENSE_REQUIREMENTS.find((row) => row.state === state && row.license === license);
}

export function pendingNotesFor(state: string, license: LicenseId): PendingNote[] {
  return PENDING_NOTES.filter((row) => row.state === state && row.license === license);
}
