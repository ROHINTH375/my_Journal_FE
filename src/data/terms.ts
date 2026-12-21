export interface TermsSection {
  number: string;
  slug: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export const TERMS_SECTIONS: TermsSection[] = [
  {
    number: "1",
    slug: "acceptance-of-terms",
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing the Crossfield Journal website, registering an account or submitting a manuscript, users agree to comply with the applicable journal policies and these terms and conditions.",
    ],
  },
  {
    number: "2",
    slug: "manuscript-submission",
    title: "Manuscript Submission",
    paragraphs: [
      "Authors confirm that submitted manuscripts are original, have received approval from all listed authors and are not simultaneously under consideration by another journal.",
    ],
  },
  {
    number: "3",
    slug: "article-categories",
    title: "Article Categories",
    paragraphs: ["Crossfield Journal accepts the following article types:"],
    bullets: [
      "Original Research Articles",
      "Review Articles",
      "Perspective Articles",
    ],
  },
  {
    number: "4",
    slug: "editorial-authority",
    title: "Editorial Authority",
    paragraphs: [
      "The journal reserves the right to screen, review, request revisions or reject manuscripts based on academic merit, scope, ethical compliance and editorial standards.",
      "Manuscript submission does not guarantee publication.",
    ],
  },
  {
    number: "5",
    slug: "author-responsibilities",
    title: "Author Responsibilities",
    paragraphs: [
      "Authors are responsible for the accuracy of submitted information, research findings, citations, permissions, ethical approvals and declarations.",
    ],
  },
  {
    number: "6",
    slug: "publication-charges",
    title: "Publication Charges",
    paragraphs: [
      "Any applicable publication charges shall be disclosed transparently. Publication fees become payable only after formal acceptance.",
    ],
  },
  {
    number: "7",
    slug: "intellectual-property",
    title: "Intellectual Property",
    paragraphs: [
      "Authors must obtain appropriate permission to reproduce third-party copyrighted materials.",
      "Published content is subject to the journal's stated copyright and licensing policy.",
    ],
  },
  {
    number: "8",
    slug: "website-usage",
    title: "Website Usage",
    paragraphs: [
      "Users shall not engage in unauthorized access, malicious activities, impersonation, fraudulent submissions or misuse of confidential information.",
    ],
  },
  {
    number: "9",
    slug: "research-misconduct",
    title: "Research Misconduct",
    paragraphs: [
      "The journal reserves the right to investigate suspected research misconduct and take proportionate editorial action, including rejection, correction or retraction.",
    ],
  },
  {
    number: "10",
    slug: "disclaimer",
    title: "Disclaimer",
    paragraphs: [
      "Opinions, findings and conclusions presented in published articles are those of the respective authors and do not necessarily represent the views of Crossfield Journal, its publisher, editors or reviewers.",
    ],
  },
  {
    number: "11",
    slug: "limitation-of-liability",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, the journal shall not be responsible for losses resulting from reliance on published research or temporary interruptions of website services.",
    ],
  },
  {
    number: "12",
    slug: "policy-amendments",
    title: "Policy Amendments",
    paragraphs: [
      "Crossfield Journal may update its policies and terms when necessary. Revised versions will be published on the official website.",
    ],
  },
  {
    number: "13",
    slug: "governing-law",
    title: "Governing Law",
    paragraphs: [
      "These terms shall be governed by the applicable laws of India, subject to mandatory legal protections and the jurisdiction of competent courts.",
    ],
  },
  {
    number: "14",
    slug: "contact-information",
    title: "Contact Information",
    paragraphs: [
      "For questions concerning these terms, publication policies or manuscript submissions, users may contact the journal through its official website.",
    ],
  },
];
