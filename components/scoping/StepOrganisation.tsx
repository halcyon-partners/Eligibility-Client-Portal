"use client";

import type { FormAnswers } from "@/lib/blocker-logic";

interface Props {
  answers: FormAnswers;
  onChange: (updates: Partial<FormAnswers>) => void;
}

export default function StepOrganisation({ answers, onChange }: Props) {
  return (
    <div className="space-y-8">
      {/* Legal entity */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Legal entity details</h3>
        <p className="text-hp-muted text-sm mb-4">
          Full details of the organisation proposing the project.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Full legal entity name *</label>
            <input
              type="text"
              placeholder="e.g. Oceanbound Plastics Ltd."
              value={answers.legalEntityName ?? ""}
              onChange={(e) => onChange({ legalEntityName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Registration / company number *</label>
            <input
              type="text"
              placeholder="e.g. 12345678"
              value={answers.registrationNumber ?? ""}
              onChange={(e) => onChange({ registrationNumber: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-hp-muted text-sm mb-1.5">Country of incorporation *</label>
            <input
              type="text"
              placeholder="e.g. Indonesia"
              value={answers.countryOfIncorporation ?? ""}
              onChange={(e) => onChange({ countryOfIncorporation: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-hp-border" />

      {/* Key contacts */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Key contacts</h3>
        <p className="text-hp-muted text-sm mb-4">
          Primary contact, technical lead, and finance / admin contact for this project.
        </p>

        {/* Primary contact */}
        <p className="text-hp-body text-sm font-semibold mb-3">Primary contact</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Full name *</label>
            <input
              type="text"
              placeholder="Full name"
              value={answers.primaryContactName ?? ""}
              onChange={(e) => onChange({ primaryContactName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Job title</label>
            <input
              type="text"
              placeholder="e.g. CEO, Project Director"
              value={answers.primaryContactTitle ?? ""}
              onChange={(e) => onChange({ primaryContactTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Email *</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={answers.primaryContactEmail ?? ""}
              onChange={(e) => onChange({ primaryContactEmail: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Phone</label>
            <input
              type="tel"
              placeholder="+1 000 000 0000"
              value={answers.primaryContactPhone ?? ""}
              onChange={(e) => onChange({ primaryContactPhone: e.target.value })}
            />
          </div>
        </div>

        {/* Technical lead */}
        <p className="text-hp-body text-sm font-semibold mb-3">Technical lead <span className="text-hp-muted font-normal">(if different)</span></p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Full name</label>
            <input
              type="text"
              placeholder="Full name"
              value={answers.technicalLeadName ?? ""}
              onChange={(e) => onChange({ technicalLeadName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Job title</label>
            <input
              type="text"
              placeholder="e.g. Technical Director, Environmental Manager"
              value={answers.technicalLeadTitle ?? ""}
              onChange={(e) => onChange({ technicalLeadTitle: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-hp-muted text-sm mb-1.5">Email</label>
            <input
              type="email"
              placeholder="technical@example.com"
              value={answers.technicalLeadEmail ?? ""}
              onChange={(e) => onChange({ technicalLeadEmail: e.target.value })}
            />
          </div>
        </div>

        {/* Finance / admin contact */}
        <p className="text-hp-body text-sm font-semibold mb-3">Finance / admin contact <span className="text-hp-muted font-normal">(if different)</span></p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Full name</label>
            <input
              type="text"
              placeholder="Full name"
              value={answers.financeContactName ?? ""}
              onChange={(e) => onChange({ financeContactName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Job title</label>
            <input
              type="text"
              placeholder="e.g. CFO, Finance Manager"
              value={answers.financeContactTitle ?? ""}
              onChange={(e) => onChange({ financeContactTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Email</label>
            <input
              type="email"
              placeholder="finance@example.com"
              value={answers.financeContactEmail ?? ""}
              onChange={(e) => onChange({ financeContactEmail: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-hp-muted text-sm mb-1.5">Phone</label>
            <input
              type="tel"
              placeholder="+1 000 000 0000"
              value={answers.financeContactPhone ?? ""}
              onChange={(e) => onChange({ financeContactPhone: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-hp-border" />

      {/* Other entities */}
      <div>
        <h3 className="text-hp-body font-semibold text-base mb-1">Other organisations involved</h3>
        <p className="text-hp-muted text-sm mb-4">
          Include waste management partners, aggregators, recyclers, NGOs, or technology providers and their roles. Leave blank if you are the sole entity.
        </p>
        <textarea
          rows={4}
          placeholder="e.g. EcoCycle Indonesia — waste aggregation partner responsible for material sorting at the Surabaya facility."
          value={answers.otherEntities ?? ""}
          onChange={(e) => onChange({ otherEntities: e.target.value })}
          style={{ resize: "vertical" }}
        />
      </div>
    </div>
  );
}
