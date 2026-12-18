// Region-keyed content for the /education page. One source of truth so the UK
// (default / international) and US variants cannot drift. See middleware.ts for
// the geo routing and EducationRegionSwitcher for the manual override.
//
// Compliance copy (the "Where does the data go?" / controllership answers) is
// worded verbatim-anchored to Business Documents/Compliance/compliance-RoPA.md.
// Do NOT edit those answers without a matching governance-log review: they are
// public data-residency / processor-model claims.

export type Region = 'uk' | 'us';

export interface EvidenceItem {
  figure: string;
  label: string;
}

export interface Qa {
  q: string;
  a: string;
}

export interface RegionConfig {
  canonicalPath: string;
  evidence: EvidenceItem[];
  evidenceFootnote: string;
  emailPlaceholder: string;
  // Questions a careers service / DPO reliably asks, with answers Careira can stand behind.
  dpiaQa: Qa[];
}

// Shared answers that are identical across regions (human-in-the-loop AI).
const AUTOMATED_DECISION_A =
  'Careira scores and ranks roles, and we say so plainly. Every recommendation is explained, with the reasoning and the gaps shown to advisors and students. A person stays in the decision, never a black box.';

export const REGIONS: Record<Region, RegionConfig> = {
  uk: {
    canonicalPath: '/education',
    evidence: [
      { figure: '60,000+', label: 'live UK roles' },
      { figure: '15,000+', label: 'early-careers roles' },
    ],
    evidenceFootnote:
      'Live UK roles on Careira, December 2026. Matchable means public, currently open and seen within the last 14 days. Early-careers spans graduate, entry and junior roles.',
    emailPlaceholder: 'you@university.ac.uk',
    dpiaQa: [
      {
        q: 'What is the lawful basis for processing our students’ data?',
        a: 'Documented per purpose and reconciled with your DPA. Anything that leaves the university – sharing a profile with employers, contact, outcomes reporting, benchmarking – needs the student’s explicit, granular, revocable consent.',
      },
      {
        q: 'Is this automated decision-making about our students?',
        a: AUTOMATED_DECISION_A,
      },
      {
        q: 'Can cohort outcomes re-identify an individual?',
        a: 'No. Outcomes are aggregate-only and consent-based, and any group under 10 students is withheld entirely – no count, no statistics – enforced in our backend, not just hidden in the interface.',
      },
      {
        q: 'Can a student have their data erased?',
        a: 'Yes, on request. Their consents, profile, matches and documents are removed, and until then the student controls what they share.',
      },
      {
        q: 'Where does the data go?',
        a: 'On US-based infrastructure, under UK GDPR with Careira as your data processor. International transfers are covered by the UK Extension to the EU-US Data Privacy Framework and, where applicable, Standard Contractual Clauses with the UK IDTA. A DPA and current sub-processor list are available on request, with an active EU AI Act governance programme for employment systems, and Cyber Essentials certification.',
      },
    ],
  },
  us: {
    canonicalPath: '/education/us',
    evidence: [{ figure: '80,000+', label: 'live US roles' }],
    evidenceFootnote:
      'Live US roles on Careira, December 2026. Matchable means public, currently open and seen within the last 14 days.',
    emailPlaceholder: 'you@university.edu',
    dpiaQa: [
      {
        q: 'Who controls our students’ data?',
        a: 'For students you enrol, your institution is the controller and Careira acts solely as your processor, under your written instructions. We don’t re-disclose student records or use them for anything beyond providing the service to you.',
      },
      {
        q: 'Is this automated decision-making about our students?',
        a: AUTOMATED_DECISION_A,
      },
      {
        q: 'Can cohort analytics re-identify a student?',
        a: 'No. Outcomes are aggregate-only, and any group under 10 students is withheld entirely – no count, no statistics – enforced in our backend, not just hidden in the interface.',
      },
      {
        q: 'Can a student have their data deleted?',
        a: 'Yes, on request. Their consents, profile, matches and documents are removed, and until then the student controls what they share.',
      },
      {
        q: 'Where does the data go?',
        a: 'US-based infrastructure. Student data is hosted in the United States across our sub-processors (database, file storage, compute). A current sub-processor list and our data-processing terms are available on request, backed by a formal AI governance programme for employment systems.',
      },
    ],
  },
};
