export interface PolicyItem {
  number: string;
  slug: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  closingParagraphs?: string[];
}

export const PUBLICATION_POLICIES: PolicyItem[] = [
  {
    number: "1",
    slug: "editorial-policy",
    title: "Editorial Policy",
    paragraphs: [
      "Crossfield Journal is committed to publishing high-quality scholarly contributions across multiple academic disciplines. Editorial decisions are based on originality, scientific merit, methodological rigor, academic significance and relevance to the journal's aims and scope.",
      "Editorial decisions shall remain independent of financial considerations, institutional affiliations, nationality, gender, religion and personal relationships.",
    ],
  },
  {
    number: "2",
    slug: "peer-review-policy",
    title: "Peer Review Policy",
    paragraphs: [
      "Crossfield Journal follows a single-anonymous peer review process to ensure the academic quality, originality, integrity and scientific significance of published research.",
      "Under this review model, reviewers are aware of the authors' identities and institutional affiliations, while the reviewers' identities remain confidential to the authors.",
      "Each manuscript undergoes preliminary editorial screening and originality assessment followed, where appropriate, by evaluation from at least two independent reviewers with relevant subject expertise.",
      "Editorial decisions may include:",
    ],
    bullets: ["Accept", "Minor Revision", "Major Revision", "Reject"],
    closingParagraphs: [
      "Revised manuscripts may undergo further editorial assessment or peer review. The responsible editor or Editor-in-Chief makes the final publication decision.",
    ],
  },
  {
    number: "3",
    slug: "publication-ethics-and-malpractice-policy",
    title: "Publication Ethics and Malpractice Policy",
    paragraphs: [
      "The journal follows internationally recognized principles of publication ethics and research integrity, drawing on guidance issued by the Committee on Publication Ethics (COPE).",
      "The journal prohibits:",
    ],
    bullets: [
      "Plagiarism and unauthorized reproduction",
      "Data fabrication and falsification",
      "Duplicate publication",
      "Simultaneous submission to multiple journals",
      "Authorship manipulation",
      "Citation manipulation",
      "Peer review manipulation",
      "Unethical research practices",
    ],
    closingParagraphs: [
      "Allegations of misconduct will be investigated through a fair, confidential and documented process.",
    ],
  },
  {
    number: "4",
    slug: "authorship-policy",
    title: "Authorship Policy",
    paragraphs: [
      "All listed authors must have made substantial scholarly contributions to the manuscript, approved the final version and accepted responsibility for their contributions.",
      "The corresponding author is responsible for communication with the journal and obtaining approval from all co-authors.",
      "Changes in authorship require justification, written consent from affected authors and editorial approval.",
    ],
  },
  {
    number: "5",
    slug: "plagiarism-and-originality-policy",
    title: "Plagiarism and Originality Policy",
    paragraphs: [
      "All submissions may be screened using similarity detection tools.",
      "Similarity scores will be evaluated alongside the nature, extent and context of the matched content. A low similarity score does not automatically establish originality.",
      "Manuscripts containing substantial plagiarism, unauthorized reproduction or inappropriate duplication may be rejected or investigated.",
    ],
  },
  {
    number: "6",
    slug: "artificial-intelligence-usage-policy",
    title: "Artificial Intelligence Usage Policy",
    paragraphs: [
      "Authors may use artificial intelligence tools for language improvement, literature organization, programming assistance and other legitimate research activities.",
      "Authors must disclose substantive AI assistance where applicable and remain responsible for the accuracy, originality and integrity of all submitted content.",
      "AI tools cannot be listed as authors. AI-generated references, fabricated data, misleading images and undisclosed manipulation of research results are prohibited.",
      "Reviewers and editors must not upload confidential manuscripts to unauthorized AI services.",
    ],
  },
  {
    number: "7",
    slug: "conflict-of-interest-policy",
    title: "Conflict of Interest Policy",
    paragraphs: [
      "Authors, reviewers and editors must disclose relevant financial, professional, institutional and personal conflicts of interest.",
      "Editors and reviewers with significant conflicts must withdraw from the evaluation process. Manuscripts submitted by editorial board members must be handled independently.",
    ],
  },
  {
    number: "8",
    slug: "research-ethics-policy",
    title: "Research Ethics Policy",
    paragraphs: [
      "Research involving human participants, animals, clinical information or sensitive personal data must comply with applicable ethical and regulatory requirements.",
      "Authors must provide ethical approval details and informed consent statements wherever applicable.",
    ],
  },
  {
    number: "9",
    slug: "open-access-policy",
    title: "Open Access Policy",
    paragraphs: [
      "Crossfield Journal operates under an open-access publishing model. Published articles are made freely available to readers without subscription or access charges.",
    ],
  },
  {
    number: "10",
    slug: "copyright-and-licensing-policy",
    title: "Copyright and Licensing Policy",
    paragraphs: [
      "Authors retain copyright over their published work and grant Crossfield Journal the necessary non-exclusive publishing rights.",
      "Articles are published under the Creative Commons Attribution 4.0 International License (CC BY 4.0), permitting sharing and adaptation with appropriate attribution.",
    ],
  },
  {
    number: "11",
    slug: "data-availability-and-reproducibility-policy",
    title: "Data Availability and Reproducibility Policy",
    paragraphs: [
      "Authors are encouraged to provide research datasets, software code, experimental protocols and supplementary materials wherever legally and ethically permissible.",
      "Restrictions on data availability must be clearly explained in the manuscript.",
    ],
  },
  {
    number: "12",
    slug: "manuscript-withdrawal-policy",
    title: "Manuscript Withdrawal Policy",
    paragraphs: [
      "Authors may request manuscript withdrawal before publication by submitting a written request approved by all co-authors.",
      "Withdrawal requests will be processed according to the manuscript's editorial status. Published articles cannot ordinarily be withdrawn and are instead subject to the journal's correction and retraction procedures.",
    ],
  },
  {
    number: "13",
    slug: "corrections-and-retractions-policy",
    title: "Corrections and Retractions Policy",
    paragraphs: [
      "The journal may issue corrections, expressions of concern or retractions when substantial errors, ethical violations or research integrity concerns are identified.",
      "Such notices will be clearly identified and linked to the original publication.",
    ],
  },
  {
    number: "14",
    slug: "complaints-and-appeals-policy",
    title: "Complaints and Appeals Policy",
    paragraphs: [
      "Authors, reviewers and readers may submit complaints or appeals through the journal's official contact channels.",
      "Appeals will be evaluated fairly and, wherever possible, by an editor who was not involved in the original decision.",
    ],
  },
  {
    number: "15",
    slug: "digital-preservation-policy",
    title: "Digital Preservation Policy",
    paragraphs: [
      "Crossfield Journal is committed to the long-term preservation and accessibility of published scholarly content.",
      "The journal will maintain appropriate digital backups and establish recognized archival arrangements. Details of operational preservation services will be published once implemented.",
    ],
  },
  {
    number: "16",
    slug: "privacy-policy",
    title: "Privacy Policy",
    paragraphs: [
      "Personal information collected during registration, manuscript submission and peer review shall be used for legitimate editorial, administrative and publishing purposes.",
      "The journal will take reasonable measures to protect personal information and confidential manuscript records in accordance with applicable data protection laws.",
    ],
  },
  {
    number: "17",
    slug: "editorial-board-membership-policy",
    title: "Editorial Board Membership Policy",
    paragraphs: [
      "Editorial board members are appointed based on academic qualifications, research expertise, professional experience and commitment to publication ethics.",
      "Membership does not guarantee manuscript acceptance, publication privileges or preferential editorial treatment.",
    ],
  },
  {
    number: "18",
    slug: "special-issue-policy",
    title: "Special Issue Policy",
    paragraphs: [
      "Special issues must fall within the journal's aims and scope and follow the same editorial, ethical and peer review standards as regular issues.",
      "Guest editors are subject to conflict-of-interest disclosure and appropriate editorial oversight.",
    ],
  },
  {
    number: "19",
    slug: "advertising-and-revenue-policy",
    title: "Advertising and Revenue Policy",
    paragraphs: [
      "Advertising, sponsorship, publication fees and other revenue-generating activities shall remain independent of manuscript evaluation and editorial decisions.",
    ],
  },
];
