// Finance & Accounting KPO (Australia and New Zealand). Text is the client's own, from "NICS - website.docx".
export type KpoService = { name: string; headline: string; accent?: string; /** Optional illustration shown above the section, for example "/services/bookkeeping.png". */ image?: string; text: string; lead: string; items: string[]; closing?: string };

export const kpoServices: KpoService[] = [
  {
    name: "Bookkeeping",
    headline: "Accurate Books. Better Business Decisions.",
    accent: "Better Business Decisions",
    text: "Keep your financial records accurate, up to date and ready when you need them. Our Australian-focused bookkeeping team handles day-to-day accounting tasks, reconciliations and transaction processing, helping businesses maintain clean books without the cost of building a large in-house team.",
    lead: "What we can support:",
    items: [
      "Bank and credit card reconciliations",
      "Transaction processing and coding",
      "General ledger maintenance",
      "BAS-ready bookkeeping support",
      "Payroll accounting support",
      "Month-end bookkeeping",
      "Xero, MYOB, QuickBooks and other accounting platforms"
    ]
  },
  {
    name: "Inventory Management",
    headline: "Better Control Over Stock, Cash & Margins.",
    accent: "Stock, Cash & Margins",
    text: "Effective inventory management helps businesses reduce stock-outs, minimise excess inventory and understand where cash is tied up. We provide structured inventory accounting and reporting support to help you maintain better visibility over your stock and margins.",
    lead: "Our support includes:",
    items: [
      "Inventory records and reconciliations",
      "Stock movement tracking",
      "Inventory valuation support",
      "Stock ageing analysis",
      "Slow-moving and obsolete stock analysis",
      "Cost of goods sold reconciliation",
      "Inventory reporting and variance analysis"
    ]
  },
  {
    name: "Accounts payable",
    headline: "Take Control of Your Payables.",
    accent: "Your Payables",
    text: "Streamline your supplier invoice process while maintaining accuracy and payment visibility. Our accounts payable team manages the routine processing behind the scenes, helping you reduce administrative workload and keep supplier accounts up to date.",
    lead: "We can assist with:",
    items: [
      "Supplier invoice processing",
      "Invoice coding and data entry",
      "Purchase order matching",
      "Supplier statement reconciliation",
      "Payment preparation",
      "Outstanding payable reporting",
      "Duplicate invoice checks",
      "AP ageing reports"
    ]
  },
  {
    name: "Accounts Receivable",
    headline: "Improve Cash Flow. Reduce Outstanding Receivables.",
    accent: "Outstanding Receivables",
    text: "A healthy business needs more than accurate invoices—it needs timely collections and clear visibility of outstanding balances. Our accounts receivable support helps you stay on top of customer accounts and maintain better control over cash flow.",
    lead: "Our services include:",
    items: [
      "Customer invoicing",
      "Receipts allocation",
      "Customer account reconciliations",
      "Debtor ageing analysis",
      "Outstanding invoice follow-up support",
      "Payment allocation",
      "Customer statement preparation",
      "AR reporting and reconciliation"
    ]
  },
  {
    name: "Management Reporting",
    headline: "Turn Financial Data Into Business Insight.",
    accent: "Business Insight",
    text: "Give management the information they need to understand performance and make informed decisions. We transform accounting data into clear, practical management reports tailored to your business requirements.",
    lead: "Reporting can include:",
    items: [
      "Profit & Loss reporting",
      "Balance Sheet reporting",
      "Cash flow reporting",
      "Budget vs actual analysis",
      "Revenue and expense analysis",
      "Gross margin analysis",
      "KPI dashboards",
      "Management packs",
      "Monthly and quarterly reporting"
    ]
  },
  {
    name: "Audit Support",
    headline: "Reliable Audit Support. Less Pressure on Your Team.",
    accent: "Less Pressure",
    text: "Audits can place significant demands on internal finance teams. Our experienced team provides structured audit support, helping you organise financial information, prepare schedules and respond to routine audit requirements efficiently.",
    lead: "We can assist with:",
    items: [
      "Audit schedules and working papers",
      "Account reconciliations",
      "Supporting documentation",
      "Trial balance preparation",
      "General ledger analysis",
      "Balance sheet reconciliations",
      "Fixed asset schedules",
      "Debtor and creditor confirmations",
      "Audit query support",
      "Preparation of requested financial information"
    ],
    closing: "Your team stays focused on the business while we help keep the audit process moving."
  },
  {
    name: "Business Plan",
    headline: "Build a Business Plan With Numbers That Make Sense.",
    accent: "Make Sense",
    text: "A strong business plan needs more than a compelling story—it needs realistic financial assumptions and a clear path to profitability. We help businesses develop practical business plans supported by financial analysis and commercially realistic numbers.",
    lead: "Our support includes:",
    items: [
      "Business plan financial sections",
      "Revenue and cost assumptions",
      "Profitability analysis",
      "Cash flow projections",
      "Break-even analysis",
      "Funding and capital requirements",
      "Scenario analysis",
      "Financial models",
      "Investor and lender-ready financial information"
    ]
  },
  {
    name: "Financial Forecasting & Budgeting",
    headline: "Plan Ahead With Greater Financial Visibility.",
    accent: "Financial Visibility",
    text: "Replace guesswork with forward-looking financial information. We help businesses prepare budgets and forecasts that provide visibility over revenue, costs, profitability and cash requirements.",
    lead: "Our forecasting and budgeting support includes:",
    items: [
      "Annual budgets",
      "Rolling forecasts",
      "Cash flow forecasting",
      "Revenue forecasting",
      "Expense forecasting",
      "Profitability projections",
      "Budget vs actual analysis",
      "Scenario and sensitivity analysis",
      "Best-case / base-case / worst-case modelling",
      "Monthly forecast updates"
    ],
    closing: "Make better decisions today by understanding what your numbers could look like tomorrow."
  }
];
