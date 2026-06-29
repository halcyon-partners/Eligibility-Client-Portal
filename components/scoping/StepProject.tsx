"use client";

import type { FormAnswers } from "@/lib/blocker-logic";

interface Props {
  answers: FormAnswers;
  onChange: (updates: Partial<FormAnswers>) => void;
}

const ACTIVITY_OPTIONS = [
  { value: "collection", label: "Plastic waste collection", desc: "Collecting from the environment, waterways, dumpsites, or community sources", emoji: "🌊" },
  { value: "mechanical_recycling", label: "Mechanical recycling", desc: "Shredding, pelletising, or reforming plastic into new material", emoji: "🏭" },
  { value: "chemical_recycling", label: "Chemical recycling", desc: "Pyrolysis, gasification, or depolymerisation", emoji: "⚗️" },
  { value: "capacity_addition", label: "Capacity addition", desc: "Expanding an existing collection or recycling operation", emoji: "📈" },
];

const END_DESTINATION_OPTIONS = [
  { value: "recycler",             label: "Recycler / reprocessor",          ok: true },
  { value: "energy_recovery",      label: "Energy recovery facility",         ok: true },
  { value: "controlled_landfill",  label: "Controlled / sanitary landfill",   ok: true },
  { value: "uncontrolled_landfill",label: "Uncontrolled / open landfill",     ok: false },
  { value: "open_burning",         label: "Open burning",                      ok: false },
  { value: "other",                label: "Other / unknown",                   ok: null },
];

const CONFIG_OPTIONS = [
  { value: "standalone",          label: "Standalone",          desc: "Single site or single activity at one location" },
  { value: "multiple_activities", label: "Multiple activities", desc: "Collection and recycling at linked sites" },
  { value: "grouped",             label: "Grouped project",     desc: "Multiple sites under one project umbrella" },
];

