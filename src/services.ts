// The six service groups. Item names come from the client's content document ("NICS - website.docx").
// The titles, summaries and descriptions are SAMPLE text until the client supplies the write-ups.
import type { KpoService } from "./kpo";
import { kpoServices } from "./kpo";
import { startupDetails, startupHighlights } from "./startup-details";
import type { Highlight } from "./components/HighlightTabs";

export type Service = {
  id: string;
  name: string;
  summary: string;
  title: string;
  description: string;
  items: string[];
  /** Photo for the carousel and the menu. Only three photos exist, so some are reused with a different crop. */
  image: string;
  imageClass?: string;
  /** Detailed write-ups shown on the service page. Without them the page lists the item names. */
  details?: KpoService[];
  /** Tabs with a photo, text and points, shown near the top of the service page. */
  highlights?: Highlight[];
};

export const services: Service[] = [
  {
    id: "startup",
    image: "/pillars/hr.jpg",
    details: startupDetails,
    highlights: startupHighlights,
    name: "Startup Advisory",
    summary: "Ready for investors, ready to grow",
    title: "Get ready to raise, build and grow",
    description:
      "Practical support for founders, from the business plan and valuation to the legal groundwork that investors expect to see in place.",
    items: [
      "Startup advisory: valuation, pitch deck preparation, investor readiness and business plan",
      "Incubator growth strategy: growth compliance partnership and capacity building",
      "Legal due diligence",
      "Legal drafting and agreements: shareholders, franchise and partnership agreements",
      "Business valuation",
    ],
  },
  {
    id: "managed",
    image: "/pillars/advisory.jpg",
    name: "Managed Services",
    summary: "Finance, compliance and people operations",
    title: "Finance and people operations, run for you",
    description:
      "A dedicated team takes over the recurring work: books, compliance, payroll and secretarial tasks, so leadership can focus on the business.",
    items: [
      "Bookkeeping and financial reporting: Indian and foreign",
      "Tax and regulatory compliance: Indian and foreign",
      "Financial planning and analysis",
      "Virtual CFO",
      "Corporate secretarial services and compliances",
      "Dematerialization (demat) of shares",
      "AIF accounting services",
      "Recruitment solutions",
      "Payroll processing",
      "Statutory compliances: PF, ESI, professional tax, labour welfare, shops and establishment act",
      "Manpower outsourcing",
      "PF and ESI representation",
    ],
  },
  {
    id: "consulting",
    image: "/pillars/it.jpg",
    imageClass: "scale-125 origin-top-left",
    name: "Business Consulting",
    summary: "Structure, transactions and risk",
    title: "Advice for the big decisions in your business",
    description:
      "From setting up a company to a public offering, we help you structure, finance and protect the business at each stage.",
    items: [
      "Business incorporation and setup",
      "Financial due diligence",
      "IPO advisory",
      "IFCR testing and implementation",
      "Risk advisory services",
      "Fundraising and compliance advisory",
      "ESOP planning and advisory",
      "Business restructuring",
      "Transaction and deal advisory services",
      "Forensic services",
      "Succession and inheritance planning",
      "Ind AS advisory and implementation assistance",
      "ESG reporting implementation",
      "Tech advisory services",
      "DPDP Act compliances",
    ],
  },
  {
    id: "taxation",
    image: "/pillars/hr.jpg",
    imageClass: "scale-150 origin-bottom-right",
    name: "Taxation",
    summary: "Advice and compliance, India and abroad",
    title: "Tax handled with care, filed on time",
    description:
      "Advisory and compliance across direct, indirect and international tax, with representation before the authorities when it is needed.",
    items: [
      "Direct tax: advisory and compliances",
      "Indirect tax: advisory and compliances",
      "International taxation: structuring and compliances",
      "Representation to statutory authorities (ROC, NCLT)",
    ],
  },
  {
    id: "automation",
    image: "/pillars/it.jpg",
    name: "Automation",
    summary: "Reports, dashboards and connected systems",
    title: "Fewer manual steps, clearer numbers",
    description:
      "We connect your systems and automate the routine finance work, so reports arrive on time and decisions rest on current data.",
    items: [
      "MIS reporting",
      "Dashboards",
      "Software integration with POS",
      "Sales invoicing automation",
      "Tools for analysis",
      "Financial reporting",
      "Accounting software implementation",
      "Process automation",
    ],
  },
  {
    id: "gcc",
    image: "/pillars/advisory.jpg",
    imageClass: "scale-125 origin-bottom-left",
    details: kpoServices,
    name: "Global Capability Centre",
    summary: "Finance and accounting KPO for Australia and New Zealand",
    title: "A finance and accounting team for your business abroad",
    description:
      "Our Global Capability Centre runs finance and accounting work for businesses in Australia and New Zealand, from daily bookkeeping to forecasting, so they get a skilled team without building one in-house.",
    items: [
      "Bookkeeping",
      "Inventory management",
      "Accounts payable",
      "Accounts receivable",
      "Management reporting",
      "Audit support",
      "Business plan",
      "Financial forecasting and budgeting",
    ],
  },
];
