"use client";

import { useState, useCallback } from "react";
import { STEPS } from "@/lib/rfi-config";
import type { FormAnswers } from "@/lib/blocker-logic";
import { checkConformance, deriveCreditType } from "@/lib/blocker-logic";
import StepOrganisation from "@/components/scoping/StepOrganisation";
import StepProject from "@/components/scoping/StepProject";
import StepRights from "@/components/scoping/StepRights";
import StepBaseline from "@/components/scoping/StepBaseline";
import StepStakeholders from "@/components/scoping/StepStakeholders";
import StepCommercial from "@/components/scoping/StepCommercial";
import ResultsScreen from "@/components/scoping/ResultsScreen";

const TOTAL_STEPS = STEPS.length;

export default function ScopingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<FormAnswers>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [conformanceResult, setConformanceResult] = useState<ReturnType<typeof checkConformance> | null>(null);
  const [animating, setAnimating] = useState(false);

  const updateAnswers = useCallback((updates: Partial<FormAnswers>) => {
    setAnswers((prev) => {
      const next = { ...prev, ...updates };
      if (updates.activityTypes) {
        next.creditType = deriveCreditType(updates.activityTypes);
      }
      return next;
    });
  }, []);

  const goNext = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
      setAnimating(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 180);
  };

  const goBack = () => {
    if (animating || currentStep === 0) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrentStep((s) => Math.max(s - 1, 0));
      setAnimating(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 180);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const result = checkConformance(answers);
      setConformanceResult(result);
      await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, conformance: result }),
      }).catch(() => {});
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted && conformanceResult) {
    return <ResultsScreen answers={answers} result={conformanceResult} />;
  }

  const progressPercent = ((currentStep + 1) / TOTAL_STEPS) * 100;
  const step = STEPS[currentStep];
  const isLastStep = currentStep === TOTAL_STEPS - 1;

  const stepComponents = [
    <StepOrganisation key="org" answers={answers} onChange={updateAnswers} />,
    <StepProject key="proj" answers={answers} onChange={updateAnswers} />,
    <StepRights key="rights" answers={answers} onChange={updateAnswers} />,
    <StepBaseline key="baseline" answers={answers} onChange={updateAnswers} />,
    <StepStakeholders key="stakeholders" answers={answers} onChange={updateAnswers} />,
    <StepCommercial key="commercial" answers={answers} onChange={updateAnswers} />,
  ];

  return (
    <div className="min-h-screen bg-hp-parchment font-sans">

      {/* Top nav */}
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
          <div className="flex items-center gap-4">
            <span className="text-hp-muted text-xs hidden sm:block">
              Step {currentStep + 1} of {TOTAL_STEPS}
            </span>
            <span className="text-hp-teal font-semibold text-sm">
              {Math.round(progressPercent)}%
            </span>
          </div>
        </div>
        {/* Teal progress bar */}
        <div className="h-1 bg-hp-parchment-dark">
          <div
            className="h-full bg-hp-teal progress-bar"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Step pills */}
      <div className="pt-20 pb-2 px-6 bg-white border-b border-hp-border">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {STEPS.map((s, i) => (
              <div
                key={s.id}
                className={`flex items-center gap-1.5 flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  i < currentStep
                    ? "bg-hp-teal-tint text-hp-teal border border-hp-teal/30"
                    : i === currentStep
                    ? "bg-hp-teal text-white"
                    : "bg-hp-parchment text-hp-muted border border-hp-border"
                }`}
              >
                {i < currentStep ? "✓" : <span className="hidden sm:inline">{s.emoji}</span>}
                <span className="hidden sm:block">{s.title}</span>
                <span className="sm:hidden">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step header */}
      <div className="px-6 py-8">
        <div className="max-w-3xl mx-auto">
          <div className={`transition-all duration-180 ${animating ? "opacity-0 translate-x-3" : "opacity-100 translate-x-0"}`}>
            <div className="flex items-center gap-4">
              <span className="text-4xl">{step.emoji}</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-hp-teal mb-0.5">
                  Step {currentStep + 1} of {TOTAL_STEPS}
                </p>
                <h1 className="text-2xl font-semibold text-hp-body">{step.title}</h1>
                <p className="text-hp-muted text-sm mt-0.5">{step.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form content */}
      <div className="px-6 pb-16">
        <div className="max-w-3xl mx-auto">
          <div className={`transition-all duration-180 ${animating ? "opacity-0 translate-x-3" : "opacity-100 translate-x-0"}`}>
            <div className="hp-card">
              {stepComponents[currentStep]}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={goBack}
              disabled={currentStep === 0 || animating}
              className="flex items-center gap-2 text-hp-muted hover:text-hp-body font-semibold px-5 py-2.5 rounded-lg border border-hp-border hover:border-gray-400 bg-white transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm"
            >
              ← Back
            </button>

            {isLastStep ? (
              <button
                onClick={handleSubmit}
                disabled={submitting || animating}
                className="flex items-center gap-2 bg-hp-gold hover:bg-amber-500 text-white font-semibold px-8 py-2.5 rounded-lg text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Analysing…" : "Get my report →"}
              </button>
            ) : (
              <button
                onClick={goNext}
                disabled={animating}
                className="flex items-center gap-2 bg-hp-teal hover:bg-hp-teal-dark text-white font-semibold px-8 py-2.5 rounded-lg text-sm transition-all disabled:opacity-50"
              >
                Continue →
              </button>
            )}
          </div>

          <p className="text-center text-hp-border text-xs mt-6">
            Confidential · Halcyon Partners · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
