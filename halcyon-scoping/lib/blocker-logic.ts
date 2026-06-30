// Verra Plastic Program conformance checker
// Flags blockers (hard disqualifiers), cautions (soft risks), and green lights

export interface FormAnswers {
  // RFI-001
  legalEntityName?: string;
  registrationNumber?: string;
  countryOfIncorporation?: string;

  // RFI-002
  primaryContactName?: string;
  primaryContactTitle?: string;
  primaryContactEmail?: string;
  primaryContactPhone?: string;
  technicalLeadName?: string;
  technicalLeadTitle?: string;
  technicalLeadEmail?: string;
  financeContactName?: string;
  financeContactTitle?: string;
  financeContactEmail?: string;
  financeContactPhone?: string;

  // RFI-003
  otherEntities?: string;

  // RFI-004
  activityTypes?: string[]; // e.g. ["collection", "mechanical_recycling", "chemical_recycling", "capacity_addition"]
  projectDescription?: string; // free-text description of the project

  // RFI-005
  projectCountries?: string;
  projectRegions?: string;

  // RFI-006
  projectConfig?: "standalone" | "grouped" | "multiple_activities";

  // RFI-007
  projectStartDate?: string; // ISO date string

  // RFI-008 (collection)
  estimatedCollectionTonnesPerYear?: number;
  collectionMaterialTypes?: string;

  // RFI-009 (recycling)
  estimatedRecyclingTonnesPerYear?: number;
  recyclingMaterialTypes?: string;
  recyclingProcess?: string[]; // ["mechanical", "chemical"]

  // RFI-010
  endDestinations?: string[]; // ["recycler", "energy_recovery", "controlled_landfill", "uncontrolled_landfill", "open_burning", "other"]
  endDestinationDescription?: string; // description when "other" is selected

  // RFI-011
  ownershipBasis?: string; // "license" | "contract" | "land_agreement" | "statutory" | "none" | "other"
  ownershipDescription?: string;

  // RFI-012
  regulatoryStatus?: string;
  mandatoryRecyclingLaw?: "yes" | "no" | "partial" | "unknown";

  // RFI-013
  currentBaselinePractice?: string[]; // ["open_burning", "open_dumping", "controlled_landfill", "informal_collection", "none"]
  baselineDescription?: string;

  // RFI-014
  facilityPreDatesProject?: "yes" | "no";
  historicalTonnageData?: string;

  // RFI-015
  additionalityBarriers?: string[]; // ["financial", "technological", "common_practice"]
  additionalityNarrative?: string;

  // RFI-016
  stakeholdersIdentified?: string;
  informalWasteWorkers?: "yes" | "no" | "unknown";

  // RFI-017
  environmentalRisks?: string;
  socialRisks?: string;
  mitigationApproach?: string;

  // RFI-018
  creditingPeriodPreference?: "7_year" | "10_year";

  // RFI-019
  methodologiesApplicable?: string[]; // ["PWRM0001", "PWRM0002"]

  // RFI-020
  vvbStatus?: "appointed" | "preferred" | "not_yet";
  vvbName?: string;

  // RFI-021
  commerciallySensitiveInfo?: string;

  // Derived
  creditType?: "Collection" | "Recycling" | "Both";
}

export type FlagSeverity = "blocker" | "caution" | "ok";

export interface ConformanceFlag {
  id: string;
  rfiRef: string;
  severity: FlagSeverity;
  title: string;
  detail: string;
  verraRef?: string;
  recommendation?: string;
}

export interface ConformanceResult {
  blockers: ConformanceFlag[];
  cautions: ConformanceFlag[];
  greenLights: ConformanceFlag[];
  overallStatus: "blocked" | "caution" | "clear";
  readyForFinancialModel: boolean;
}

