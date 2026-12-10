// SAMPLE open roles. NICS has not supplied real openings: replace this list with the real roles
// (or remove it). Each role gets its own page at "#/career/<id>" with an application form.
export type Role = {
  id: string;
  title: string;
  /** Name of the service team (matches a name in services.ts). */
  team: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  about: string;
  doing: string[];
  looking: string[];
};

export const roles: Role[] = [
  {
    id: "taxation-associate",
    title: "Associate, Taxation",
    team: "Taxation",
    location: "Chennai",
    type: "Full time",
    experience: "2 to 4 years",
    summary: "Prepare and review tax filings and support clients on direct and indirect tax questions.",
    about:
      "You will work with the taxation team on compliance and advisory work for a mix of growing companies and founders. You will be guided by senior colleagues and given your own clients to look after as you grow.",
    doing: [
      "Prepare direct and indirect tax computations and returns",
      "Draft replies to notices and support representation before authorities",
      "Research tax questions and write short notes for clients",
      "Keep working papers and filing calendars up to date",
    ],
    looking: [
      "Qualified or semi-qualified Chartered Accountant, or a similar qualification",
      "Working knowledge of income tax and GST",
      "Clear written English and careful attention to numbers",
      "Comfortable learning new rules as they change",
    ],
  },
  {
    id: "gcc-senior-accountant",
    title: "Senior Accountant, Global Capability Centre",
    team: "Global Capability Centre",
    location: "Chennai",
    type: "Full time",
    experience: "3 to 6 years",
    summary: "Run bookkeeping, payables, receivables and reporting for clients in Australia and New Zealand.",
    about:
      "The Global Capability Centre serves finance and accounting clients in Australia and New Zealand. You will own a set of client accounts and work to their reporting calendar, with support from a team lead.",
    doing: [
      "Maintain books, reconciliations and month-end close for assigned clients",
      "Work in cloud accounting platforms such as Xero, MYOB and QuickBooks",
      "Prepare management reports and support audit requests",
      "Review the work of junior accountants",
    ],
    looking: [
      "Degree in commerce or accounting; a professional qualification is a plus",
      "Experience with at least one cloud accounting platform",
      "Familiarity with Australian or New Zealand accounting, or readiness to learn it",
      "Ability to work to client deadlines and a shifted schedule when needed",
    ],
  },
  {
    id: "startup-analyst",
    title: "Analyst, Startup Advisory",
    team: "Startup Advisory",
    location: "Chennai",
    type: "Full time",
    experience: "1 to 3 years",
    summary: "Build financial models, valuations and investor material for founders.",
    about:
      "You will help founders prepare for fundraising and growth, from projections and valuation to pitch material and due diligence support. This is a good first step into advisory work.",
    doing: [
      "Build financial projections and valuation models",
      "Prepare pitch decks and business plan sections",
      "Support due diligence reviews and document checklists",
      "Summarise findings for founders and investors",
    ],
    looking: [
      "Finance, commerce or management background",
      "Strong spreadsheet skills and an interest in startups",
      "Able to explain numbers in plain language",
      "Curious, organised and happy to ask questions",
    ],
  },
  {
    id: "payroll-compliance-executive",
    title: "Payroll and Compliance Executive",
    team: "Managed Services",
    location: "Chennai",
    type: "Full time",
    experience: "2 to 5 years",
    summary: "Process payroll and keep clients current with statutory filings.",
    about:
      "The managed services team takes over recurring work for clients. You will run monthly payroll and statutory compliance for a group of clients and be their day-to-day contact.",
    doing: [
      "Process monthly payroll and prepare payslips",
      "File PF, ESI, professional tax and related returns on time",
      "Answer client and employee queries",
      "Maintain checklists so nothing is missed",
    ],
    looking: [
      "Hands-on experience with payroll and statutory compliance",
      "Knowledge of PF, ESI and professional tax rules",
      "Accuracy and a steady, dependable way of working",
      "Good communication in English and one regional language",
    ],
  },
  {
    id: "automation-analyst",
    title: "Process Automation Analyst",
    team: "Automation",
    location: "Chennai",
    type: "Full time",
    experience: "2 to 4 years",
    summary: "Turn routine finance work into dashboards, reports and connected systems.",
    about:
      "You will look at how clients do their finance work today and make it faster and clearer: automated reports, dashboards, and links between their systems.",
    doing: [
      "Map existing finance processes and find steps to automate",
      "Build MIS reports and dashboards",
      "Connect accounting software with sales and billing systems",
      "Test the result with clients and train their teams",
    ],
    looking: [
      "Experience with reporting or BI tools and advanced spreadsheets",
      "Understanding of accounting basics",
      "Some scripting or integration experience is a plus",
      "A habit of documenting what you build",
    ],
  },
  {
    id: "consulting-manager",
    title: "Manager, Business Consulting",
    team: "Business Consulting",
    location: "Chennai",
    type: "Full time",
    experience: "6 to 9 years",
    summary: "Lead engagements on due diligence, restructuring and regulatory advisory.",
    about:
      "You will lead small teams on consulting engagements, from scoping to the final report, and be the main contact for the client. You will also help develop junior colleagues.",
    doing: [
      "Scope and lead engagements such as due diligence and restructuring",
      "Review work and write clear reports for senior decision makers",
      "Manage client relationships and timelines",
      "Coach associates and analysts on the team",
    ],
    looking: [
      "Chartered Accountant or equivalent, with consulting or advisory experience",
      "Experience leading client work and small teams",
      "Strong writing and presentation skills",
      "Sound judgement on risk and compliance questions",
    ],
  },
];