export default function StepProject({ answers, onChange }: Props) {
  const activityTypes   = answers.activityTypes ?? [];
  const endDestinations = answers.endDestinations ?? [];

  const toggleActivity = (val: string) => {
    const next = activityTypes.includes(val)
      ? activityTypes.filter((a) => a !== val)
      : [...activityTypes, val];
    onChange({ activityTypes: next });
  };

  const toggleDest = (val: string) => {
    const next = endDestinations.includes(val)
      ? endDestinations.filter((d) => d !== val)
      : [...endDestinations, val];
    onChange({ endDestinations: next });
  };

  const hasCollection = activityTypes.includes("collection");
  const hasRecycling  = activityTypes.some((a) => ["mechanical_recycling", "chemical_recycling"].includes(a));

  return (
    <div className="space-y-8">

      {/* Activity types */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">
          What does your project do?
        </h3>
        <p className="text-hp-muted text-sm mb-4">Select all that apply.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {ACTIVITY_OPTIONS.map((opt) => {
            const active = activityTypes.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => toggleActivity(opt.value)}
                className={`choice-btn ${active ? "active" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{opt.emoji}</span>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-hp-body text-sm">{opt.label}</div>
                    <div className="text-xs text-hp-muted mt-0.5">{opt.desc}</div>
                  </div>
                  {active && <span className="text-hp-teal font-semibold text-sm ml-auto">✓</span>}
                </div>
              </button>
            );
          })}
        </div>

        {/* Methodology indicator — shown if selection made */}
        {activityTypes.length > 0 && (
          <div className="callout-teal mt-4 text-sm text-hp-teal">
            <span className="font-semibold">Applicable methodology:</span>{" "}
            {hasCollection && hasRecycling
              ? "PWRM0001 (Collection) + PWRM0002 (Recycling)"
              : hasCollection
              ? "PWRM0001 (Collection)"
              : "PWRM0002 (Recycling)"}
          </div>
        )}

        {/* Free-text project description — RFI-004 */}
        {activityTypes.length > 0 && (
          <div className="mt-5">
            <label className="block text-hp-muted text-sm mb-1.5">
              Describe your project in your own words
            </label>
            <p className="text-hp-muted text-xs mb-2">
              Include the source of the plastic, how it is collected or processed, who is involved, and where it ends up. A paragraph is fine.
            </p>
            <textarea
              rows={4}
              placeholder="e.g. We collect ocean-bound plastic from fishing communities and informal collectors across three coastal barangays in Cebu. Material is aggregated at our sorting hub, baled, and sold to a certified PET recycler in Mandaue City. We employ 35 local sorters and pay above minimum wage."
              value={answers.projectDescription ?? ""}
              onChange={(e) => onChange({ projectDescription: e.target.value })}
              style={{ resize: "vertical" }}
            />
          </div>
        )}
      </div>

      <div className="border-t border-hp-border" />

      {/* Location */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Where is the project located?</h3>
        <p className="text-hp-muted text-sm mb-4">Country/countries and region(s) or site address(es).</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Country / countries *</label>
            <input
              type="text"
              placeholder="e.g. Philippines"
              value={answers.projectCountries ?? ""}
              onChange={(e) => onChange({ projectCountries: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Region(s) or site address(es)</label>
            <input
              type="text"
              placeholder="e.g. Cebu, Metro Manila"
              value={answers.projectRegions ?? ""}
              onChange={(e) => onChange({ projectRegions: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-hp-border" />

      {/* Project config */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">How is the project structured?</h3>
        <p className="text-hp-muted text-sm mb-4">Select the closest description.</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {CONFIG_OPTIONS.map((opt) => {
            const active = answers.projectConfig === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ projectConfig: opt.value as FormAnswers["projectConfig"] })}
                className={`choice-btn ${active ? "active" : ""}`}
              >
                <div className="font-semibold text-hp-body text-sm mb-1">{opt.label}</div>
                <div className="text-xs text-hp-muted">{opt.desc}</div>
                {active && <div className="text-hp-teal text-xs font-semibold mt-2">✓ Selected</div>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-hp-border" />

      {/* Start date */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">When did (or will) the project start?</h3>
        <p className="text-hp-muted text-sm mb-4">
          The date plastic waste collection or recycling activity began. Must be on or after <strong>1 January 2016</strong>.
        </p>
        <input
          type="date"
          min="2016-01-01"
          value={answers.projectStartDate ?? ""}
          onChange={(e) => onChange({ projectStartDate: e.target.value })}
          className="max-w-xs"
        />
        {answers.projectStartDate && new Date(answers.projectStartDate) < new Date("2016-01-01") && (
          <div className="mt-2 flex items-center gap-2 text-red-600 text-sm">
            <span>⚠</span>
            <span>This date is before 1 January 2016. Your project may not qualify.</span>
          </div>
        )}
      </div>

      {/* Collection volumes — conditional */}
      {hasCollection && (
        <>
          <div className="border-t border-hp-border" />
          <div>
            <div className="callout-teal mb-4 text-sm text-hp-teal">
              Collection activity selected — please provide indicative volumes.
            </div>
            <h3 className="text-hp-body font-semibold text-base mb-1">Collection volumes</h3>
            <p className="text-hp-muted text-sm mb-4">Estimated tonnes per year. A rough figure is sufficient at this stage.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-hp-muted text-sm mb-1.5">Estimated tonnes / year *</label>
                <input
                  type="number"
                  placeholder="e.g. 500"
                  min="0"
                  value={answers.estimatedCollectionTonnesPerYear ?? ""}
                  onChange={(e) => onChange({ estimatedCollectionTonnesPerYear: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="block text-hp-muted text-sm mb-1.5">Material types</label>
                <input
                  type="text"
                  placeholder="e.g. PET, HDPE, mixed"
                  value={answers.collectionMaterialTypes ?? ""}
                  onChange={(e) => onChange({ collectionMaterialTypes: e.target.value })}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Recycling volumes — conditional */}
      {hasRecycling && (
        <>
          <div className="border-t border-hp-border" />
          <div>
            <div className="callout-teal mb-4 text-sm text-hp-teal">
              Recycling activity selected — please provide indicative volumes.
            </div>
            <h3 className="text-hp-body font-semibold text-base mb-1">Recycling volumes</h3>
            <p className="text-hp-muted text-sm mb-4">Estimated tonnes of plastic input to the recycling process per year.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-hp-muted text-sm mb-1.5">Estimated tonnes / year *</label>
                <input
                  type="number"
                  placeholder="e.g. 2000"
                  min="0"
                  value={answers.estimatedRecyclingTonnesPerYear ?? ""}
                  onChange={(e) => onChange({ estimatedRecyclingTonnesPerYear: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="block text-hp-muted text-sm mb-1.5">Material types</label>
                <input
                  type="text"
                  placeholder="e.g. PET bottles, film"
                  value={answers.recyclingMaterialTypes ?? ""}
                  onChange={(e) => onChange({ recyclingMaterialTypes: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-hp-muted text-sm mb-2">Recycling process</label>
              <div className="flex gap-3">
                {["mechanical", "chemical"].map((proc) => {
                  const procs  = answers.recyclingProcess ?? [];
                  const active = procs.includes(proc);
                  return (
                    <button
                      key={proc}
                      type="button"
                      onClick={() => {
                        const next = active ? procs.filter((p) => p !== proc) : [...procs, proc];
                        onChange({ recyclingProcess: next });
                      }}
                      className={`px-5 py-2 rounded-lg border text-sm font-semibold transition-all ${
                        active
                          ? "border-hp-teal bg-hp-teal-tint text-hp-teal"
                          : "border-hp-border text-hp-muted hover:border-hp-teal bg-white"
                      }`}
                    >
                      {proc.charAt(0).toUpperCase() + proc.slice(1)}{active ? " ✓" : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}

      <div className="border-t border-hp-border" />

      {/* End destinations */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Where does the material end up?</h3>
        <p className="text-hp-muted text-sm mb-4">
          Select all applicable end destinations. Open burning and uncontrolled landfill are <strong className="text-red-600">not permitted</strong> under Verra&apos;s applicability conditions.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {END_DESTINATION_OPTIONS.map((opt) => {
            const active = endDestinations.includes(opt.value);
            const isBad  = opt.ok === false;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => toggleDest(opt.value)}
                className={`choice-btn text-sm ${
                  active
                    ? isBad
                      ? "active-danger"
                      : "active"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-semibold ${isBad && active ? "text-red-700" : "text-hp-body"}`}>
                    {isBad ? "⚠ " : ""}{opt.label}
                  </span>
                  {active && <span className={isBad ? "text-red-600 font-bold" : "text-hp-teal font-semibold"}>
                    {isBad ? "✕" : "✓"}
                  </span>}
                </div>
                {active && isBad && (
                  <p className="text-red-600 text-xs mt-1.5">This will flag as a blocker.</p>
                )}
              </button>
            );
          })}
        </div>

        {/* Description for "other" end destination */}
        {endDestinations.includes("other") && (
          <div className="mt-4">
            <label className="block text-hp-muted text-sm mb-1.5">
              Describe the end destination
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Material is shipped to a cement co-processing facility in Vietnam that substitutes plastic as fuel in the kiln under controlled combustion conditions."
              value={answers.endDestinationDescription ?? ""}
              onChange={(e) => onChange({ endDestinationDescription: e.target.value })}
              style={{ resize: "vertical" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
