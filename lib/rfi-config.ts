// RFI Pre-Engagement items (RFI-001 to RFI-021)
// Verra Plastic Waste Reduction Standard v1.0

export type CreditType = "Collection" | "Recycling" | "Both";
export type RequirementStatus = "Required" | "Optional" | "Conditional";
export type ProjectConfig = "Standalone" | "Grouped" | "Both";

export interface RFIItem {
  id: string;
  category: string;
  question: string;
  guidance: string;
  creditType: CreditType;
  projectConfig: ProjectConfig;
  status: RequirementStatus;
  conditionalTrigger?: string;
  verraRef: string;
}

export const PRE_ENGAGEMENT_ITEMS: RFIItem[] = [
  // --- Organisation Profile ---
  {
    id: "RFI-001",
    category: "Organisation Profile",
    question: "Legal entity name and registration details",
    guidance: "Full legal name, registration number, country of incorporation of the project proponent.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Program Guide - Project Proponent",
  },
  {
    id: "RFI-002",
    category: "Organisation Profile",
    question: "Key contacts and roles",
    guidance: "Names, titles, emails, phone numbers for primary project contact, technical lead and finance/admin contact.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "",
  },
  {
    id: "RFI-003",
    category: "Organisation Profile",
    question: "Other entities involved in the project",
    guidance: "Identify any waste management partners, aggregators, recyclers, NGOs, technology providers and their roles/responsibilities.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.2 Project Proponent and Other Entities",
  },

  // --- Project Concept ---
  {
    id: "RFI-004",
    category: "Project Concept",
    question: "Project activity type(s)",
    guidance: "Description of the proposed activity (e.g., waste collection from environment/dumpsites, mechanical recycling, chemical recycling, capacity addition, etc.).",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "PWRM0001 / PWRM0002 Applicability Conditions",
  },
  {
    id: "RFI-005",
    category: "Project Concept",
    question: "Indicative project location(s)",
    guidance: "Country/countries, region(s), site addresses, or geographic area for grouped projects.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.7 Project Location",
  },
  {
    id: "RFI-006",
    category: "Project Concept",
    question: "Project configuration",
    guidance: "Standalone single project activity, single project with multiple activities, or grouped project (multiple instances/sites).",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.3 Project Configuration",
  },
  {
    id: "RFI-007",
    category: "Project Concept",
    question: "Indicative project start date",
    guidance: "Date project began or will begin collecting and/or recycling plastic waste. Must be on or after 1 January 2016.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.5 Project Start Date",
  },
  {
    id: "RFI-008",
    category: "Project Concept",
    question: "Estimated annual plastic waste volumes — collection",
    guidance: "Estimated tonnes/year of plastic waste to be collected, by material type. High-level estimate for feasibility screening.",
    creditType: "Collection",
    projectConfig: "Both",
    status: "Required",
    conditionalTrigger: "Required if collection credit type",
    verraRef: "PWRM0001 Section 8",
  },
  {
    id: "RFI-009",
    category: "Project Concept",
    question: "Estimated annual plastic waste volumes — recycling",
    guidance: "Estimated tonnes/year of plastic waste to be recycled, by material type and recycling process (mechanical/chemical).",
    creditType: "Recycling",
    projectConfig: "Both",
    status: "Required",
    conditionalTrigger: "Required if recycling credit type",
    verraRef: "PWRM0002 Section 8",
  },
  {
    id: "RFI-010",
    category: "Project Concept",
    question: "End destination(s) of collected/recycled material",
    guidance: "Description of the appropriate end destination(s) for material (e.g., recycler, energy recovery, controlled landfill) per PWRM applicability conditions.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "PWRM0001/PWRM0002 Applicability Condition - end destinations",
  },

  // --- Ownership & Legal ---
  {
    id: "RFI-011",
    category: "Ownership & Legal",
    question: "Evidence of ownership / right to operate (preliminary)",
    guidance: "Indicative description of legal basis for operating the project (license, contract, land agreement, statutory right, etc.). Full evidence required at validation.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.4 Ownership",
  },
  {
    id: "RFI-012",
    category: "Ownership & Legal",
    question: "Regulatory status / relevant laws applicable",
    guidance: "Identify any laws, statutes, regulations or policies relevant to waste management in the project jurisdiction (for regulatory surplus / additionality screening).",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "PWRM0001/0002 Step 1: Regulatory Surplus",
  },

  // --- Baseline & Additionality ---
  {
    id: "RFI-013",
    category: "Baseline & Additionality",
    question: "Existing waste management practices (baseline conditions)",
    guidance: "Description of current/historical waste management practices in the absence of the project (e.g., open burning, dumping, uncontrolled disposal, current recycling rates).",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.9 Baseline Scenario",
  },
  {
    id: "RFI-014",
    category: "Baseline & Additionality",
    question: "Historical collection/recycling rate data (up to 3 years)",
    guidance: "Historical annual collection or recycling tonnage data for the 1–3 years prior to project start, where available, for baseline determination.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Conditional",
    conditionalTrigger: "Required where facility/operation pre-dates project start (capacity addition activities)",
    verraRef: "PWRM0001 Table 2b / PWRM0002 Table 3i",
  },
  {
    id: "RFI-015",
    category: "Baseline & Additionality",
    question: "Additionality narrative / barriers analysis",
    guidance: "Preliminary description of barriers (financial, technological, common practice) that the project helps overcome, and rationale for additionality.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.10 Additionality / PWRM Steps 2–3",
  },

  // --- Stakeholders & Safeguards ---
  {
    id: "RFI-016",
    category: "Stakeholders & Safeguards",
    question: "Stakeholder identification (preliminary)",
    guidance: "Identify potentially affected stakeholder groups, including informal waste workers and marginalised/vulnerable groups.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.13 Stakeholder Engagement",
  },
  {
    id: "RFI-017",
    category: "Stakeholders & Safeguards",
    question: "Environmental and social risk screening",
    guidance: "Preliminary identification of potential negative environmental/social impacts and proposed mitigation approach.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.14 Safeguards",
  },

  // --- Commercial / Programmatic ---
  {
    id: "RFI-018",
    category: "Commercial / Programmatic",
    question: "Project crediting period preference",
    guidance: "Indicate preference for 7-year (twice renewable) or 10-year fixed crediting period.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "Plastic Standard 3.6 Project Crediting Period",
  },
  {
    id: "RFI-019",
    category: "Commercial / Programmatic",
    question: "Methodology applicability self-assessment",
    guidance: "Confirmation of which Plastic Program methodology(ies) the project is expected to apply (PWRM0001 Collection and/or PWRM0002 Recycling) and check against applicability conditions.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Required",
    verraRef: "PWRM0001 / PWRM0002 Section 4 Applicability Conditions",
  },
  {
    id: "RFI-020",
    category: "Commercial / Programmatic",
    question: "Validation/Verification body (VVB) preference or appointment status",
    guidance: "Whether the proponent has already engaged or has a preference for a VVB.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Optional",
    verraRef: "Plastic Standard 4.1 Validation and Verification Requirements",
  },
  {
    id: "RFI-021",
    category: "Commercial / Programmatic",
    question: "Commercially sensitive information flags",
    guidance: "Identify any information the proponent considers commercially sensitive that may need protection in public-facing documentation.",
    creditType: "Both",
    projectConfig: "Both",
    status: "Optional",
    verraRef: "Plastic Program Guide - Commercially Sensitive Information",
  },
];

