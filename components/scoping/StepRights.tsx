"use client";

import type { FormAnswers } from "@/lib/blocker-logic";

interface Props {
  answers: FormAnswers;
  onChange: (updates: Partial<FormAnswers>) => void;
}

const OWNERSHIP_OPTIONS = [
  { value: "license",   label: "Operating licence",    desc: "Government-issued licence to collect or recycle waste" },
  { value: "contract",  label: "Contract / agreement", desc: "Commercial contract with a waste generator or municipality" },
  { value: "land_agreement", label: "Land / site agreement", desc: "Lease, deed, or land-use agreement for the project site" },
  { value: "statutory", label: "Statutory authority",  desc: "Your entity has a statutory or regulatory mandate to operate" },
  { value: "other",     label: "Other legal basis",    desc: "Describe in the field below" },
  { value: "none",      label: "None identified yet",  desc: "No legal basis established at this stage" },
];

const MANDATORY_LAW_OPTIONS = [
  { value: "no",      label: "No mandatory law",     desc: "No legislation requiring this specific activity in our jurisdiction", variant: "active" },
  { value: "partial", label: "Partially mandated",   desc: "Some aspects may be legally required; others are voluntary",         variant: "active-warn" },
  { value: "yes",     label: "Mandatory by law",     desc: "The activity is required by national or regional legislation",        variant: "active-danger" },
  { value: "unknown", label: "Unknown — need to check", desc: "We haven't completed a regulatory analysis yet",                  variant: "active" },
];

export default function StepRights({ answers, onChange }: Props) {
  return (
    <div className="space-y-8">

      {/* Ownership basis */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">What is your legal basis to operate?</h3>
        <p className="text-hp-muted text-sm mb-4">
          Select the best description. Documentary evidence will be needed at validation — a preliminary description is sufficient now.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {OWNERSHIP_OPTIONS.map((opt) => {
            const active  = answers.ownershipBasis === opt.value;
            const isBad   = opt.value === "none";
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ownershipBasis: opt.value as FormAnswers["ownershipBasis"] })}
                className={`choice-btn ${active ? (isBad ? "active-danger" : "active") : ""}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-hp-body text-sm">{opt.label}</div>
                    <div className="text-xs text-hp-muted mt-0.5">{opt.desc}</div>
                  </div>
                  {active && <span className={`ml-2 font-semibold text-sm ${isBad ? "text-red-600" : "text-hp-teal"}`}>{isBad ? "✕" : "✓"}</span>}
                </div>
                {active && isBad && (
                  <p className="text-red-600 text-xs mt-2">A legal right to operate is required. This will flag as a blocker.</p>
                )}
              </button>
            );
          })}
        </div>

        {answers.ownershipBasis && answers.ownershipBasis !== "none" && (
          <div className="mt-4">
            <label className="block text-hp-muted text-sm mb-1.5">Brief description of the arrangement</label>
            <textarea
              rows={3}
              placeholder={
                answers.ownershipBasis === "license"
                  ? "e.g. We hold a waste management permit issued by the Ministry of Environment, valid until 2028."
                  : answers.ownershipBasis === "contract"
                  ? "e.g. We have a 5-year collection agreement with the Municipality of Cebu City, signed March 2023."
                  : answers.ownershipBasis === "land_agreement"
                  ? "e.g. We lease the sorting site under a 10-year agreement with the landowner, registered with the local land registry."
                  : answers.ownershipBasis === "statutory"
                  ? "e.g. As a government-owned waste authority, we hold a statutory mandate to manage municipal solid waste under Republic Act 9003."
                  : "e.g. Describe the legal basis for your right to collect or process plastic waste at this project site."
              }
              value={answers.ownershipDescription ?? ""}
              onChange={(e) => onChange({ ownershipDescription: e.target.value })}
              style={{ resize: "vertical" }}
            />
          </div>
        )}
      </div>

      <div className="border-t border-hp-border" />

      {/* Mandatory recycling law */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Is this activity legally mandated in your jurisdiction?</h3>
        <p className="text-hp-muted text-sm mb-4">
          Verra uses a <strong>regulatory surplus test</strong> — if the activity is required by law, it generally cannot generate credits. If no mandatory law applies, your project is more likely to be additional.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {MANDATORY_LAW_OPTIONS.map((opt) => {
            const active = answers.mandatoryRecyclingLaw === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ mandatoryRecyclingLaw: opt.value as FormAnswers["mandatoryRecyclingLaw"] })}
                className={`choice-btn ${active ? opt.variant : ""}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-hp-body text-sm">{opt.label}</div>
                    <div className="text-xs text-hp-muted mt-0.5">{opt.desc}</div>
                  </div>
                  {active && <span className="ml-2 font-semibold text-sm">✓</span>}
                </div>
                {active && opt.value === "yes" && (
                  <p className="text-red-600 text-xs mt-2">Mandatory activities do not pass the regulatory surplus test. This will flag as a blocker.</p>
                )}
                {active && opt.value === "partial" && (
                  <p className="text-amber-700 text-xs mt-2">A detailed regulatory analysis will be required at validation.</p>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <label className="block text-hp-muted text-sm mb-1.5">Describe the relevant regulations (if any)</label>
          <textarea
            rows={3}
            placeholder="e.g. Philippines Republic Act 9003 sets general waste targets but does not mandate specific collection operations by private entities."
            value={answers.regulatoryStatus ?? ""}
            onChange={(e) => onChange({ regulatoryStatus: e.target.value })}
            style={{ resize: "vertical" }}
          />
        </div>
      </div>
    </div>
  );
}
