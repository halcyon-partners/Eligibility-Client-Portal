"use client";

import type { FormAnswers } from "@/lib/blocker-logic";

interface Props {
  answers: FormAnswers;
  onChange: (updates: Partial<FormAnswers>) => void;
}

const CREDITING_OPTIONS = [
  { value: "7_year",  label: "7-year (twice renewable)", desc: "Shorter initial commitment, renewable up to 21 years total. Maximum flexibility.", highlight: "Most common" },
  { value: "10_year", label: "10-year fixed",            desc: "Longer commitment, no renewal required. Suited to stable long-term operations.",   highlight: "Higher certainty" },
];

const VVB_OPTIONS = [
  { value: "appointed", label: "VVB appointed",   desc: "We have already contracted a Validation / Verification Body" },
  { value: "preferred", label: "VVB identified",  desc: "We have a preferred VVB in mind but not yet contracted" },
  { value: "not_yet",   label: "Not yet",         desc: "We haven't engaged with a VVB yet" },
];

export default function StepCommercial({ answers, onChange }: Props) {
  const methodologies   = answers.methodologiesApplicable ?? [];
  const activityTypes   = answers.activityTypes           ?? [];

  const suggested: string[] = [];
  if (activityTypes.includes("collection")) suggested.push("PWRM0001");
  if (activityTypes.some((a) => ["mechanical_recycling", "chemical_recycling", "capacity_addition"].includes(a))) suggested.push("PWRM0002");

  const toggleMethod = (val: string) => {
    const next = methodologies.includes(val)
      ? methodologies.filter((m) => m !== val)
      : [...methodologies, val];
    onChange({ methodologiesApplicable: next });
  };

  return (
    <div className="space-y-8">

      {/* Crediting period */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Crediting period preference</h3>
        <p className="text-hp-muted text-sm mb-4">
          Determines how long your project can generate Plastic Credits. Halcyon will advise on the best fit for your timeline and financing structure.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {CREDITING_OPTIONS.map((opt) => {
            const active = answers.creditingPeriodPreference === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ creditingPeriodPreference: opt.value as FormAnswers["creditingPeriodPreference"] })}
                className={`choice-btn ${active ? "active" : ""}`}
              >
                <div className="flex justify-between items-start mb-1.5">
                  <span className="font-semibold text-hp-body text-sm">{opt.label}</span>
                  {active && <span className="text-hp-teal font-semibold text-sm">✓</span>}
                </div>
                <p className="text-xs text-hp-muted mb-2">{opt.desc}</p>
                <span className="inline-block bg-hp-teal-tint text-hp-teal text-xs font-semibold px-2 py-0.5 rounded-full">
                  {opt.highlight}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-hp-border" />

      {/* Methodology */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Applicable Verra methodology</h3>
        <p className="text-hp-muted text-sm mb-3">Confirm which methodology(ies) apply to your project.</p>

        {suggested.length > 0 && (
          <div className="callout-teal mb-4 text-sm text-hp-teal flex items-center justify-between gap-4">
            <span>Based on your activities, we suggest: <strong>{suggested.join(" + ")}</strong></span>
            <button
              type="button"
              onClick={() => onChange({ methodologiesApplicable: suggested })}
              className="underline text-xs font-semibold flex-shrink-0"
            >
              Apply
            </button>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { value: "PWRM0001", label: "PWRM0001", sub: "Plastic Waste Collection Methodology v1.1",  emoji: "🌊" },
            { value: "PWRM0002", label: "PWRM0002", sub: "Plastic Waste Recycling Methodology v1.1",   emoji: "♻️" },
          ].map((m) => {
            const active = methodologies.includes(m.value);
            return (
              <button
                key={m.value}
                type="button"
                onClick={() => toggleMethod(m.value)}
                className={`choice-btn ${active ? "active" : ""}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 font-semibold text-hp-body text-sm">
                      <span>{m.emoji}</span><span>{m.label}</span>
                    </div>
                    <div className="text-xs text-hp-muted mt-0.5">{m.sub}</div>
                  </div>
                  {active && <span className="text-hp-teal font-semibold text-sm ml-2">✓</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-hp-border" />

      {/* VVB status */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">
          Validation / Verification Body (VVB) status
          <span className="text-hp-muted text-sm font-normal ml-2">Optional</span>
        </h3>
        <p className="text-hp-muted text-sm mb-4">
          A VVB must be appointed before validation begins. Accredited options include SCS Global Services, Bureau Veritas, and DNV.
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          {VVB_OPTIONS.map((opt) => {
            const active = answers.vvbStatus === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ vvbStatus: opt.value as FormAnswers["vvbStatus"] })}
                className={`choice-btn text-sm ${active ? "active" : ""}`}
              >
                <div className="font-semibold text-hp-body mb-0.5">{opt.label}</div>
                <div className="text-xs text-hp-muted">{opt.desc}</div>
                {active && <div className="text-hp-teal text-xs font-semibold mt-1.5">✓ Selected</div>}
              </button>
            );
          })}
        </div>

        {/* VVB name — shown when appointed or preferred */}
        {(answers.vvbStatus === "appointed" || answers.vvbStatus === "preferred") && (
          <div className="mt-4">
            <label className="block text-hp-muted text-sm mb-1.5">
              {answers.vvbStatus === "appointed" ? "VVB name (contracted)" : "Preferred VVB"}
            </label>
            <input
              type="text"
              placeholder="e.g. SCS Global Services, Bureau Veritas, DNV"
              value={answers.vvbName ?? ""}
              onChange={(e) => onChange({ vvbName: e.target.value })}
              className="max-w-sm"
            />
          </div>
        )}

        {answers.vvbStatus === "not_yet" && (
          <div className="callout-teal mt-4 text-sm text-hp-teal">
            Accredited Verra plastic program VVBs include <strong>SCS Global Services</strong>, <strong>Bureau Veritas</strong>, and <strong>DNV</strong>. Halcyon can advise on VVB selection as part of the engagement.
          </div>
        )}
      </div>

      <div className="border-t border-hp-border" />

      {/* Commercially sensitive */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">
          Commercially sensitive information
          <span className="text-hp-muted text-sm font-normal ml-2">Optional</span>
        </h3>
        <p className="text-hp-muted text-sm mb-4">
          Flag any information that may need protection in Verra&apos;s public project documentation.
        </p>
        <textarea
          rows={3}
          placeholder="e.g. Offtake contract terms and pricing; proprietary sorting technology; specific site locations."
          value={answers.commerciallySensitiveInfo ?? ""}
          onChange={(e) => onChange({ commerciallySensitiveInfo: e.target.value })}
          style={{ resize: "vertical" }}
        />
      </div>

      <div className="callout-teal text-sm text-hp-teal text-center py-3">
        That is everything we need. Click <strong>Get my report</strong> to see your conformance analysis.
      </div>
    </div>
  );
}
