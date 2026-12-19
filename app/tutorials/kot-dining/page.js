import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Dining, KOT & kitchen display",
  description:
    "Run a restaurant in CoDesk: dining areas and tables, sending kitchen order tickets, the kitchen display workflow (pending → preparing → ready → served), waiter app, modifiers and table settlement.",
  alternates: { canonical: "/tutorials/kot-dining" },
};


const sections = [
  {
    id: "prereq",
    title: "Before anything: be a restaurant",
    body: [
      "The dining flow only exists when your organization's business type is restaurant. That switches the POS into the restaurant page (tables, dining areas, KOT sending) and unlocks the kitchen and waiter screens. On a retail organization these screens don't apply.",
    ],
    items: [
      {
        tag: "Business type",
        title: "Restaurant",
        detail:
          "Settings → Business → Commercial Environment. Changing it to Restaurant takes effect immediately — no rebuild, no support ticket. An Organization Admin does this; cashier and floor accounts can't change it.",
      },
      {
        tag: "Screens",
        title: "Dining · Kitchen · Waiter",
        detail:
          "Three separate pages: the floor plan (dining), the KOT board (kitchen), the mobile order pad (waiter).",
      },
      {
        tag: "Permissions",
        title: "Sale rights + shift",
        detail:
          "Billing rights to create table sales and KOTs; the same sale rights drive the kitchen statuses.",
      },
    ],
  },
  {
    id: "setup",
    title: "Step 1 · Set up areas & tables",
    body: ["Sidebar → Dining. The floor plan is built once and then just… used."],
    steps: [
      {
        title: "Create dining areas",
        detail:
          "Indoor, Outdoor, Takeaway counter, Bar — areas group tables the way your floor actually works and how reports slice sales.",
      },
      {
        title: "Add tables to areas",
        detail:
          "Table name/number and capacity per table. Table names appear on the POS table picker, KOTs and receipts — use what the staff says out loud ('Table 7', 'T7').",
      },
      {
        title: "Test the flow end to end",
        detail:
          "Open the POS → pick a table → add dishes → send to kitchen → watch it appear on the kitchen screen. Fix naming now, not during Friday dinner.",
      },
    ],
    note:
      "Tables are referenced by every KOT and table sale — renaming later means old tickets show old names. Get the numbering scheme right at setup.",
  },
  {
    id: "order",
    title: "Step 2 · Take the order & send the KOT",
    body: [
      "Restaurant POS → tap a table → build the order → send to kitchen. The KOT (kitchen order ticket) is the document that bridges front of house and the pass.",
    ],
    steps: [
      {
        title: "Select the table",
        detail:
          "The table selection dialog shows areas and occupancy. Picking the table attaches the sale to it — everything ordered lands on that table's ticket.",
      },
      {
        title: "Add dishes and modifiers",
        detail:
          "Modifier groups attach to dishes: 'no onion', 'extra spicy', 'well done'. Modifiers ride on the KOT line so the kitchen sees them — this is why they're not just cart text.",
      },
      {
        title: "Send to kitchen",
        detail:
          "The sale's KOT status moves to sent_to_kitchen. The ticket appears on the kitchen display instantly; the table shows as occupied.",
      },
      {
        title: "Add items to an open table",
        detail:
          "Return to the same table any time — append more dishes and re-send. The ticket grows; the kitchen sees the delta.",
      },
    ],
    note:
      "Sending a KOT does not take payment. The table sale stays open (paid on settle) — revenue posts when you settle, not when the kitchen starts cooking.",
  },
  {
    id: "kitchen",
    title: "Step 3 · The kitchen display (KDS)",
    body: [
      "Sidebar → Kitchen. This is the board the kitchen works from — tickets in, statuses out. Two status tracks run in parallel:",
    ],
    table: {
      head: ["Level", "Statuses", "Advanced by"],
      rows: [
        ["Whole ticket (KOT)", "sent_to_kitchen → preparing → ready → served", "Kitchen staff tapping the ticket (or auto when items promote)"],
        ["Individual dish (item)", "pending → preparing → ready → served", "Per-item taps — the grill can be ready while the fryer still works"],
      ],
    },
    list: [
      "Moving a ticket to 'preparing' promotes all its pending items to preparing in one tap.",
      "Marking the last pending item 'ready' automatically promotes the whole ticket to ready.",
      "Status transitions are enforced in order — you can't jump pending → served; the board rejects it with the exact allowed move.",
      "Legacy retail sales without KOTs never appear on this board.",
      "Kitchen sound toggle: audible alert when new tickets land (volume adjustable on the screen).",
    ],
    note:
      "The kitchen display is a screen, not a printer — physical KOT printing isn't part of this flow. If your kitchen works on paper, run a screen at the pass or ask support about printer options for your setup.",
  },
  {
    id: "waiter",
    title: "Step 4 · Waiter app & service flow",
    body: [
      "The waiter screen (mobile-friendly) lets floor staff take orders at the table without hogging the main POS: pick table → add dishes with modifiers → send. The ticket lands on the kitchen display exactly as it would from the counter.",
    ],
    list: [
      "Waiter orders and counter orders share the same tables, tickets and settlement — no reconciliation between two systems.",
      "Bill splitting across the table's orders happens at settle time.",
      "The customer display screen shows the running order to the table if enabled in POS settings.",
    ],
  },
  {
    id: "settle",
    title: "Step 5 · Serve & settle the table",
    body: ["The loop closes when the table pays."],
    steps: [
      {
        title: "Mark dishes served",
        detail:
          "Kitchen marks ready → service marks served. A served ticket is the kitchen's signal that the table's food is all out.",
      },
      {
        title: "Settle the table",
        detail:
          "From the dining view or the table's sale: take payment (cash/card/split — the usual tender methods), print the restaurant receipt. The sale leaves 'open table' state.",
      },
      {
        title: "After settlement",
        detail:
          "Stock deducted, revenue and COGS posted to accounting, the shift totals update — exactly like a counter sale. Table becomes free for the next guests.",
      },
    ],
    note:
      "Never delete an open table sale to 'free the table' — settle it (even zero-value with a remark if it's a no-charge order). Deleting breaks the kitchen ticket history and the stock movements already made.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "I don't see Dining or Kitchen in my sidebar.",
        a: "Your organization's business type isn't restaurant. An Organization Admin sets it under Settings → Business → Commercial Environment, and it takes effect immediately: the restaurant POS page, dining and kitchen screens appear. If that select is missing or disabled for you, you don't have the settings:business:update right — ask an administrator.",
      },
      {
        q: "Can a ticket go backwards (ready → preparing)?",
        a: "No — statuses only move forward through the defined transitions. If a dish is actually remade, that's a new item on the ticket, not a status rollback.",
      },
      {
        q: "Two tables, one ticket?",
        a: "Not supported — one table sale per table. Split groups into separate table selections; settle each.",
      },
      {
        q: "Where do modifiers come from?",
        a: "Modifier groups are configured in the modifiers screen and attached to dishes. They print on the KOT line and the receipt — see the sales & POS settings tutorial.",
      },
      {
        q: "Do KOT statuses affect stock?",
        a: "Only when items are actually deducted — sending to kitchen records intent; stock and accounting finalize at settlement. Check the sale's status if numbers look early.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial B2",
        title: "POS layouts & terminal setup",
        detail: "The restaurant page and hardware tabs behind this flow.",
        href: "/tutorials/pos-layouts",
      },
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail: "Shifts, payments and returns — shared with the counter.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting",
        detail: "Where a settled table's revenue and COGS post.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Receipts, printers and counter issues.",
        href: "/help",
      },
    ],
  },
];

export default function KotDiningTutorial() {
  return (
    <>
            <TutorialPage slug="kot-dining" name="Dining, KOT & kitchen display"
        eyebrow="Tutorials · B8 · Sales & POS"
        title="Dining, KOT & kitchen display"
        metaLabel="Floor plan → table order → kitchen ticket → serve → settle"
        intro="The restaurant loop in CoDesk: build the floor plan, take table orders with modifiers, push kitchen order tickets to the display board, work the pending → preparing → ready → served flow, and settle the table so stock and accounting close the loop."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: POS layouts", href: "/tutorials/pos-layouts" },
        ]}
        sections={sections}
        contactTitle="Opening a restaurant outlet?"
        contactBody={
          <>
            We set up dining areas, KOT flow and restaurant receipts during
            onboarding — email{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
          </>
        }
      />
    </>
  );
}