export function checkConformance(answers: FormAnswers): ConformanceResult {
  const blockers: ConformanceFlag[] = [];
  const cautions: ConformanceFlag[] = [];
  const greenLights: ConformanceFlag[] = [];

  // ─── BLOCKER: Project start date before 1 Jan 2016 ───────────────────────
  if (answers.projectStartDate) {
    const startDate = new Date(answers.projectStartDate);
    const minDate = new Date("2016-01-01");
    if (startDate < minDate) {
      blockers.push({
        id: "B001",
        rfiRef: "RFI-007",
        severity: "blocker",
        title: "Project start date pre-dates eligibility window",
        detail: `The Verra Plastic Program requires projects to start on or after 1 January 2016. Your indicated start date of ${startDate.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })} falls outside this window.`,
        verraRef: "Plastic Standard 3.5 Project Start Date",
        recommendation: "Confirm the actual date plastic waste collection or recycling activity commenced. If activity began before 2016, only tonnes processed from January 2016 onwards are eligible.",
      });
    } else {
      greenLights.push({
        id: "G001",
        rfiRef: "RFI-007",
        severity: "ok",
        title: "Project start date within eligibility window",
        detail: "Project start date is on or after 1 January 2016.",
        verraRef: "Plastic Standard 3.5",
      });
    }
  }

  // ─── BLOCKER: Prohibited end destinations ────────────────────────────────
  if (answers.endDestinations && answers.endDestinations.length > 0) {
    const prohibited = ["open_burning", "uncontrolled_landfill"];
    const hasProhibited = answers.endDestinations.some((d) =>
      prohibited.includes(d)
    );
    if (hasProhibited) {
      blockers.push({
        id: "B002",
        rfiRef: "RFI-010",
        severity: "blocker",
        title: "Prohibited end destination selected",
        detail: "Open burning and uncontrolled landfill are not approved end destinations under PWRM0001/PWRM0002 applicability conditions. Material must flow to a recycler, energy recovery facility, or controlled/sanitary landfill.",
        verraRef: "PWRM0001/PWRM0002 Applicability Conditions",
        recommendation: "Confirm end destination with waste management partners. Only appropriate end destinations qualify for credit issuance.",
      });
    } else {
      greenLights.push({
        id: "G002",
        rfiRef: "RFI-010",
        severity: "ok",
        title: "End destinations appear compliant",
        detail: "Indicated end destinations are consistent with PWRM applicability conditions.",
      });
    }
  }

  // ─── BLOCKER: No ownership / right to operate ────────────────────────────
  if (answers.ownershipBasis === "none") {
    blockers.push({
      id: "B003",
      rfiRef: "RFI-011",
      severity: "blocker",
      title: "No legal basis to operate identified",
      detail: "The Verra Plastic Standard requires project proponents to demonstrate ownership or a legal right to operate (license, contract, statutory right, etc.). No such basis has been indicated.",
      verraRef: "Plastic Standard 3.4 Ownership",
      recommendation: "Establish the legal basis for project operations before proceeding to validation. A contract, operating licence, or statutory authorisation is required.",
    });
  } else if (answers.ownershipBasis) {
    greenLights.push({
      id: "G003",
      rfiRef: "RFI-011",
      severity: "ok",
      title: "Ownership basis identified",
      detail: "A preliminary legal basis for operating has been indicated.",
    });
  }

  // ─── BLOCKER: Mandatory recycling law undermines additionality ───────────
  if (answers.mandatoryRecyclingLaw === "yes") {
    blockers.push({
      id: "B004",
      rfiRef: "RFI-012",
      severity: "blocker",
      title: "Mandatory recycling law may negate regulatory surplus",
      detail: "A mandatory recycling or waste collection law appears to be in force in the project jurisdiction. Under PWRM Step 1 (Regulatory Surplus), activities legally required by law do not qualify for credits — the project must go above and beyond legal requirements.",
      verraRef: "PWRM0001/0002 Step 1: Regulatory Surplus",
      recommendation: "Conduct a detailed regulatory surplus analysis. If the law mandates the specific activity, the project may not pass additionality Step 1. Seek legal advice on the scope and enforcement status of the applicable regulation.",
    });
  } else if (answers.mandatoryRecyclingLaw === "partial") {
    cautions.push({
      id: "C001",
      rfiRef: "RFI-012",
      severity: "caution",
      title: "Partial mandatory recycling law — regulatory surplus analysis required",
      detail: "Some aspects of the project activity may be legally mandated. A careful regulatory surplus analysis (PWRM Step 1) will be needed to delineate which activities are additional.",
      verraRef: "PWRM0001/0002 Step 1",
      recommendation: "Commission a legal memo on the scope and enforceability of applicable waste regulations ahead of validation.",
    });
  } else if (answers.mandatoryRecyclingLaw === "no") {
    greenLights.push({
      id: "G004",
      rfiRef: "RFI-012",
      severity: "ok",
      title: "No mandatory recycling law indicated",
      detail: "Project activity does not appear legally mandated, supporting a positive regulatory surplus determination.",
    });
  }

  // ─── BLOCKER: No additionality barriers identified ───────────────────────
  if (
    answers.additionalityBarriers !== undefined &&
    answers.additionalityBarriers.length === 0
  ) {
    blockers.push({
      id: "B005",
      rfiRef: "RFI-015",
      severity: "blocker",
      title: "No additionality barriers identified",
      detail: "Verra requires demonstration that the project overcomes at least one significant barrier (financial, technological, or common practice). No barriers have been indicated.",
      verraRef: "Plastic Standard 3.10 / PWRM Steps 2–3",
      recommendation: "Develop an additionality narrative identifying the specific barriers overcome. Common barriers in plastic projects include: lack of buyer offtake contracts, high sorting/logistics costs, absence of local recycling infrastructure.",
    });
  } else if (
    answers.additionalityBarriers &&
    answers.additionalityBarriers.length > 0
  ) {
    greenLights.push({
      id: "G005",
      rfiRef: "RFI-015",
      severity: "ok",
      title: "Additionality barriers identified",
      detail: `${answers.additionalityBarriers.length} barrier type(s) identified, providing a basis for additionality demonstration.`,
    });
  }

  // ─── BLOCKER: Credit type vs activity mismatch ───────────────────────────
  const wantsCollection = answers.activityTypes?.includes("collection");
  const wantsRecycling =
    answers.activityTypes?.some((a) =>
      ["mechanical_recycling", "chemical_recycling"].includes(a)
    ) ?? false;

  if (wantsCollection && !answers.estimatedCollectionTonnesPerYear) {
    cautions.push({
      id: "C002",
      rfiRef: "RFI-008",
      severity: "caution",
      title: "Collection volumes not provided",
      detail: "You indicated a collection activity but have not provided estimated annual collection volumes. These are needed for financial modelling and feasibility screening.",
      verraRef: "PWRM0001 Section 8",
      recommendation: "Provide a rough estimate of tonnes per year. Even a broad range (e.g., 500–2,000 t/yr) is sufficient at this stage.",
    });
  }

  if (wantsRecycling && !answers.estimatedRecyclingTonnesPerYear) {
    cautions.push({
      id: "C003",
      rfiRef: "RFI-009",
      severity: "caution",
      title: "Recycling volumes not provided",
      detail: "You indicated a recycling activity but have not provided estimated annual recycling volumes. These are needed for financial modelling and feasibility screening.",
      verraRef: "PWRM0002 Section 8",
      recommendation: "Provide an estimated input tonnage to the recycling process per year.",
    });
  }

  // ─── CAUTION: Capacity addition — 3-year historical data required ─────────
  if (
    answers.activityTypes?.includes("capacity_addition") &&
    answers.facilityPreDatesProject === "yes" &&
    !answers.historicalTonnageData
  ) {
    cautions.push({
      id: "C004",
      rfiRef: "RFI-014",
      severity: "caution",
      title: "Capacity addition: historical tonnage data needed",
      detail: "Your activity type includes capacity addition and the facility pre-dates the project start. PWRM requires up to 3 years of historical collection/recycling data to establish the baseline.",
      verraRef: "PWRM0001 Table 2b / PWRM0002 Table 3i",
      recommendation: "Gather operational records, weighbridge tickets, or sales invoices covering the 1–3 years before the project start date.",
    });
  }

  // ─── CAUTION: Informal waste workers not considered ───────────────────────
  if (answers.informalWasteWorkers === "unknown") {
    cautions.push({
      id: "C005",
      rfiRef: "RFI-016",
      severity: "caution",
      title: "Informal waste worker presence unknown",
      detail: "Verra's safeguards require specific attention to informal waste workers who may be affected by the project. Their presence is currently unknown.",
      verraRef: "Plastic Standard 3.14 Safeguards",
      recommendation: "Conduct a rapid stakeholder mapping to identify whether informal waste workers are operating in the project area. Their livelihoods must be protected or enhanced.",
    });
  } else if (answers.informalWasteWorkers === "yes") {
    cautions.push({
      id: "C006",
      rfiRef: "RFI-016",
      severity: "caution",
      title: "Informal waste workers present — safeguard plan required",
      detail: "Informal waste workers are present in the project area. A specific safeguard plan addressing their livelihoods, working conditions, and integration into the project is required.",
      verraRef: "Plastic Standard 3.14 Safeguards",
      recommendation: "Develop an informal worker safeguard plan prior to validation. Consider formal integration, fair compensation, and capacity-building programmes.",
    });
  }

  // ─── CAUTION: Grouped project — additional complexity ────────────────────
  if (answers.projectConfig === "grouped") {
    cautions.push({
      id: "C007",
      rfiRef: "RFI-006",
      severity: "caution",
      title: "Grouped project configuration — additional validation requirements",
      detail: "Grouped projects require geodetic polygon boundaries, eligibility criteria for new instances, and a central plastic waste information system. These add complexity to the validation process.",
      verraRef: "Plastic Standard 3.3 Grouped Projects",
      recommendation: "Begin scoping the information management system and geodetic mapping early. Budget additional time and cost for grouped project validation.",
    });
  }

  // ─── GREEN: Volume thresholds ─────────────────────────────────────────────
  const totalTonnes =
    (answers.estimatedCollectionTonnesPerYear ?? 0) +
    (answers.estimatedRecyclingTonnesPerYear ?? 0);
  if (totalTonnes > 0 && totalTonnes < 100) {
    cautions.push({
      id: "C008",
      rfiRef: "RFI-008",
      severity: "caution",
      title: "Low projected volumes — credit economics may be marginal",
      detail: `Total estimated throughput of ~${totalTonnes} t/yr may generate limited credit revenue. Transaction costs (validation, verification, registry fees) are largely fixed regardless of project scale.`,
      recommendation: "Review the financial model carefully. Consider whether volumes can be aggregated across sites, or whether a grouped project structure can improve economics.",
    });
  } else if (totalTonnes >= 100) {
    greenLights.push({
      id: "G006",
      rfiRef: "RFI-008",
      severity: "ok",
      title: "Volumes above minimum economic threshold",
      detail: `Estimated throughput of ~${totalTonnes} t/yr is likely sufficient for a viable credit project.`,
    });
  }

  // ─── GREEN: No blockers on methodology ───────────────────────────────────
  if (
    answers.methodologiesApplicable &&
    answers.methodologiesApplicable.length > 0
  ) {
    greenLights.push({
      id: "G007",
      rfiRef: "RFI-019",
      severity: "ok",
      title: "Methodology identified",
      detail: `Applicable methodology/ies: ${answers.methodologiesApplicable.join(", ")}.`,
    });
  }

  // ─── CAUTION: No VVB identified ──────────────────────────────────────────
  if (answers.vvbStatus === "not_yet") {
    cautions.push({
      id: "C009",
      rfiRef: "RFI-020",
      severity: "caution",
      title: "No VVB engaged or identified",
      detail: "A Validation/Verification Body (VVB) must be engaged before validation can begin. VVB availability and lead times can delay project timelines.",
      verraRef: "Plastic Standard 4.1",
      recommendation: "Approach VVBs early — accredited options include SCS Global Services, Bureau Veritas, and DNV. Budget 3–6 months for the validation process.",
    });
  }

  const overallStatus =
    blockers.length > 0
      ? "blocked"
      : cautions.length > 0
      ? "caution"
      : "clear";

  // Financial model is ready if: key volumes, start date, location, and credit type are present
  const readyForFinancialModel =
    blockers.filter((b) =>
      ["B001", "B002", "B003"].includes(b.id)
    ).length === 0 &&
    totalTonnes > 0 &&
    !!answers.projectStartDate &&
    !!answers.projectCountries;

  return { blockers, cautions, greenLights, overallStatus, readyForFinancialModel };
}

// Derive credit type from activity types
export function deriveCreditType(
  activityTypes: string[]
): "Collection" | "Recycling" | "Both" | undefined {
  const hasCollection = activityTypes.includes("collection");
  const hasRecycling = activityTypes.some((a) =>
    ["mechanical_recycling", "chemical_recycling"].includes(a)
  );
  if (hasCollection && hasRecycling) return "Both";
  if (hasCollection) return "Collection";
  if (hasRecycling) return "Recycling";
  return undefined;
}
