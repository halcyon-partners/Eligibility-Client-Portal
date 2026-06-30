import { NextRequest, NextResponse } from "next/server";
import type { FormAnswers, ConformanceResult } from "@/lib/blocker-logic";

interface SubmitPayload {
  answers: FormAnswers;
  conformance: ConformanceResult;
}

export async function POST(request: NextRequest) {
  try {
    const body: SubmitPayload = await request.json();
    const { answers, conformance } = body;

    // Build the structured JSON payload for downstream use
    // (financial model, CRM, email, etc.)
    const totalTonnes =
      (answers.estimatedCollectionTonnesPerYear ?? 0) +
      (answers.estimatedRecyclingTonnesPerYear ?? 0);

    const financialModelPayload = {
      // Project identity
      projectName: answers.legalEntityName ?? "Unnamed Project",
      projectCountry: answers.projectCountries ?? "Unknown",
      projectStartDate: answers.projectStartDate,
      creditType: answers.creditType,

      // Volumes (key inputs for financial model)
      collectionTonnesPerYear: answers.estimatedCollectionTonnesPerYear ?? 0,
      recyclingTonnesPerYear: answers.estimatedRecyclingTonnesPerYear ?? 0,
      totalTonnesPerYear: totalTonnes,
      collectionMaterialTypes: answers.collectionMaterialTypes,
      recyclingMaterialTypes: answers.recyclingMaterialTypes,
      recyclingProcess: answers.recyclingProcess,

      // Programme
      methodologies: answers.methodologiesApplicable ?? [],
      creditingPeriod: answers.creditingPeriodPreference,
      projectConfig: answers.projectConfig,

      // Conformance
      overallConformanceStatus: conformance.overallStatus,
      blockerCount: conformance.blockers.length,
      cautionCount: conformance.cautions.length,
      readyForFinancialModel: conformance.readyForFinancialModel,

      // Full RFI responses (for pre-populating Verra template)
      rfiResponses: {
        "RFI-001": {
          legalEntityName: answers.legalEntityName,
          registrationNumber: answers.registrationNumber,
          countryOfIncorporation: answers.countryOfIncorporation,
        },
        "RFI-002": {
          primaryContactName: answers.primaryContactName,
          primaryContactEmail: answers.primaryContactEmail,
          primaryContactPhone: answers.primaryContactPhone,
          technicalLeadName: answers.technicalLeadName,
          technicalLeadEmail: answers.technicalLeadEmail,
        },
        "RFI-003": {
          otherEntities: answers.otherEntities,
        },
        "RFI-004": {
          activityTypes: answers.activityTypes,
        },
        "RFI-005": {
          countries: answers.projectCountries,
          regions: answers.projectRegions,
        },
        "RFI-006": {
          configuration: answers.projectConfig,
        },
        "RFI-007": {
          startDate: answers.projectStartDate,
        },
        "RFI-008": {
          estimatedTonnesPerYear: answers.estimatedCollectionTonnesPerYear,
          materialTypes: answers.collectionMaterialTypes,
        },
        "RFI-009": {
          estimatedTonnesPerYear: answers.estimatedRecyclingTonnesPerYear,
          materialTypes: answers.recyclingMaterialTypes,
          process: answers.recyclingProcess,
        },
        "RFI-010": {
          endDestinations: answers.endDestinations,
        },
        "RFI-011": {
          ownershipBasis: answers.ownershipBasis,
          description: answers.ownershipDescription,
        },
        "RFI-012": {
          mandatoryLaw: answers.mandatoryRecyclingLaw,
          regulatoryStatus: answers.regulatoryStatus,
        },
        "RFI-013": {
          baselinePractices: answers.currentBaselinePractice,
          description: answers.baselineDescription,
        },
        "RFI-014": {
          facilityPreDatesProject: answers.facilityPreDatesProject,
          historicalData: answers.historicalTonnageData,
        },
        "RFI-015": {
          additionalityBarriers: answers.additionalityBarriers,
          narrative: answers.additionalityNarrative,
        },
        "RFI-016": {
          stakeholders: answers.stakeholdersIdentified,
          informalWasteWorkers: answers.informalWasteWorkers,
        },
        "RFI-017": {
          environmentalRisks: answers.environmentalRisks,
          socialRisks: answers.socialRisks,
          mitigationApproach: answers.mitigationApproach,
        },
        "RFI-018": {
          creditingPeriod: answers.creditingPeriodPreference,
        },
        "RFI-019": {
          methodologies: answers.methodologiesApplicable,
        },
        "RFI-020": {
          vvbStatus: answers.vvbStatus,
        },
        "RFI-021": {
          commerciallySensitiveInfo: answers.commerciallySensitiveInfo,
        },
      },

      // Conformance detail
      conformanceFlags: {
        blockers: conformance.blockers,
        cautions: conformance.cautions,
        greenLights: conformance.greenLights,
      },

      // Metadata
      submittedAt: new Date().toISOString(),
      schemaVersion: "1.0",
      source: "halcyon-scoping-form",
    };

    // ── Extend here to: ──────────────────────────────────────────────────────
    // 1. Save to a database (e.g. await db.submissions.create({ data: financialModelPayload }))
    // 2. Send an email notification (e.g. via Resend, SendGrid, or AWS SES)
    // 3. Push to CRM (e.g. HubSpot, Salesforce)
    // 4. Trigger the financial model build workflow
    // ─────────────────────────────────────────────────────────────────────────

    console.log(
      "[halcyon-scoping] New submission:",
      JSON.stringify(financialModelPayload, null, 2)
    );

    return NextResponse.json({
      success: true,
      message: "Submission received",
      payload: financialModelPayload,
    });
  } catch (error) {
    console.error("[halcyon-scoping] Submit error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process submission" },
      { status: 500 }
    );
  }
}
