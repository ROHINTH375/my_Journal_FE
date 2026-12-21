export interface WaiverSection {
  number: string;
  slug: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  closingParagraphs?: string[];
}

export const WAIVER_INTRO_PARAGRAPHS = [
  "Crossfield Journal recognizes that financial limitations should not prevent researchers from disseminating high-quality scholarly work.",
  "The journal provides article processing charge waivers and discounts to eligible authors under the following categories.",
];

export const WAIVER_SECTIONS: WaiverSection[] = [
  {
    number: "1",
    slug: "inaugural-publication-waiver",
    title: "Inaugural Publication Waiver",
    paragraphs: [
      "All manuscripts accepted for publication in the first two issues shall receive a 100% APC waiver.",
    ],
  },
  {
    number: "2",
    slug: "country-based-waiver",
    title: "Country-Based Waiver",
    bullets: [
      "Low-income countries: 100% waiver.",
      "Lower-middle-income countries: 50% waiver.",
    ],
    closingParagraphs: [
      "Country classifications will be based on the applicable World Bank income classifications.",
    ],
  },
  {
    number: "3",
    slug: "financial-hardship-waiver",
    title: "Financial Hardship Waiver",
    paragraphs: [
      "Authors experiencing significant financial hardship or lacking institutional and research funding may apply for a partial or full APC waiver, subject to eligibility assessment.",
    ],
  },
  {
    number: "4",
    slug: "student-and-independent-researcher-discount",
    title: "Student and Independent Researcher Discount",
    paragraphs: [
      "Eligible unfunded postgraduate students, doctoral researchers and independent researchers may receive a 25% APC discount.",
    ],
  },
  {
    number: "5",
    slug: "eligibility-conditions",
    title: "Eligibility Conditions",
    bullets: [
      "Eligibility is assessed based on the corresponding author's circumstances and the availability of funding among all co-authors.",
      "Authors must disclose available institutional, research grant and publication funding.",
      "Supporting documentation may be requested where necessary.",
      "Multiple discounts cannot be combined.",
      "Where multiple categories apply, the highest eligible waiver or discount will be considered.",
    ],
  },
  {
    number: "6",
    slug: "application-procedure",
    title: "Application Procedure",
    paragraphs: [
      "Authors requesting a waiver or discount must submit their request during manuscript submission through the journal's designated administrative channel.",
      "Requests shall be assessed independently by the journal's administrative team.",
    ],
  },
  {
    number: "7",
    slug: "editorial-independence",
    title: "Editorial Independence",
    paragraphs: [
      "Waiver and discount requests shall remain separate from manuscript evaluation and peer review.",
      "An author's financial circumstances, payment status or waiver eligibility shall not influence manuscript acceptance, rejection or editorial decisions.",
    ],
  },
  {
    number: "8",
    slug: "policy-amendments",
    title: "Policy Amendments",
    paragraphs: [
      "Changes to the waiver and discount policy will be published on the official journal website and will not retrospectively alter agreed publication charges for existing submissions.",
    ],
  },
];
