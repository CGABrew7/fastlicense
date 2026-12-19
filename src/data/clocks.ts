import type { LicenseId } from "./licenses";
import { SOURCES, type Source } from "./sources";

export type ClockKind = "statutory" | "published_typical";

export interface Clock {
  state: string;
  license: LicenseId;
  kind: ClockKind;
  label: string;
  summary: string;
  days?: number;
  clockStarts: string;
  deemedApproval: boolean;
  extendable: boolean;
  /** Adjacent product (e.g. individual MLO). Do not treat as this license's typical time. */
  adjacent?: boolean;
  asOf?: string;
  sourceIds: string[];
}

/**
 * Only clocks we can point at a statute or a regulator-published timeframe.
 * Typical week ranges that are not on those pages stay off this list.
 */
export const CLOCKS: Clock[] = [
  {
    state: "TX",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete",
    summary:
      "The banking commissioner must approve or deny a completed money-services application by the 120th day after the completion date. If neither happens, the application is approved, and the license takes effect the next business day. The period may be extended for good cause.",
    days: 120,
    clockStarts: "the date the commissioner determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["tx_fin_152"],
  },
  {
    state: "VA",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete",
    summary:
      "Once the State Corporation Commission determines a money-transmitter application is complete, it must approve or deny within 120 days. Silence after that window is deemed approval, effective the next business day, unless the Commission extends the period for good cause.",
    days: 120,
    clockStarts: "the date the Commission determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["va_mt"],
  },
  {
    state: "IL",
    license: "money-transmitter",
    kind: "statutory",
    label: "120-day complete-application clock under the Illinois MTMA",
    summary:
      "205 ILCS 658/5-5 says that once the Secretary determines an original money-transmission application is complete, the Secretary shall approve or deny it within 120 days after the completion date, unless the Secretary extends that period. If neither happens within 120 days or any extension, the application is approved, and the license takes effect the next business day. Completeness on its face includes the FBI criminal-background-check response.",
    days: 120,
    clockStarts: "the date the Secretary determines the application is complete under 205 ILCS 658/5-5",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["il_mtma"],
  },
  {
    state: "MO",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete",
    summary:
      "Missouri Revised Statutes section 361.942 requires the director to approve or deny a completed money-transmission application within 120 days of the completion date. If neither happens, the application is approved by operation of law, and the license takes effect the next business day. The director may extend the period for good cause.",
    days: 120,
    clockStarts: "the completion date recorded by the Division of Finance",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["mo_mt"],
  },
  {
    state: "NY",
    license: "money-transmitter",
    kind: "statutory",
    label: "90 days from filing, extendable with the applicant's written consent",
    summary:
      "Banking Law section 642 says the superintendent shall approve conditionally or deny a money-transmitter application within ninety days from the filing. That period may be extended by the applicant's written consent. The statute does not treat silence as approval. DFS also states that no application is complete until the department has every required item, document, and fee.",
    days: 90,
    clockStarts: "filing. DFS will not treat the file as complete until all required items arrive",
    deemedApproval: false,
    extendable: true,
    sourceIds: ["ny_bnk_642", "ny_dfs_mt"],
  },
  {
    state: "AL",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "Ala. Code section 8-7A-8(b) and (c): when the commission determines an original money-transmission application is complete, it must approve or deny within 120 days. If it does neither, the application is approved, and the license takes effect the first business day after that period. The commission may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the commission determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["al_mt"],
  },
  {
    state: "AK",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "Alaska Stat. section 06.55.105(b) and (c): when an original money transmission application is complete, the department must approve or deny within 120 days. If it does neither, the application is approved, and the license takes effect the first business day after that period. The department may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the department determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["ak_mt"],
  },
  {
    state: "AZ",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "A.R.S. section 6-1211(A): the director must approve or deny a complete original money transmission application within 120 days after the completion date. If neither happens, the application is approved, and the license takes effect the first business day after that period. The director may extend the period for good cause.",
    days: 120,
    clockStarts: "the completion date noticed by the director",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["az_mt"],
  },
  {
    state: "AR",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "Ark. Code section 23-55-205(b) and (c): when an original money transmission application is complete, the commissioner must approve or deny within 120 days. If neither happens, the application is deemed approved, and the license takes effect the first business day after that period. The commissioner may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the commissioner determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["ar_mt"],
  },
  {
    state: "FL",
    license: "money-transmitter",
    kind: "statutory",
    label: "90 days after a complete application under Fla. Stat. section 120.60 (deemed approved if silent)",
    summary:
      "Chapter 560 does not set its own decision day-count for a money transmitter license. Florida's Administrative Procedure Act, Fla. Stat. section 120.60(1), requires an agency to approve or deny a license application within 90 days after receipt of a completed application. The agency has 30 days after receipt to notify the applicant of errors or omissions. The 90-day period is tolled by a proceeding under sections 120.569 and 120.57. An application not approved or denied in time is considered approved, unless a recommended order recommends denial. An applicant relying on that default must first notify the agency clerk in writing. A separate 120-day clock in section 560.502 applies to qualified payment stablecoin issuer applications, not to this money transmitter license.",
    days: 90,
    clockStarts: "receipt of a completed application, after the 30-day deficiency notice window or correction of timely noticed errors",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["fl_apa_120_60"],
  },
  {
    state: "GA",
    license: "money-transmitter",
    kind: "published_typical",
    label: "Georgia DBF: generally 4 to 6 weeks for complete applications",
    summary:
      "The Georgia Department of Banking and Finance states: \"Processing times for complete applications are generally 4-6 weeks from the time the Department begins its review.\" That is a published typical time. O.C.G.A. sections 7-1-683 and 7-1-684 do not set a statutory decision deadline, and silence is not approval.",
    clockStarts: "the time the Department begins review of a complete application",
    deemedApproval: false,
    extendable: false,
    asOf: "2026-12-19",
    sourceIds: ["ga_dbf_mt"],
  },
  {
    state: "ID",
    license: "money-transmitter",
    kind: "statutory",
    label: "180 days after a complete application (deemed approved if silent, extendable with the applicant's written consent)",
    summary:
      "Idaho Code section 26-2910(2): the director must approve or deny every original license application within 180 days from the date a complete application is submitted. The period may be extended by the applicant's written consent. If there is no approval, denial, or consent to extend, the application is deemed approved, and the license is effective the first day after the period ends.",
    days: 180,
    clockStarts: "the date a complete application is submitted",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["id_mt"],
  },
  {
    state: "IN",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "Ind. Code section 28-8-4.1-505(a): the department must approve or deny an original money transmission application not later than 120 days after the completion date. If neither happens, the application is considered approved, and the license takes effect the first business day after that period. The director may extend the period for good cause.",
    days: 120,
    clockStarts: "the completion date determined by the director",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["in_mt"],
  },
  {
    state: "IA",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "Iowa Code section 533C.305(1): a complete original application is approved 121 days after completion unless the superintendent denies or approves it earlier. The license takes effect the first business day after the 120-day period. The superintendent may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the superintendent determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["ia_mt"],
  },
  {
    state: "KS",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "K.S.A. section 9-567(a): the commissioner must approve or deny a complete original application within 120 days after the completion date. If neither happens, the application is considered approved, and the license takes effect the first business day after that period. The commissioner may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the commissioner deems the application complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["ks_mt"],
  },
  {
    state: "KY",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after a complete application (extendable for good cause; no deemed approval)",
    summary:
      "KRS section 286.11-019(2): the commissioner must approve or deny in writing every completed license application within 120 days from the date a complete application is submitted. The commissioner may extend that period for good cause. The section does not treat silence as approval.",
    days: 120,
    clockStarts: "the date a complete application is submitted",
    deemedApproval: false,
    extendable: true,
    sourceIds: ["ky_mt"],
  },
  {
    state: "LA",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 calendar days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "La. R.S. section 6:1043(A), as amended by Act 888 of 2026 and effective July 1, 2026: when the commissioner determines an application is complete, the commissioner must approve or deny within 120 calendar days. If neither happens, the application is deemed approved, and the license takes effect the first business day after that period. The commissioner may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the commissioner determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["la_mt"],
  },
  {
    state: "ME",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "32 M.R.S. section 6091(1): the administrator must approve or deny a complete original application within 120 days after the completion date. If neither happens, the application is approved, and the license takes effect the first business day after that period. The administrator may extend the application period for good cause.",
    days: 120,
    clockStarts: "the date the administrator determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["me_mt"],
  },
  {
    state: "MD",
    license: "money-transmitter",
    kind: "statutory",
    label: "60 days after a complete application (extendable by Commissioner notice; no deemed approval)",
    summary:
      "Md. Code, Financial Institutions section 12-409(b)(1): unless the Commissioner notifies the applicant that a different time period is necessary, the Commissioner must approve or deny each license application within 60 days after a complete application is filed. The section does not treat silence as approval.",
    days: 60,
    clockStarts: "the date a complete application is filed",
    deemedApproval: false,
    extendable: true,
    sourceIds: ["md_mt"],
  },
  {
    state: "MI",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "MCL section 487.1014(2) and (5): when the commissioner determines an application is complete, the commissioner must approve or deny within 120 days. Subject to a good-cause extension, if the commissioner does not approve or deny in that period, the commissioner shall issue the license.",
    days: 120,
    clockStarts: "the date the commissioner determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["mi_mt"],
  },
  {
    state: "MN",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent)",
    summary:
      "Minn. Stat. section 53B.40(e): the commissioner must approve or deny the application within 120 days after the date the application is deemed complete. If neither happens, the application is approved, and the license takes effect the first business day after that period. Section 53B.40(e) does not state an extension.",
    days: 120,
    clockStarts: "the date the application is deemed complete",
    deemedApproval: true,
    extendable: false,
    sourceIds: ["mn_mt"],
  },
  {
    state: "MS",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "Miss. Code Ann. section 75-16-29(1): the commissioner must approve or deny a complete original application within 120 days after the completion date. If neither happens, the application is approved, and the license takes effect the first business day after that period. The commissioner may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the commissioner determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["ms_mt"],
  },
  {
    state: "NE",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (extendable for good cause; no deemed approval)",
    summary:
      "Neb. Rev. Stat. section 8-2713(1): the director must approve, conditionally approve, or deny a complete original application within 120 days after the completion date, and may extend that period for good cause. The section does not treat silence as approval.",
    days: 120,
    clockStarts: "the date the director determines the application is complete",
    deemedApproval: false,
    extendable: true,
    sourceIds: ["ne_mt"],
  },
  {
    state: "NH",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable by written agreement)",
    summary:
      "N.H. RSA section 399-G:10(I) and (II): the commissioner must approve or deny a complete original application within 120 days after the completion date. If neither happens, the application is approved, and the license takes effect the first business day after that period. The commissioner may extend the review period only upon written agreement of the applicant.",
    days: 120,
    clockStarts: "the date the commissioner determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["nh_mt"],
  },
  {
    state: "NJ",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after all licensure requirements are satisfied (no deemed approval)",
    summary:
      "N.J.S.A. section 17:15C-9(b): the commissioner must approve or deny every initial license application within 120 days from the date the applicant has satisfied all requirements for licensure. The section does not treat silence as approval and does not state an extension.",
    days: 120,
    clockStarts: "the date the applicant has satisfied all requirements for licensure",
    deemedApproval: false,
    extendable: false,
    sourceIds: ["nj_mt"],
  },
  {
    state: "NM",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "N.M. Stat. section 58-32-204(B) and (C): when an original application is complete, the director must approve or deny within 120 days. If neither happens, the application is deemed approved, and the license takes effect the first business day after that period. The director may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the director determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["nm_mt"],
  },
  {
    state: "ND",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (extendable for good cause; no deemed approval)",
    summary:
      "N.D.C.C. section 13-09.1-13(1): the commissioner must approve or deny a complete original application within 120 days after the completion date, and may extend the period for good cause. The section does not treat silence as approval of an original license.",
    days: 120,
    clockStarts: "the date the commissioner determines the application is complete",
    deemedApproval: false,
    extendable: true,
    sourceIds: ["nd_mt"],
  },
  {
    state: "OK",
    license: "money-transmitter",
    kind: "statutory",
    label: "180 days after the application is complete (extendable at the Commissioner's discretion; no deemed approval)",
    summary:
      "Oklahoma H.B. 3521 (2026), effective November 1, 2026, and codified at 6 O.S. section 1566: the Commissioner must approve or deny a complete original application within 180 days after the completion date, or may extend the review period at the Commissioner's discretion. The section does not treat silence as approval.",
    days: 180,
    clockStarts: "the date the Commissioner deems the application complete",
    deemedApproval: false,
    extendable: true,
    sourceIds: ["ok_mt", "ok_bd_hb3521"],
  },
  {
    state: "SC",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "S.C. Code section 35-11-220(B) and (C): when an original application is complete, the Commissioner must approve or deny within 120 days. If neither happens, the application is considered approved, and the license takes effect the first business day after that period. The Commissioner may extend the period for good cause.",
    days: 120,
    clockStarts: "the date the Commissioner determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["sc_mt"],
  },
  {
    state: "SD",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "S.D.C.L. section 51A-17-64: the director must approve or deny a complete original application within 120 days after the completion date. If neither happens, the application is approved, and the license takes effect the first business day after that period. The director may extend the application period for good cause.",
    days: 120,
    clockStarts: "the date the director determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["sd_mt"],
  },
  {
    state: "TN",
    license: "money-transmitter",
    kind: "statutory",
    label: "180 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "Tenn. Code Ann. section 45-7-115(b) and (c): unless the commissioner extends the period or approves or denies the application within 180 days after determining it complete, the application is approved, and the license takes effect the first business day after that period. The commissioner may extend the period for good cause.",
    days: 180,
    clockStarts: "the date the commissioner determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["tn_mt"],
  },
  {
    state: "VT",
    license: "money-transmitter",
    kind: "statutory",
    label: "60 days after a complete application is submitted (no deemed approval)",
    summary:
      "8 V.S.A. section 2103(b) and (c): if the applicant meets the requirements, the Commissioner shall issue the license not later than 60 days after a complete application is submitted. If the applicant does not meet the requirements, the Commissioner shall notify the applicant of the denial not later than 60 days after the complete application is filed. The section does not treat silence as approval and does not state an extension of that 60-day period.",
    days: 60,
    clockStarts: "submission or filing of a complete application",
    deemedApproval: false,
    extendable: false,
    sourceIds: ["vt_mt"],
  },
  {
    state: "WV",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after a complete application (extendable for good cause; no deemed approval)",
    summary:
      "W. Va. Code section 32A-2-4(c): the commissioner must approve or deny every original license application within 120 days from the date a complete application is submitted, unless the commissioner extends the period for good cause. The section does not treat silence as approval.",
    days: 120,
    clockStarts: "the date a complete application is submitted",
    deemedApproval: false,
    extendable: true,
    sourceIds: ["wv_mt"],
  },
  {
    state: "WI",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after the application is complete (deemed approved if silent, extendable for good cause)",
    summary:
      "Wis. Stat. section 217.05(5)(f): the division must approve or deny an application within 120 days after the completion date. The division may extend the review period for good cause. Unless the period has been extended, an application not approved or denied within 120 days is deemed approved.",
    days: 120,
    clockStarts: "the date the division determines the application is complete",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["wi_mt"],
  },
  {
    state: "WY",
    license: "money-transmitter",
    kind: "statutory",
    label: "120 days after a complete application (deemed approved if silent, extendable with the applicant's written consent)",
    summary:
      "Wyo. Stat. section 40-22-110(b): the commissioner must approve or deny every original license application within 120 days from the date a complete application is submitted. The period may be extended with the applicant's written consent. If there is no approval or denial in the allowed or consented period, the application is deemed approved, and the license is effective the first day after that period.",
    days: 120,
    clockStarts: "the date a complete application is submitted",
    deemedApproval: true,
    extendable: true,
    sourceIds: ["wy_mt"],
  },
  {
    state: "CA",
    license: "mortgage",
    kind: "published_typical",
    label: "DRE: new MLO endorsement filings reviewed within 3 weeks (as of 4 May 2026)",
    summary:
      "The California Department of Real Estate publishes current processing times for mortgage loan originator license endorsements. As of 4 May 2026, DRE said new filings and sponsorship requests were reviewed within three weeks of submission. That is an individual MLO-endorsement clock, not a published typical time for a company mortgage lender or broker license at DFPI. DRE lists common delays: duplicate filings, unanswered questions, missing course information, and waiting on DOJ/FBI fingerprint reports.",
    days: 21,
    clockStarts: "submission of the NMLS MLO endorsement filing to DRE",
    deemedApproval: false,
    extendable: false,
    adjacent: true,
    asOf: "2026-05-04",
    sourceIds: ["ca_dre_times", "ca_dre_mlo"],
  },
];

export function clocksFor(state: string, license: LicenseId): Clock[] {
  return CLOCKS.filter((c) => c.state === state && c.license === license);
}

export function clocksForLicense(license: LicenseId): Clock[] {
  return CLOCKS.filter((c) => c.license === license);
}

export function clocksForState(state: string): Clock[] {
  return CLOCKS.filter((c) => c.state === state);
}

export function clockSources(clock: Clock): Source[] {
  return clock.sourceIds.map((id) => SOURCES[id]);
}
