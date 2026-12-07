import Head from 'next/head';
import PublicNav from '../components/PublicNav';
import Footer from '../components/Footer';
import { useScrollReveal } from '../lib/useScrollReveal';

type QA = { q: string; a: string };
type Section = { title: string; items: QA[] };

const SECTIONS: Section[] = [
  {
    title: 'How Careira works',
    items: [
      {
        q: 'What is Careira?',
        a: 'Careira is a career intelligence platform that matches people to roles based on their whole background, not keywords. It builds a structured career profile from each person’s experience, skills, education and preferences, evaluates fit against live roles across multiple dimensions, and explains the reasoning behind every match.',
      },
      {
        q: 'How is Careira different from a job board?',
        a: 'Job boards optimise for volume: more listings, more applications, more activity. Careira is built to reduce wasted effort – it evaluates whether a role is genuinely worth pursuing before anyone spends time on it, and shows the reasoning either way.',
      },
      {
        q: 'How does Careira’s matching work?',
        a: 'Each candidate’s background is parsed into a structured profile covering experience, skills, education, trajectory and preferences. Roles are structured the same way. Matching then evaluates fit across multiple dimensions – capability, domain, location, seniority, preferences – and produces a scored result with written reasoning for every match.',
      },
      {
        q: 'Is Careira an AI matching platform?',
        a: 'Careira uses AI as one component inside a governed, structured matching system. Scores are built from explicit, auditable dimensions rather than a black-box prediction, and every recommendation comes with reasoning a person can read and challenge. People make the decisions; Careira supplies the evidence.',
      },
      {
        q: 'What does “explained matching” actually mean?',
        a: 'Every match shows why it was made: which strengths drove the score, where the gaps are, and any conflicts with the person’s stated preferences. There is no unexplained ranking anywhere in the product.',
      },
      {
        q: 'What data does Careira use to build a profile?',
        a: 'The candidate’s CV and the information they choose to add: skills, placements, projects, education, preferences and constraints. Profiles belong to the candidate and are only shared when they choose to share them.',
      },
      {
        q: 'Does Careira understand transferable skills?',
        a: 'Yes – this is one of the core reasons it exists. Keyword systems miss people whose experience is described in different words; Careira evaluates what experience actually demonstrates, so adjacent strengths and credible career changes surface instead of being filtered out.',
      },
    ],
  },
  {
    title: 'For universities and careers services',
    items: [
      {
        q: 'How do university careers services use Careira?',
        a: 'Careers teams give each student a structured career profile and ranked, explained matches against live roles and the university’s own opportunities. Advisors start every conversation from evidence rather than a blank page, and can guide students who never walk through the door.',
      },
      {
        q: 'Can Careira help improve graduate outcomes?',
        a: 'Careira is built to move the two levers careers services control: the quality of guidance each student receives and the relevance of the roles they pursue. Students apply where they have a realistic chance, advisors reach more of the cohort, and the service can track engagement and outcomes across every student rather than only the ones who ask for help.',
      },
      {
        q: 'Do students need to be actively job-hunting to benefit?',
        a: 'No. A student’s profile and matches are useful for direction-finding well before they apply for anything – they show which paths their background already supports and what would strengthen a path they want.',
      },
      {
        q: 'How does Careira handle student data and privacy?',
        a: 'Student profiles and matches stay private until the student chooses to share them. Careira is built for GDPR, with full data erasure on request, and universities onboard students on a consent-led basis.',
      },
      {
        q: 'Can universities post their own opportunities?',
        a: 'Yes. Careers teams can post internships, placements and graduate roles privately, target them at a cohort, and see who engages and applies.',
      },
      {
        q: 'Does Careira replace careers advisors?',
        a: 'No. Careira does the searching, sorting and first-pass evaluation so advisors spend their time on judgement and guidance – the work that actually needs a person.',
      },
      {
        q: 'What does a university rollout look like?',
        a: 'The careers team sets up a workspace, imports student records or invites students by cohort, and students build profiles from their CVs and achievements. Rollouts run with consent-led onboarding, regular joint reviews, and outcome tracking and reports.',
      },
    ],
  },
  {
    title: 'Fairness, governance and compliance',
    items: [
      {
        q: 'How does Careira prevent bias in matching?',
        a: 'Matching is scored against explicit, role-relevant dimensions – capability, experience, domain, location, preferences – rather than proxies, and every score carries written reasoning that can be reviewed and challenged. The same criteria are applied to every candidate for a role, which is a standard manual screening cannot guarantee.',
      },
      {
        q: 'Is Careira compliant with GDPR?',
        a: 'Yes. Careira is built for GDPR: profiles are private by default, sharing is candidate-controlled, data erasure is available on request, and a Data Processing Addendum is available for organisations.',
      },
      {
        q: 'How does Careira align with the EU AI Act?',
        a: 'Careira runs an active AI governance programme designed around the EU AI Act’s requirements for employment-related systems: transparency of reasoning, human decision-making, documented risk assessment and auditable decisions. Every recommendation is explainable by design, not as an afterthought.',
      },
      {
        q: 'Can we audit why Careira recommended someone?',
        a: 'Yes. Every match records the reasoning behind it – the dimensions scored, the strengths and gaps identified, and any preference conflicts – so any individual recommendation can be reviewed after the fact.',
      },
      {
        q: 'Does Careira make hiring decisions?',
        a: 'No. Careira ranks and explains; people decide. It is built as decision support for advisors, recruiters and hiring teams, not as automated decision-making.',
      },
      {
        q: 'What security certifications does Careira hold?',
        a: 'Careira is Cyber Essentials certified, the UK government-backed standard for protecting against common cyber threats. Security practices and data handling are documented in our Data Processing Addendum.',
      },
      {
        q: 'Where is Careira’s data hosted?',
        a: 'Careira’s infrastructure and data are hosted with established cloud providers, with details documented in the Data Processing Addendum.',
      },
      {
        q: 'What happens to our data if we stop using Careira?',
        a: 'Data is deleted in line with the retention terms in the Data Processing Addendum, and individuals can request erasure directly at any time.',
      },
    ],
  },
  {
    title: 'For recruiters and employers',
    items: [
      {
        q: 'How does Careira help recruiters build shortlists?',
        a: 'Careira reads candidates and roles the way an experienced recruiter does – whole background, not keywords – then produces a ranked, explained longlist and shortlist. Each candidate comes with reasons tied to the role, so shortlists are faster to build and easier to defend to clients and hiring managers.',
      },
      {
        q: 'Can Careira re-match candidates we already know?',
        a: 'Yes. Past applicants, silver medallists and known candidates can be rematched against every new role, so the work behind previous searches keeps producing value instead of sitting in an ATS.',
      },
      {
        q: 'Does Careira work alongside an existing ATS?',
        a: 'Yes. Candidates can be uploaded in bulk or brought in from your existing systems, and Careira’s output – ranked, explained matches – feeds your existing process rather than replacing it.',
      },
      {
        q: 'How does Careira handle high-volume roles?',
        a: 'When a role draws hundreds of applications, every applicant is assessed against the same criteria and returned as a ranked, explained list. Nobody is filtered out for using the wrong words, and the reasoning behind every decision is recorded.',
      },
    ],
  },
  {
    title: 'Jobseekers',
    items: [
      {
        q: 'Is Careira free for jobseekers?',
        a: 'Careira has a free tier for jobseekers, with a Pro tier for those who want more. Anyone can build a profile and see explained matches.',
      },
      {
        q: 'What makes a Careira profile different from a CV?',
        a: 'A CV is two pages shaped for a specific application. A Careira career profile captures the whole background – experience, skills, projects, education, preferences and constraints – in a structured form that matching can actually use, including the strengths a CV format tends to bury.',
      },
      {
        q: 'Will Careira write my applications for me?',
        a: 'Careira focuses effort before the application: finding the roles genuinely worth pursuing and showing why. It also helps tailor your CV to a specific role, grounded in your real experience rather than invented claims.',
      },
    ],
  },
  {
    title: 'Integrations',
    items: [
      {
        q: 'Does Careira integrate with the systems we already use?',
        a: 'Yes – Careira is designed to slot into an existing workflow, not replace it. Recruiters and employers can bring candidates in from their current systems or in bulk, universities can import student records by cohort, and Careira’s output feeds your existing process. Integration is scoped with each organisation during onboarding.',
      },
      {
        q: 'Does Careira have an API?',
        a: 'Yes. Careira offers API integration for organisations that want matching and explained results inside their own systems, and works with integration partners hands-on. If you have a specific system in mind, get in touch and we’ll walk through the integration path.',
      },
      {
        q: 'How does Careira connect to university systems?',
        a: 'Careers teams can import student records and invite students by cohort, or let students join directly with their university email – no deep systems integration is required to start. Where a university wants Careira connected to existing careers or student platforms, integration is scoped as part of the rollout.',
      },
      {
        q: 'Can we export our data out of Careira?',
        a: 'Yes. Your data remains yours – organisations can take their data with them, and individuals can exercise their data rights, including access and erasure, at any time.',
      },
    ],
  },
  {
    title: 'Commercial and practical',
    items: [
      {
        q: 'How does Careira’s pricing work?',
        a: 'Pricing depends on the organisation: universities license Careira for their careers service and student cohorts, while recruiter and employer plans are seat-based. Get in touch at info@careira.com and we’ll walk you through what fits.',
      },
      {
        q: 'How do I get started?',
        a: 'Jobseekers can sign up directly. Universities, recruiters and employers can request access or book a call from the relevant page – we onboard organisations hands-on rather than self-serve.',
      },
      {
        q: 'Who is behind Careira?',
        a: 'Careira is a UK-based, founder-led company built by a senior team with deep experience in software engineering, data systems and hiring. The founder personally leads the AI governance programme – fairness, transparency and accountability decisions are made at the top of the company, documented, and carried through into the product. Careira is built deliberately: governed matching designed in from the start, not retrofitted.',
      },
    ],
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: SECTIONS.flatMap((s) =>
    s.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    }))
  ),
};

