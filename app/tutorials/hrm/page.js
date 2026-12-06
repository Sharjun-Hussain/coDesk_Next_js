import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · HRM & payroll — employees to payslips",
  description:
    "Run people operations in CoDesk: employee master, attendance and shifts, leave and balances, payroll runs with EPF/ETF, salary revisions, recruitment, appraisals and full & final settlement.",
  alternates: { canonical: "/tutorials/hrm" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Tutorials", item: `${SITE.url}/tutorials` },
    {
      "@type": "ListItem",
      position: 3,
      name: "HRM & payroll",
      item: `${SITE.url}/tutorials/hrm`,
    },
  ],
};

const sections = [
  {
    id: "flow",
    title: "The people flow",
    body: [
      "HRM in CoDesk covers the full employment lifecycle. Everything hangs off one employee record:",
    ],
    steps: [
      {
        title: "Org structure first",
        detail:
          "Departments, designations, employee types, sites and shifts — created once under HRM → Settings, then referenced by every employee.",
      },
      {
        title: "Employee master",
        detail:
          "One record per person: personal details, contract, qualifications, contacts and dependents — the Employee 360 profile.",
      },
      {
        title: "Day to day",
        detail:
          "Attendance (manual, check-in/out or biometric devices), leave requests and balances, overtime and shift rosters.",
      },
      {
        title: "Payroll",
        detail:
          "Salary structures and components feed monthly runs: draft → approve → payslips → paid, with EPF/ETF reports and bank files.",
      },
      {
        title: "Lifecycle events",
        detail:
          "Salary revisions, transfers, promotions, appraisals, training, probation, and finally separation with clearance and full & final settlement.",
      },
    ],
    note:
      "Permissions: view rights (employee or user view) open every read screen; create/edit rights open the write actions. Both families are accepted, so either key works — see the permissions tutorial.",
  },
  {
    id: "setup",
    title: "Step 1 · Set up the org",
    body: ["HRM → Settings. Do this once, before the first employee."],
    table: {
      head: ["Setting", "Why it matters"],
      rows: [
        ["Departments", "Reporting lines, attendance grouping and reports roll up by department"],
        ["Designations", "Job titles on contracts, letters and the org chart"],
        ["Employee types", "Permanent, contract, probationary — often drives leave policy"],
        ["Sites & shifts", "Where people work and the shift patterns attendance checks against"],
        ["Leave types & policies", "Annual, casual, sick — plus policy groups assigned per employee type"],
        ["Holidays", "Seed the Sri Lankan public holiday list, then adjust per site"],
        ["Expense categories", "For expense claims against the company"],
        ["Letter types & signatories", "The letter generator (experience letters, confirmations) needs these"],
      ],
    },
  },
  {
    id: "employee",
    title: "Step 2 · Create the employee",
    body: ["HRM → Employees → New employee."],
    steps: [
      {
        title: "Identity & org",
        detail:
          "Name, department, designation, employee type, site, reporting manager, join date and contract details.",
      },
      {
        title: "Contacts & addresses",
        detail:
          "Multiple contacts and addresses per employee — emergency contacts live here too.",
      },
      {
        title: "Qualifications & experience",
        detail:
          "Education, certifications and prior experience — used by recruitment and appraisal screens.",
      },
      {
        title: "Salary configuration",
        detail:
          "Attach a salary structure (base + allowances + deductions) so payroll runs pick it up automatically.",
      },
      {
        title: "Contract & documents",
        detail:
          "Contract terms with end dates — expiring contracts surface in the expiring-docs report. Upload documents to the employee file.",
      },
    ],
    note:
      "An employee is not a login. If the person also needs to use CoDesk, create a user account and link it — employees without user accounts appear on reports but can't sign in.",
  },
  {
    id: "attendance",
    title: "Step 3 · Attendance & time",
    body: ["HRM → Attendance. Three ways time gets in:"],
    list: [
      "Manual: record or correct entries directly (edit rights needed) — including check-in/check-out buttons for simple setups.",
      "Biometric devices: register devices under Devices, then push logs, ingest Hikvision exports, upload USB dumps, or run the processing engine to turn raw logs into attendance records. Raw logs stay inspectable.",
      "Shift roster: build the roster (single or bulk) so the engine knows who was supposed to be where.",
    ],
    table: {
      head: ["Correction", "How it works"],
      rows: [
        ["Regularization", "Employee requests a missed/incorrect punch; a manager approves or rejects"],
        ["Overtime", "Requested, then approved/rejected — feeds payroll components"],
        ["Manual entry", "HR edits the record directly; every change is audited"],
      ],
    },
  },
  {
    id: "leave",
    title: "Step 4 · Leave, balances & policies",
    body: ["HRM → Leave. The chain is request → approval → balance."],
    steps: [
      {
        title: "Types and policies",
        detail:
          "Create leave types (annual, casual, sick, maternity…) and policy groups that set entitlements per employee type or contract. Assign policies per employee; Resolve shows what applies to a given person.",
      },
      {
        title: "Requests",
        detail:
          "Employee files a request with dates and reason; manager approves, rejects or the employee cancels. Comp-offs and leave encashment have their own approve/pay flows.",
      },
      {
        title: "Balances",
        detail:
          "Balances update on approval. Manual adjustments (with a reason) exist for corrections; accrual runs and year-end rollover keep balances sane across years.",
      },
      {
        title: "Calendar & reports",
        detail:
          "The leave calendar shows who's out; the leave report summarizes by employee and type. A block list prevents leave during blackout periods.",
      },
    ],
    note:
      "Seed defaults: one click creates the standard leave types and the Sri Lankan public holiday list — do this during setup instead of typing them in.",
  },
  {
    id: "payroll",
    title: "Step 5 · Run payroll",
    body: [
      "HRM → Payroll. A run is a monthly batch: draft it, review it, approve it, pay it.",
    ],
    steps: [
      {
        title: "Components & statutory settings",
        detail:
          "Define earnings and deductions (basic, allowances, EPF employee/employer, ETF, TDS) and set statutory rates once under Statutory settings.",
      },
      {
        title: "Create the run",
        detail:
          "Pick the period — the run pulls every active employee's salary structure, attendance, leave and overtime into draft payslips.",
      },
      {
        title: "Adjust the odd cases",
        detail:
          "Per-payslip adjustments for one-off items. Additional salary (mid-month incentives), arrears and salary revisions (increments with approve/reject) all flow in.",
      },
      {
        title: "Approve and pay",
        detail:
          "Approve the run, then mark it paid. Payslips become downloadable PDFs for employees (My payslips) and can be emailed in bulk.",
      },
      {
        title: "Statutory exports",
        detail:
          "EPF C-form, ETF return, half-yearly Form 2, gratuity provisioning — plus a bank transfer file and an accounting journal export for your chart.",
      },
    ],
    note:
      "Loans: create a loan against an employee and deductions run through payroll until it's cleared. Payslip PDFs are per-payslip; the run-level email sends them all.",
  },
  {
    id: "lifecycle",
    title: "Step 6 · Lifecycle events",
    body: ["Everything that changes an employee's standing, in order of occurrence:"],
    table: {
      head: ["Event", "Flow"],
      rows: [
        ["Probation", "Assign a probation period, then confirm or extend at the end"],
        ["Salary revision", "Propose new terms → approve or reject; history per employee"],
        ["Transfer / promotion", "Propose → approve/reject → apply; the record updates"],
        ["Appraisal", "Cycle opens → self rating → manager rating → finalize, with KRAs"],
        ["Training", "Courses and sessions; assign participants and record completion"],
        ["Separation", "Resignation/termination → clearance checklist (assets, documents, dues) → complete"],
        ["Full & final settlement", "Preview the dues → approve → pay; leave encashment folds in"],
      ],
    },
    list: [
      "Recruitment: job postings → applicants → stages → interviews → offers → convert to employee (the offer converter creates the employee record for you).",
      "Onboarding: templates with tasks assigned to a new hire; track completion per employee.",
      "Assets: assign laptops/phones to employees; the clearance check lists what they still hold.",
      "Letters: generate experience, confirmation and other letters from templates with designated signatories.",
    ],
  },
  {
    id: "reports",
    title: "Step 7 & reports",
    items: [
      {
        tag: "Reports",
        title: "HRM reports",
        detail: "Summary, attendance, payroll register and expiring documents.",
        href: "/tutorials/hrm",
      },
      {
        tag: "Accounting",
        title: "Payroll journal",
        detail: "Export a run's journal into the Account Center.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Access",
        title: "Roles for HR",
        detail: "Give HR view/edit rights without finance or sales keys.",
        href: "/tutorials/permissions",
      },
    ],
    faqs: [
      {
        q: "An employee's attendance didn't process from the biometric file.",
        a: "Check the device is registered and the raw logs arrived (raw-logs screen), then trigger the processing engine. USB dumps go through the upload path, Hikvision exports through their own ingest — using the wrong one silently imports nothing.",
      },
      {
        q: "The payroll run is missing someone.",
        a: "Only active employees with an assigned salary structure are pulled into the run. Check employment status and attach a structure, then recreate the run.",
      },
      {
        q: "Can an employee approve their own leave?",
        a: "Not through permissions alone — but keep approval rights with managers, and use the approval flow rather than direct edits so the audit trail holds.",
      },
      {
        q: "Do I need a user account for every employee?",
        a: "No — employees are records; users are logins. Create logins only for people who need to use CoDesk (or the employee self-service payslip view).",
      },
      {
        q: "Which rights do I need?",
        a: "Reads: employee-view or user-view. Writes: employee create/edit or user create/payroll actions. Full HR control is the HR_EDIT family — see the permissions tutorial.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 05",
        title: "Roles & permissions",
        detail: "HR view/edit rights without finance keys.",
        href: "/tutorials/permissions",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting",
        detail: "Where payroll journals land in the ledger.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail: "Bring employee records and leave balances across.",
        href: "/migration",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Attendance, payslip and login issues with fixes.",
        href: "/help",
      },
    ],
  },
];

export default function HrmTutorial() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Tutorials · 08 · HRM & payroll"
        title="Employees to payslips"
        metaLabel="Org → employee → attendance → leave → payroll → lifecycle"
        intro="The full employment lifecycle in one module: structure your org, hire into a master record, capture time from biometric devices or manually, run monthly payroll with EPF/ETF exports, and handle everything from probation to full & final settlement."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Back to start: products", href: "/tutorials/create-product" },
        ]}
        sections={sections}
        contactTitle="Setting up HR & payroll?"
        contactBody={
          <>
            We configure org structure, leave policies and statutory rates
            during onboarding — email{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a> or work
            through the <a href="/tutorials">tutorials</a> in order.
          </>
        }
      />
    </>
  );
}
