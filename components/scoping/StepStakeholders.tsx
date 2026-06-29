"use client";

import type { FormAnswers } from "@/lib/blocker-logic";

interface Props {
  answers: FormAnswers;
  onChange: (updates: Partial<FormAnswers>) => void;
}

export default function StepStakeholders({ answers, onChange }: Props) {
  return (
    <div className="space-y-8">

      {/* Stakeholder identification */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Who is affected by your project?</h3>
        <p className="text-hp-muted text-sm mb-4">
          Describe the groups who may be positively or negatively affected — communities near collection or recycling sites, local governments, buyers, suppliers, and others.
        </p>
        <textarea
          rows={4}
          placeholder="e.g. Coastal fishing communities in Cebu (150 households), local barangay government units, informal waste collectors currently working the dumpsite, PET recycler offtaker in Mandaue City."
          value={answers.stakeholdersIdentified ?? ""}
          onChange={(e) => onChange({ stakeholdersIdentified: e.target.value })}
          style={{ resize: "vertical" }}
        />
      </div>

      <div className="border-t border-hp-border" />

      {/* Informal waste workers */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Are informal waste workers present in the project area?</h3>
        <p className="text-hp-muted text-sm mb-4">
          Informal waste pickers receive specific protection under Verra&apos;s safeguards. If they are present, the project must demonstrate their livelihoods are not negatively impacted.
        </p>
        <div className="grid grid-cols-3 gap-3">
          {([
            { val: "yes",     label: "Yes — present",      variant: "active-warn" },
            { val: "no",      label: "No — none present",  variant: "active" },
            { val: "unknown", label: "Not yet assessed",   variant: "active" },
          ] as const).map(({ val, label, variant }) => {
            const active = answers.informalWasteWorkers === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => onChange({ informalWasteWorkers: val })}
                className={`choice-btn text-center text-sm font-semibold ${active ? variant : ""}`}
              >
                {label}
                {active && <div className="text-xs mt-1">✓</div>}
              </button>
            );
          })}
        </div>

        {answers.informalWasteWorkers === "yes" && (
          <div className="callout-gold mt-4 text-sm text-amber-800">
            A safeguard plan for informal workers is required at validation. Halcyon can advise on best-practice integration models.
          </div>
        )}
        {answers.informalWasteWorkers === "unknown" && (
          <div className="callout-teal mt-4 text-sm text-hp-teal">
            We will flag this for assessment. A stakeholder mapping exercise is typically quick and low-cost.
          </div>
        )}
      </div>

      <div className="border-t border-hp-border" />

      {/* Environmental & social risk */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Environmental and social risk screening</h3>
        <p className="text-hp-muted text-sm mb-4">
          A preliminary screen of potential negative impacts. Brief notes are fine — a full assessment is required at validation.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Potential environmental impacts</label>
            <textarea
              rows={3}
              placeholder="e.g. Leachate risk from sorting facility; odour from storage; wastewater from washing lines."
              value={answers.environmentalRisks ?? ""}
              onChange={(e) => onChange({ environmentalRisks: e.target.value })}
              style={{ resize: "vertical" }}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Potential social impacts</label>
            <textarea
              rows={3}
              placeholder="e.g. Truck traffic noise near residential area. Project will formalise employment for ~20 informal collectors."
              value={answers.socialRisks ?? ""}
              onChange={(e) => onChange({ socialRisks: e.target.value })}
              style={{ resize: "vertical" }}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Proposed mitigation</label>
            <textarea
              rows={3}
              placeholder="e.g. Upgrade drainage before operations begin. Implement noise bund on north perimeter. Partner with NGO to support worker formalisation programme."
              value={answers.mitigationApproach ?? ""}
              onChange={(e) => onChange({ mitigationApproach: e.target.value })}
              style={{ resize: "vertical" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
