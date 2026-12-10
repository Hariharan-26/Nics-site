import type { Highlight } from "./components/HighlightTabs";
import type { KpoService } from "./kpo";

// Detailed write-ups for the Startup Advisory page. SAMPLE text written to match the item names in
// "NICS - website.docx": replace it with the client's own wording when it arrives.
export const startupDetails: KpoService[] = [
  {
    name: "Startup advisory",
    image: "/services/startup.png",
    headline: "Be Ready Before You Meet Investors.",
    accent: "Meet Investors",
    text: "Investors decide quickly, so the business plan, the numbers and the story need to agree. We help founders prepare the material and the answers that an investor conversation depends on.",
    lead: "Our support includes:",
    items: [
      "Valuation of the business",
      "Pitch deck preparation",
      "Investor readiness review",
      "Business plan and financial projections",
      "Use of funds and capital requirement",
      "Preparing for investor questions",
    ],
  },
  {
    name: "Incubator growth strategy",
    image: "/services/incubator.png",
    headline: "A Clear Path From Idea to Scale.",
    accent: "Idea to Scale",
    text: "Incubators and accelerators want the startups they back to grow in an orderly way. We work with them on growth plans, compliance support and building the capacity of the teams they support.",
    lead: "We can assist with:",
    items: [
      "Growth strategy for incubated startups",
      "Compliance partnership for the portfolio",
      "Capacity building and training sessions",
      "Reporting frameworks for programme managers",
    ],
  },
  {
    name: "Legal due diligence",
    image: "/services/due-diligence.png",
    headline: "Know What You Are Getting Into.",
    accent: "Getting Into",
    text: "Before an investment, a purchase or a partnership, the legal position of the business needs to be checked. We review the records and point out the issues that should be fixed or priced in.",
    lead: "Our review can cover:",
    items: [
      "Company records and statutory filings",
      "Ownership, share capital and past allotments",
      "Material contracts and commitments",
      "Licences, approvals and regulatory compliance",
      "Pending disputes and notices",
      "A written report of findings and suggested actions",
    ],
  },
  {
    name: "Legal drafting and agreements",
    image: "/services/drafting.png",
    headline: "Agreements That Say What You Mean.",
    accent: "What You Mean",
    text: "Good agreements prevent disputes later. We draft and review the documents a growing business relies on, in plain language and with the terms that matter to you set out clearly.",
    lead: "Documents we can prepare:",
    items: [
      "Shareholders agreements",
      "Franchise agreements",
      "Partnership agreements",
      "Review of agreements drafted by others",
    ],
  },
  {
    name: "Business valuation",
    image: "/services/valuation.png",
    headline: "A Number You Can Explain and Defend.",
    accent: "Explain and Defend",
    text: "Fundraising, a share transfer, an exit or a restructuring all need a reasoned view of what the business is worth. We prepare the valuation and set out the method and assumptions behind it.",
    lead: "Our valuation support includes:",
    items: [
      "Choice of valuation method for your purpose",
      "Financial projections and assumptions",
      "Comparison with similar businesses where available",
      "A valuation report that can be shared with investors or authorities",
    ],
    closing: "The report shows how the number was reached, so it can be discussed rather than only accepted.",
  },
];

// Tabs on the Startup Advisory page. SAMPLE text and stock photos (three exist, reused with different crops).
export const startupHighlights: Highlight[] = [
  {
    name: "Investor readiness",
    text: "Walk into investor meetings with material that holds together, from the plan to the numbers behind it.",
    items: [
      "A pitch deck and business plan that tell one consistent story",
      "Financial projections built on assumptions you can explain",
      "Answers prepared for the questions investors usually ask",
    ],
    image: "/pillars/hr.jpg",
  },
  {
    name: "Legal confidence",
    text: "Have the legal groundwork in place before it is asked for, so a deal does not stall on paperwork.",
    items: [
      "Review of company records and past share issues",
      "Shareholder, franchise and partnership agreements in plain terms",
      "Issues found early, while they are still easy to fix",
    ],
    image: "/pillars/advisory.jpg",
    imageClass: "scale-125 origin-top-left",
  },
  {
    name: "Clear valuation",
    text: "Know what the business is worth, and be able to show how you got there.",
    items: [
      "A method chosen to suit the purpose, such as fundraising or a share transfer",
      "Assumptions written down so they can be discussed",
      "A report you can share with investors or authorities",
    ],
    image: "/pillars/it.jpg",
  },
  {
    name: "Support as you grow",
    text: "Keep the plan current as the business and its funding needs change.",
    items: [
      "Growth strategy and compliance support for incubated startups",
      "Capacity building for founding and finance teams",
      "One team to call when new questions come up",
    ],
    image: "/pillars/hr.jpg",
    imageClass: "scale-150 origin-bottom-right",
  },
];
