"use client";

import type { FormAnswers, ConformanceResult, ConformanceFlag } from "@/lib/blocker-logic";

interface Props {
  answers: FormAnswers;
  result: ConformanceResult;
}

function FlagCard({ flag }: { flag: ConformanceFlag }) {
  const isBlocker = flag.severity === "blocker";
  const isCaution = flag.severity === "caution";

  return (
    <div className={`rounded-xl border p-5 ${
      isBlocker
        ? "border-red-200 bg-red-50"
        : isCaution
        ? "border-amber-200 bg-amber-50"
        : "border-green-200 bg-green-50"
    }`}>
      <div className="flex items-start gap-3">
        <span className="text-lg mt-0.5">{isBlocker ? "🚫" : isCaution ? "⚠" : "✓"}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              isBlocker ? "bg-red-100 text-red-700"
              : isCaution ? "bg-amber-100 text-amber-700"
              : "bg-green-100 text-green-700"
            }`}>
              {isBlocker ? "BLOCKER" : isCaution ? "CAUTION" : "CLEAR"}
            </span>
            {/* RFI ref hidden from client — stored in title for internal reference */}
            <span title={`${flag.rfiRef}${flag.verraRef ? " · " + flag.verraRef : ""}`} className="sr-only">
              {flag.rfiRef}
            </span>
          </div>
          <h4 className={`font-semibold text-sm mb-1.5 ${
            isBlocker ? "text-red-800" : isCaution ? "text-amber-800" : "text-green-800"
          }`}>
            {flag.title}
          </h4>
          <p className="text-hp-muted text-sm leading-relaxed">{flag.detail}</p>
          {flag.recommendation && (
            <div className="mt-3 pt-3 border-t border-black/5">
              <p className="text-xs text-hp-muted">
                <strong className="text-hp-body">Recommended action: </strong>
                {flag.recommendation}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ResultsScreen({ answers, result }: Props) {
  const totalTonnes =
    (answers.estimatedCollectionTonnesPerYear ?? 0) +
    (answers.estimatedRecyclingTonnesPerYear  ?? 0);

  const statusConfig = {
    blocked: {
      badge:   "Blockers found",
      color:   "text-red-700",
      bg:      "bg-red-50 border-red-200",
      summary: "One or more critical issues need to be resolved before this project can proceed to Verra registration. Review the blockers below and contact Halcyon to discuss your path forward.",
    },
    caution: {
      badge:   "Proceed with care",
      color:   "text-amber-700",
      bg:      "bg-amber-50 border-amber-200",
      summary: "No hard blockers — but there are risks that need attention before or during validation. Review the cautions below.",
    },
    clear: {
      badge:   "Looking strong",
      color:   "text-green-700",
      bg:      "bg-green-50 border-green-200",
      summary: "No blockers or cautions detected. Your project is well-positioned for Verra Pre-Engagement. The next step is a formal engagement with Halcyon Partners.",
    },
  };

  const status = statusConfig[result.overallStatus];

  const handleDownload = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      projectProponent: answers.legalEntityName ?? "Unknown",
      projectCountry: answers.projectCountries ?? "Unknown",
      creditType: answers.creditType,
      estimatedTonnesPerYear: totalTonnes,
      overallStatus: result.overallStatus,
      readyForFinancialModel: result.readyForFinancialModel,
      blockers: result.blockers,
      cautions: result.cautions,
      greenLights: result.greenLights,
      rawAnswers: answers,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `halcyon-scoping-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-hp-parchment font-sans">

      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-hp-border">
        <div className="max-w-3xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-label="Halcyon Partners">
              <rect width="32" height="32" rx="8" fill="#0D3D3D"/>
              <path d="M8 22 Q16 8 24 22" stroke="#2A7F7F" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <circle cx="24" cy="22" r="3" fill="#E8A020"/>
            </svg>
            <span className="font-semibold text-hp-body text-sm hidden sm:block">Halcyon Partners</span>
          </a>
          <button
            onClick={handleDownload}
            className="text-hp-muted hover:text-hp-body text-xs border border-hp-border hover:border-gray-400 px-3 py-1.5 rounded-lg transition-all bg-white"
          >
            ↓ Export JSON
          </button>
        </div>
        <div className="h-1 bg-hp-teal" />
      </div>

      <div className="pt-20 pb-20 px-6">
        <div className="max-w-3xl mx-auto space-y-8">

          {/* Status card */}
          <div className={`rounded-2xl border p-8 ${status.bg}`}>
            <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${status.color}`}>
              Conformance report
            </p>
            <h1 className={`text-2xl font-semibold mb-3 ${status.color}`}>{status.badge}</h1>
            <p className="text-hp-muted text-sm leading-relaxed max-w-xl">{status.summary}</p>
          </div>

          {/* Score summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center">
              <div className="text-4xl font-semibold text-red-700 mb-1">{result.blockers.length}</div>
              <div className="text-red-600 text-xs font-semibold">Blocker{result.blockers.length !== 1 ? "s" : ""}</div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-center">
              <div className="text-4xl font-semibold text-amber-700 mb-1">{result.cautions.length}</div>
              <div className="text-amber-600 text-xs font-semibold">Caution{result.cautions.length !== 1 ? "s" : ""}</div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
              <div className="text-4xl font-semibold text-green-700 mb-1">{result.greenLights.length}</div>
              <div className="text-green-600 text-xs font-semibold">Green light{result.greenLights.length !== 1 ? "s" : ""}</div>
            </div>
          </div>

          {/* Project potential — general figures only */}
          {totalTonnes > 0 && (
            <div className="bg-white border border-hp-border rounded-2xl p-7">
              <h3 className="font-semibold text-hp-body text-base mb-4">Project at a glance</h3>

              <div className="grid sm:grid-cols-2 gap-6 mb-5">
                <div>
                  <p className="text-hp-muted text-xs mb-1">Estimated annual recoverable plastic</p>
                  <p className="text-hp-teal font-semibold text-3xl">
                    ~{totalTonnes.toLocaleString()} t/yr
                  </p>
                  <p className="text-hp-muted text-xs mt-1">
                    {answers.creditType
                      ? `${answers.creditType} credits — ${
                          answers.creditType === "Collection"
                            ? "PWRM0001"
                            : answers.creditType === "Recycling"
                            ? "PWRM0002"
                            : "PWRM0001 + PWRM0002"
                        }`
                      : "Credit type to be confirmed"}
                  </p>
                </div>
                <div>
                  <p className="text-hp-muted text-xs mb-1">Verra plastic credit price range</p>
                  <p className="text-hp-body font-semibold text-3xl">$200 – $800 <span className="text-hp-muted text-base font-normal">/ credit</span></p>
                  <p className="text-hp-muted text-xs mt-1">1 credit = 1 tonne · price varies by type, geography &amp; co-benefits</p>
                </div>
              </div>

              {/* Financial model note */}
              <div className="callout-gold text-sm text-amber-800">
                <strong>Next step:</strong> If your project meets the basic conformance requirements, Halcyon Partners will prepare a detailed financial model and business case — at no cost to you at this stage. This will include project economics, credit revenue projections, and a pathway to validation.
              </div>
            </div>
          )}

          {/* Blockers */}
          {result.blockers.length > 0 && (
            <div>
              <h2 className="text-base font-semibold text-red-700 mb-4">Blockers — must resolve</h2>
              <div className="space-y-4">
                {result.blockers.map((flag) => <FlagCard key={flag.id} flag={flag} />)}
              </div>
            </div>
          )}

          {/* Cautions */}
          {result.cautions.length > 0 && (
            <div>
              <h2 className="text-base font-semibold text-amber-700 mb-4">Cautions — address before validation</h2>
              <div className="space-y-4">
                {result.cautions.map((flag) => <FlagCard key={flag.id} flag={flag} />)}
              </div>
            </div>
          )}

          {/* Green lights */}
          {result.greenLights.length > 0 && (
            <div>
              <h2 className="text-base font-semibold text-green-700 mb-4">Green lights</h2>
              <div className="space-y-3">
                {result.greenLights.map((flag) => <FlagCard key={flag.id} flag={flag} />)}
              </div>
            </div>
          )}

          {/* Summary table */}
          <div className="bg-white border border-hp-border rounded-2xl p-7">
            <h3 className="font-semibold text-hp-body text-base mb-5">Your scoping summary</h3>
            <dl className="space-y-2.5">
              {[
                { label: "Organisation",         value: answers.legalEntityName },
                { label: "Country",              value: answers.projectCountries },
                { label: "Activity type",        value: answers.activityTypes?.join(", ").replace(/_/g, " ") },
                { label: "Credit type",          value: answers.creditType },
                { label: "Project config",       value: answers.projectConfig?.replace(/_/g, " ") },
                { label: "Start date",           value: answers.projectStartDate
                    ? new Date(answers.projectStartDate).toLocaleDateString("en-GB", { year: "numeric", month: "long" })
                    : undefined },
                { label: "Annual throughput",    value: totalTonnes > 0 ? `~${totalTonnes.toLocaleString()} t/yr` : undefined },
                { label: "Crediting period",     value: answers.creditingPeriodPreference?.replace("_", "-") },
                { label: "Methodology",          value: answers.methodologiesApplicable?.join(" + ") },
              ].map(({ label, value }) =>
                value ? (
                  <div key={label} className="flex gap-4">
                    <dt className="text-hp-muted text-sm w-40 flex-shrink-0">{label}</dt>
                    <dd className="text-hp-body text-sm capitalize">{value}</dd>
                  </div>
                ) : null
              )}
            </dl>
          </div>

          {/* CTA */}
          <div className="bg-hp-ocean rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-hp-gold" />
            <div className="pl-4">
              <h3 className="text-white font-semibold text-xl mb-2">Ready to take the next step?</h3>
              <p className="text-white/70 text-sm mb-6 max-w-md">
                Share this report with Halcyon and we will prepare your financial model, design the validation pathway, and take you to first credit issuance.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:info@halcyon-partners.net?subject=Plastic Credit Scoping — ${answers.legalEntityName ?? "New Project"}&body=Hi Halcyon team,%0A%0AI have completed the scoping questionnaire for ${answers.legalEntityName ?? "my project"} in ${answers.projectCountries ?? "TBC"}.%0A%0AConformance status: ${result.overallStatus.toUpperCase()}%0ABlockers: ${result.blockers.length}%0ACautions: ${result.cautions.length}%0A%0APlease get in touch to discuss next steps.`}
                  className="inline-flex items-center justify-center bg-hp-gold hover:bg-amber-500 text-white font-semibold px-8 py-3 rounded-lg text-sm transition-colors"
                >
                  Contact Halcyon →
                </a>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center text-white/70 hover:text-white font-semibold px-8 py-3 rounded-lg text-sm border border-white/20 hover:border-white/40 transition-colors"
                >
                  ↓ Export report (JSON)
                </button>
                <a
                  href="/scoping"
                  className="inline-flex items-center justify-center text-white/50 hover:text-white/70 font-semibold px-6 py-3 rounded-lg text-sm transition-colors"
                >
                  Start over
                </a>
              </div>
            </div>
          </div>

          <p className="text-center text-hp-border text-xs">
            Halcyon Partners · Confidential · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
