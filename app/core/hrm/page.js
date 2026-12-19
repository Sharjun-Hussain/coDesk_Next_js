import ProductPage from "@/components/ProductPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "HRM & Payroll — CoDesk Core",
  description:
    "CoDesk HRM: org structure, employee master records, attendance and shift processing, leave policies and balances, salary runs with EPF/ETF-ready payslips, lifecycle events and the payroll journal export.",
  alternates: { canonical: "/core/hrm" },
};

const sections = [
  {
    id: "overview",
    index: "01",
    title: "From shift to payslip, without the spreadsheet",
    body: [
      "HRM runs on the same organization as everything else: your branches are the attendance locations, your staff are the users, and payroll feeds a journal your accountant posts. One employee record carries identity, contract, salary configuration and documents — so lifecycle events (transfers, promotions, exits) are updates, not archaeology.",
    ],
    grid: [
      {
        icon: "pin",
        tag: "Structure",
        title: "Org structure first",
        detail:
          "Branches, departments and reporting lines set up before the first employee — attendance, leave and payroll all hang off this skeleton.",
      },
      {
        icon: "idcard",
        tag: "Records",
        title: "A complete employee master",
        detail:
          "Identity, contacts, qualifications, experience, salary configuration, contract dates and attachments — everything about the person in one record.",
      },
      {
        icon: "chart",
        tag: "Time",
        title: "Attendance & shifts",
        detail:
          "Process attendance from biometric files or manual entries, run shifts, and see who actually worked before anyone is paid for it.",
      },
      {
        icon: "check",
        tag: "Leave",
        title: "Policies, requests, balances",
        detail:
          "Leave types and policies, requests with approvals (never self-approved), running balances and a calendar the whole team can read.",
      },
      {
        icon: "receipt",
        tag: "Payroll",
        title: "Salary runs you can defend",
        detail:
          "Components and statutory settings, a run with per-case adjustments, approval, payslips and statutory exports — EPF/ETF ready.",
      },
      {
        icon: "chart",
        tag: "Finance",
        title: "The payroll journal",
        detail:
          "Export the run as a journal and it posts through the same auto-posting engine — payroll cost lands in the P&L, not in a folder.",
      },
    ],
    media: {
      label: "Screenshot · Payroll run",
      caption: "A salary run: components, adjustments, approval and payslips.",
    },
  },
  {
    id: "flow",
    index: "02",
    title: "The people flow",
    steps: [
      {
        title: "Set up the org",
        detail:
          "Branches, departments and roles — the structure every later record references.",
      },
      {
        title: "Create the employee",
        detail:
          "One master record: identity, contacts, qualifications, salary configuration, contract and documents.",
      },
      {
        title: "Run day to day",
        detail:
          "Attendance files processed, shifts assigned, leave requested and approved — balances updating as they go.",
      },
      {
        title: "Run payroll",
        detail:
          "Create the run, adjust the odd cases, approve and pay, export statutory files and payslips.",
      },
      {
        title: "Handle lifecycle events",
        detail:
          "Transfers, promotions, salary changes and exits update the same record — history stays intact for the next audit.",
      },
    ],
  },
  {
    id: "controls",
    index: "03",
    title: "Controls that keep HR honest",
    list: [
      "An employee can never approve their own leave — approval rights are separate from request rights.",
      "Not every employee needs a user account: a driver on the DMS app or a floor worker doesn't consume a login.",
      "HR view rights are separate from payroll rights — managers see their team's attendance without seeing salaries.",
      "A payroll run is reviewed before it's paid: adjustments are per-case and visible, not edits hidden in a formula.",
      "The payroll journal export means HR numbers and finance numbers are the same numbers.",
    ],
    note: "Missing someone in a run? The run is built from active employees with salary configuration — check both before assuming a bug.",
  },
  {
    id: "reports",
    index: "04",
    title: "Reports for HR and for finance",
    table: {
      head: ["Report / export", "Answers", "Used by"],
      rows: [
        ["Attendance & shift reports", "Who worked, when, at which branch", "Ops managers, payroll input"],
        ["Leave calendar & balances", "Who's off, what's left this year", "Everyone"],
        ["HRM reports", "Headcount, departments, lifecycle events", "Management"],
        ["Payroll run & payslips", "What was paid, to whom, with what deductions", "Finance, employees"],
        ["Statutory exports (EPF/ETF)", "The filing-ready numbers", "Your auditor / EPF ETF filings"],
        ["Payroll journal", "The cost entry for the books", "Accounting"],
      ],
    },
  },
];

const faqs = [
  {
    q: "Can an employee approve their own leave?",
    a: "No — request rights and approval rights are separate permissions, and self-approval is blocked by design.",
  },
  {
    q: "Do I need a user account for every employee?",
    a: "No. Accounts are for people who use CoDesk; employees without logins still exist in HRM for attendance, leave and payroll.",
  },
  {
    q: "The payroll run is missing someone.",
    a: "Check two things first: the employee is active, and their salary configuration is complete. Those two conditions decide who enters a run.",
  },
  {
    q: "An attendance file didn't process.",
    a: "Biometric file formats vary — verify the file layout matches what the import expects, then reprocess. The Help Centre has the checklist.",
  },
  {
    q: "Which rights do I need?",
    a: "HR view rights to browse, HR manage rights to process attendance and leave, and payroll rights to create and approve runs — split so payroll stays with a trusted role.",
  },
];

const related = [
  {
    tag: "Tutorial F2",
    title: "HRM & payroll",
    detail: "Employees to payslips, step by step in the real screens.",
    href: "/tutorials/hrm",
  },
  {
    tag: "Tutorial F1",
    title: "Roles & permissions",
    detail: "Splitting HR, payroll and manager access.",
    href: "/tutorials/permissions",
  },
  {
    tag: "Tutorial E5",
    title: "Financial reports",
    detail: "Where the payroll journal lands in the P&L.",
    href: "/tutorials/financial-reports",
  },
  {
    tag: "Onboarding",
    title: "Migration guide",
    detail: "Bringing your employee list and opening balances over.",
    href: "/migration",
  },
];

export default function HrmCorePage() {
  return (
    <ProductPage
      slug="hrm"
      name="HRM & Payroll"
      eyebrow="Core · HRM"
      title="From shift to payslip, in one system."
      intro="The people side of CoDesk: org structure first, one complete employee master, attendance and shift processing before anyone is paid, leave policies with balances nobody has to chase, and salary runs that produce payslips, statutory exports and a journal your accountant posts."
      heroPoints={[
        "Org structure first: branches, departments, reporting lines",
        "One employee master — identity, contract, salary, documents",
        "Attendance from biometric files or manual entries",
        "Leave policies and balances; request and approve never the same person",
        "Salary runs with EPF/ETF payslips and statutory exports",
        "Payroll journal posts straight into the books",
      ]}
      stats={[
        {
          value: "1",
          label: "Employee record — identity, contract, salary, documents",
        },
        {
          value: "2",
          label: "Leave rights — request and approve are never the same person",
        },
        {
          value: "EPF/ETF",
          label: "Payslips and statutory exports ready to file",
        },
        { value: "1", label: "Payroll journal posts straight into the books" },
      ]}
      heroActions={[
        { label: "Book a demo", demo: true, primary: true },
        { label: "See pricing", href: "/pricing" },
      ]}
      sections={sections}
      faqs={faqs}
      related={related}
      contactTitle="Moving payroll off spreadsheets?"
      contactBody={
        <>
          We set up org structure, leave policies and a first payroll run with
          you — email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </>
      }
    />
  );
}
