export interface CountryGroup {
  label: string;
  countries: string[];
}

export interface WaiverSection {
  number: string;
  slug: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  countryGroups?: CountryGroup[];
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
      "Lower-middle-income countries (with GDP below $200 billion USD): 50% waiver.",
    ],
    countryGroups: [
      {
        label: "Low-income locations — 100% APC waiver (25 locations)",
        countries: [
          "Afghanistan",
          "Burkina Faso",
          "Burundi",
          "Central African Republic",
          "Chad",
          "DR Congo",
          "Eritrea",
          "Ethiopia",
          "Gambia",
          "Guinea-Bissau",
          "Liberia",
          "Madagascar",
          "Malawi",
          "Mali",
          "Mozambique",
          "Niger",
          "Rwanda",
          "Sierra Leone",
          "Somalia",
          "South Sudan",
          "Sudan",
          "Syria",
          "Uganda",
          "Ukraine*",
          "Yemen",
        ],
      },
      {
        label: "Lower-middle-income locations (GDP below $200B USD) — 50% APC waiver (42 locations)",
        countries: [
          "Angola",
          "Benin",
          "Bhutan",
          "Bolivia",
          "Cambodia",
          "Cameroon",
          "Comoros",
          "Congo (Republic)",
          "Djibouti",
          "Eswatini",
          "Ghana",
          "Guinea",
          "Haiti",
          "Honduras",
          "Ivory Coast",
          "Kenya",
          "Kiribati",
          "Kyrgyzstan",
          "Laos",
          "Lebanon",
          "Lesotho",
          "Mauritania",
          "Morocco",
          "Myanmar",
          "Namibia",
          "Nepal",
          "Nicaragua",
          "Palestine",
          "Papua New Guinea",
          "São Tomé and Príncipe",
          "Senegal",
          "Solomon Islands",
          "Tajikistan",
          "Tanzania",
          "Timor-Leste",
          "Togo",
          "Tunisia",
          "Uzbekistan",
          "Vanuatu",
          "Venezuela",
          "Zambia",
          "Zimbabwe",
        ],
      },
    ],
    closingParagraphs: [
      "Country classifications follow World Bank income classifications (July 2026) and 2025 GDP below $200 billion USD for lower-middle-income economies. *Ukraine receives a 100% temporary waiver.",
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
