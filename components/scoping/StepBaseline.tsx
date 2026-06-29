"use client";

import type { FormAnswers } from "@/lib/blocker-logic";

interface Props {
  answers: FormAnswers;
  onChange: (updates: Partial<FormAnswers>) => void;
}

const BASELINE_OPTIONS = [
  { value: "open_burning",       label: "Open burning",                 desc: "Plastic incinerated in the open without energy capture" },
  { value: "open_dumping",       label: "Open dumping / littering",     desc: "Plastic ends up in open dumps, waterways, or the environment" },
  { value: "controlled_landfill",label: "Controlled landfill",          desc: "Plastic goes to a managed, lined landfill facility" },
  { value: "informal_collection",label: "Informal / unstructured collection", desc: "Informal waste pickers without formal recycling" },
  { value: "none",               label: "No waste management in place", desc: "No formal collection or recycling for this plastic stream" },
];

const BARRIER_OPTIONS = [
  { value: "financial",       label: "Financial barriers",     desc: "Project is not viable without credit revenue — e.g. high collection or transport costs, low recyclate prices" },
  { value: "technological",   label: "Technological barriers", desc: "No suitable recycling technology or infrastructure exists locally" },
  { value: "common_practice", label: "Not common practice",   desc: "This type of collection or recycling is not the prevailing practice in the region" },
];

export default function StepBaseline({ answers, onChange }: Props) {
  const baselinePractices = answers.currentBaselinePractice ?? [];
  const barriers          = answers.additionalityBarriers    ?? [];
  const isCapacityAdd     = (answers.activityTypes ?? []).includes("capacity_addition");

  const togglePractice = (val: string) => {
    const next = baselinePractices.includes(val)
      ? baselinePractices.filter((p) => p !== val)
      : [...baselinePractices, val];
    onChange({ currentBaselinePractice: next });
  };

  const toggleBarrier = (val: string) => {
    const next = barriers.includes(val)
      ? barriers.filter((b) => b !== val)
      : [...barriers, val];
    onChange({ additionalityBarriers: next });
  };

  return (
    <div className="space-y-8">

      {/* Baseline conditions */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">What happens to this plastic today, without your project?</h3>
        <p className="text-hp-muted text-sm mb-4">
          Select all that apply. This establishes the baseline — what would occur in the absence of your project.
        </p>
        <div className="space-y-2">
          {BASELINE_OPTIONS.map((opt) => {
            const active = baselinePractices.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => togglePractice(opt.value)}
                className={`choice-btn w-full ${active ? "active" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-hp-body text-sm">{opt.label}</div>
                    <div className="text-xs text-hp-muted mt-0.5">{opt.desc}</div>
                  </div>
                  {active && <span className="text-hp-teal font-semibold text-sm ml-4">✓</span>}
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-4">
          <label className="block text-hp-muted text-sm mb-1.5">Additional context on baseline conditions</label>
          <textarea
            rows={3}
            placeholder="e.g. Prior to this project, approximately 95% of plastic waste in the target area was openly dumped in coastal areas or burned by households."
            value={answers.baselineDescription ?? ""}
            onChange={(e) => onChange({ baselineDescription: e.target.value })}
            style={{ resize: "vertical" }}
          />
        </div>
      </div>

      {/* Historical data — conditional on capacity addition */}
      {isCapacityAdd && (
        <>
          <div className="border-t border-hp-border" />
          <div>
            <div className="callout-gold mb-4 text-sm text-amber-800">
              Capacity addition selected — Verra requires historical operational data to establish the baseline.
            </div>
            <h3 className="text-hp-body font-semibold text-base mb-1">Does this facility pre-date the project start?</h3>
            <div className="flex gap-3 mb-4">
              {(["yes", "no"] as const).map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => onChange({ facilityPreDatesProject: val })}
                  className={`px-5 py-2.5 rounded-lg border text-sm font-semibold transition-all ${
                    answers.facilityPreDatesProject === val
                      ? "border-hp-teal bg-hp-teal-tint text-hp-teal"
                      : "border-hp-border text-hp-muted hover:border-hp-teal bg-white"
                  }`}
                >
                  {val === "yes" ? "Yes, pre-dates project start" : "No, it is new"}
                </button>
              ))}
            </div>
            {answers.facilityPreDatesProject === "yes" && (
              <div>
                <label className="block text-hp-muted text-sm mb-1.5">Describe available historical data (1–3 years)</label>
                <textarea
                  rows={3}
                  placeholder="e.g. We have weighbridge records for 2021–2023 showing annual throughput of approx. 800 t/yr. We can provide sales invoices and operational logs."
                  value={answers.historicalTonnageData ?? ""}
                  onChange={(e) => onChange({ historicalTonnageData: e.target.value })}
                  style={{ resize: "vertical" }}
                />
              </div>
            )}
          </div>
        </>
      )}

      <div className="border-t border-hp-border" />

      {/* Additionality barriers */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">What barriers does your project overcome?</h3>
        <p className="text-hp-muted text-sm mb-4">
          Verra&apos;s additionality test requires you to demonstrate at least one significant barrier. Select all that apply.
        </p>
        <div className="space-y-2 mb-4">
          {BARRIER_OPTIONS.map((opt) => {
            const active = barriers.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => toggleBarrier(opt.value)}
                className={`choice-btn w-full ${active ? "active" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-hp-body text-sm">{opt.label}</div>
                    <div className="text-xs text-hp-muted mt-0.5">{opt.desc}</div>
                  </div>
                  {active && <span className="text-hp-teal font-semibold text-sm ml-4">✓</span>}
                </div>
              </button>
            );
          })}
        </div>

        {barriers.length === 0 && (
          <div className="flex items-center gap-2 text-red-600 text-sm mb-4">
            <span>⚠</span>
            <span>At least one barrier must be demonstrated for additionality. This will flag as a blocker if left unaddressed.</span>
          </div>
        )}

        <label className="block text-hp-muted text-sm mb-1.5">Additionality narrative</label>
        <textarea
          rows={4}
          placeholder="e.g. Without plastic credit revenue, the collection and sorting operation is not financially viable — recyclate prices in our market (~$80/t for mixed plastics) do not cover logistics and labour costs of ~$120/t."
          value={answers.additionalityNarrative ?? ""}
          onChange={(e) => onChange({ additionalityNarrative: e.target.value })}
          style={{ resize: "vertical" }}
        />
      </div>
    </div>
  );
}
