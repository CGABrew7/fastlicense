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
  {
    state: "AR",
    license: "lending",
    licenseRequired: false,
    label: "No state consumer lender license required",
    summary:
      "Arkansas does not issue a state non-bank consumer installment or small-loan lender license. The Arkansas State Bank Department regulates state-chartered banks. Arkansas Constitution Amendment 89 caps interest on other loans at 17 percent a year. Mortgage, money transmitter, and collection licenses are separate products.",
    sourceIds: ["ar_bank_faq", "ar_const_amd_89"],
  },
  {
    state: "UT",
    license: "lending",
    licenseRequired: false,
    label: "No general consumer lender license; notification required",
    summary:
      "Utah does not issue a general consumer lender license. Utah Code section 70C-8-202 requires a Consumer Credit Notification, filed through NMLS at least 30 days before commencing business. Mortgage and money transmitter licenses are separate products.",
    sourceIds: ["ut_70c_8_202"],
  },
  {
    state: "AL",
    license: "collection",
    licenseRequired: false,
    label: "No regulatory collection agency license; county privilege license only",
    summary:
      "Alabama does not issue a regulatory state collection agency license and does not require a collection-agency surety bond. Ala. Code section 40-12-80 requires a county business privilege tax license. Federal FDCPA duties can still apply.",
    sourceIds: ["al_privilege_handbook"],
  },
  {
    state: "DE",
    license: "collection",
    licenseRequired: false,
    label: "No regulatory collection agency license; occupational tax license only",
    summary:
      "Delaware does not issue a regulatory state collection agency license. 30 Del. C. section 2301(a)(11) requires a Division of Revenue occupational business tax license. Federal FDCPA duties can still apply.",
    sourceIds: ["de_30_2301"],
  },
  {
    state: "GA",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Georgia has no collection agency licensing statute. The state does not require a collection agency license, registration, or bond. Federal FDCPA duties can still apply.",
    sourceIds: ["ga_dbf"],
  },
  {
    state: "IA",
    license: "collection",
    licenseRequired: false,
    label: "No state debt collector license; Attorney General notification only",
    summary:
      "The Iowa Attorney General states that Iowa does not license debt collectors. Iowa Code section 537.6202 requires an annual notification filing above the statutory volume threshold. Federal FDCPA duties can still apply.",
    sourceIds: ["ia_ag_debt_notice", "ia_537_6202"],
  },
  {
    state: "KS",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Kansas has no general collection agency license statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["ks_revisor"],
  },
  {
    state: "KY",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Kentucky has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["ky_kfi"],
  },
  {
    state: "LA",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license; Secretary of State registration only",
    summary:
      "Acts 2003, No. 638 repealed the Louisiana Collection Agency Regulation Act. The Office of Financial Institutions does not license collection agencies. La. R.S. section 9:3534.1 requires Secretary of State registration. Federal FDCPA duties can still apply.",
    sourceIds: ["la_ofi_collection", "la_9_3534_1"],
  },
  {
    state: "MS",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Mississippi has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["ms_dbcf"],
  },
  {
    state: "MO",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Missouri has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["mo_finance"],
  },
  {
    state: "MT",
    license: "collection",
    licenseRequired: false,
    label: "No general state collection agency license required",
    summary:
      "Montana does not issue a general state collection agency license. Collecting on a Montana Consumer Loan Act loan separately requires a Consumer Loan License. Federal FDCPA duties can still apply.",
    sourceIds: ["mt_bfid", "mt_banking"],
  },
  {
    state: "NH",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "New Hampshire has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["nh_banking", "nh_gc"],
  },
  {
    state: "NJ",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license; $5,000 bond required",
    summary:
      "New Jersey does not issue a state collection agency license. N.J.S.A. section 45:18-1 requires a $5,000 surety bond filed with the New Jersey Division of Revenue and Enterprise Services. Federal FDCPA duties can still apply.",
    sourceIds: ["nj_dores_bond"],
  },
  {
    state: "NY",
    license: "collection",
    licenseRequired: false,
    label: "No statewide collection agency license; local city licenses apply",
    summary:
      "New York does not issue a statewide collection agency license. New York City, Buffalo, and Yonkers require local municipal collection licenses. Federal FDCPA duties can still apply.",
    sourceIds: ["nyc_dcwp_collection"],
  },
  {
    state: "OH",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Ohio has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["oh_com"],
  },
  {
    state: "OK",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Oklahoma has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["ok_docc"],
  },
  {
    state: "PA",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Pennsylvania has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["pa_dobs"],
  },
  {
    state: "SC",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "South Carolina has no collection agency licensing statute. The state does not require a collection agency license or bond. Federal FDCPA duties can still apply.",
    sourceIds: ["sc_consumer"],
  },
  {
    state: "SD",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "South Dakota has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["sd_banking"],
  },
  {
    state: "TX",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license; $10,000 bond required",
    summary:
      "Texas does not issue a state collection agency license. Tex. Fin. Code section 392.101 requires a $10,000 surety bond filed with the Texas Secretary of State. Federal FDCPA duties can still apply.",
    sourceIds: ["tx_fin_392", "tx_sos"],
  },
  {
    state: "UT",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Utah H.B. 20 (2023), effective May 3, 2023, repealed Utah Code sections 12-1-1 through 12-1-10. Utah does not require a state collection agency license, registration, or bond. Federal FDCPA duties can still apply.",
    sourceIds: ["ut_hb20"],
  },
  {
    state: "VT",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Vermont has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["vt_dfr"],
  },
  {
    state: "VA",
    license: "collection",
    licenseRequired: false,
    label: "No state collection agency license required",
    summary:
      "Virginia has no collection agency licensing statute. The state does not issue a collection agency license. Federal FDCPA duties can still apply.",
    sourceIds: ["va_scc"],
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