export default function FaqPage() {
  useScrollReveal();

  return (
    <>
      <Head>
        <title>FAQ – Careira</title>
        <meta
          name="description"
          content="Answers to common questions about Careira: how explained, evidence-based job matching works, how universities and careers services use it, fairness and governance, GDPR, integrations and pricing."
        />
        <meta property="og:title" content="FAQ – Careira" />
        <meta property="og:description" content="How Careira's explained, evidence-based matching works – for universities, recruiters, employers and jobseekers." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.careira.com/faq" />
        <link rel="canonical" href="https://www.careira.com/faq" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>

      <PublicNav theme="dark" />

      <main>
        <section className="hero">
          <div className="wrap">
            <h1>Frequently asked questions</h1>
            <p className="lead">
              Careira is a career intelligence platform: structured, explained job matching for
              universities, careers services, recruiters, employers and jobseekers. These are the
              questions we&apos;re asked most &ndash; about how matching works, how it&apos;s governed,
              and what it looks like in practice.
            </p>
          </div>
        </section>

        <section className="faq-body">
          <div className="wrap">
            {SECTIONS.map((section) => (
              <div className="faq-section reveal" key={section.title}>
                <h2>{section.title}</h2>
                {section.items.map((item) => (
                  <details className="qa" key={item.q}>
                    <summary>
                      <h3>{item.q}</h3>
                      <span className="chevron" aria-hidden="true" />
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            ))}

            <div className="faq-footer reveal">
              <p>
                Something we haven&apos;t covered?{' '}
                <a href="mailto:info@careira.com">info@careira.com</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx>{`
        .wrap {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* Hero (dark) */
        .hero {
          background: #33374A;
          background-image: radial-gradient(ellipse at 25% 40%, rgba(255, 122, 111, 0.06) 0%, transparent 55%);
          padding: 4.5rem 0 3.5rem;
        }

        .hero h1 {
          font-size: 3rem;
          font-weight: 800;
          color: #fff;
          margin: 0;
          line-height: 1.1;
        }

        .lead {
          font-size: 1.1875rem;
          color: rgba(255, 255, 255, 0.72);
          margin: 1rem 0 0;
          line-height: 1.6;
        }

        /* Body */
        .faq-body {
          background: #FFFFFF;
          padding: 4rem 0 5rem;
        }

        .faq-section + .faq-section {
          margin-top: 3rem;
        }

        h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #33374A;
          margin: 0 0 1.25rem;
          padding-bottom: 0.625rem;
          border-bottom: 2px solid #FF7A6F;
        }

        .qa {
          border: 1px solid #EAECEF;
          border-radius: 10px;
          background: #FFFFFF;
          margin-bottom: 0.75rem;
          overflow: hidden;
          transition: box-shadow 0.15s ease;
        }

        .qa[open] {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .qa summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 1.25rem;
          cursor: pointer;
          list-style: none;
        }

        .qa summary::-webkit-details-marker {
          display: none;
        }

        .qa summary:hover {
          background: #F8F9FA;
        }

        .qa h3 {
          font-size: 1.0625rem;
          font-weight: 600;
          color: #33374A;
          margin: 0;
          line-height: 1.45;
        }

        .chevron {
          flex-shrink: 0;
          width: 10px;
          height: 10px;
          border-right: 2px solid #FF7A6F;
          border-bottom: 2px solid #FF7A6F;
          transform: rotate(45deg);
          transition: transform 0.2s ease;
          margin-right: 2px;
        }

        .qa[open] .chevron {
          transform: rotate(225deg);
        }

        .qa p {
          font-size: 0.9875rem;
          line-height: 1.65;
          color: #4C526A;
          margin: 0;
          padding: 0 1.25rem 1.125rem;
        }

        .faq-footer {
          margin-top: 3rem;
          padding-top: 1.75rem;
          border-top: 1px solid #EAECEF;
        }

        .faq-footer p {
          font-size: 1rem;
          color: #4C526A;
          margin: 0;
        }

        .faq-footer a {
          color: #FF7A6F;
          font-weight: 600;
          text-decoration: none;
        }

        .faq-footer a:hover {
          text-decoration: underline;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .wrap {
            padding: 0 1.25rem;
          }

          .hero {
            padding: 3rem 0 2.5rem;
          }

          .hero h1 {
            font-size: 2.125rem;
          }

          .lead {
            font-size: 1.0625rem;
          }

          .faq-body {
            padding: 2.5rem 0 3.5rem;
          }

          h2 {
            font-size: 1.3125rem;
          }

          .qa h3 {
            font-size: 1rem;
          }
        }
      `}</style>
    </>
  );
}