export const STEPS = [
  {
    id: "organisation",
    title: "Your Organisation",
    subtitle: "Tell us who's behind this project",
    emoji: "🏢",
    rfiIds: ["RFI-001", "RFI-002", "RFI-003"],
  },
  {
    id: "project",
    title: "The Project",
    subtitle: "What are you building, and where",
    emoji: "♻️",
    rfiIds: ["RFI-004", "RFI-005", "RFI-006", "RFI-007", "RFI-008", "RFI-009", "RFI-010"],
  },
  {
    id: "rights",
    title: "Rights & Legal",
    subtitle: "Confirm your mandate to operate",
    emoji: "⚖️",
    rfiIds: ["RFI-011", "RFI-012"],
  },
  {
    id: "baseline",
    title: "Baseline & Impact",
    subtitle: "What's happening without your project",
    emoji: "📊",
    rfiIds: ["RFI-013", "RFI-014", "RFI-015"],
  },
  {
    id: "stakeholders",
    title: "People & Planet",
    subtitle: "Community and environmental considerations",
    emoji: "🌍",
    rfiIds: ["RFI-016", "RFI-017"],
  },
  {
    id: "commercial",
    title: "Commercial Terms",
    subtitle: "Crediting period and programme setup",
    emoji: "💰",
    rfiIds: ["RFI-018", "RFI-019", "RFI-020", "RFI-021"],
  },
];
