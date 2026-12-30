/**
 * Saves demo and trial requests as leads in our own CoDesk CRM.
 *
 * LEAD_FORM_URL is the capture link of the form "Website demo form"
 * (CRM > Leads > Web forms). It is public by design: it can only add leads.
 * The form there needs five fields with exactly these keys, none of them
 * required except name and phone: name, company, phone, email, message.
 * While the link is empty nothing is saved and WhatsApp works as before.
 */
export const LEAD_FORM_URL = process.env.NEXT_PUBLIC_LEAD_FORM_URL || "";

/** 077 123 4567 -> +94771234567, the way the CRM stores numbers. */
const internationalPhone = (phone) => {
  const digits = phone.replace(/\D/g, "");
  return /^0\d{9}$/.test(digits) ? `+94${digits.slice(1)}` : phone.trim();
};

/** Resolves to true once the CRM has the lead. Never throws. */
export async function saveLead({ name, company, phone, email }, message) {
  if (!LEAD_FORM_URL) return false;
  try {
    const response = await fetch(LEAD_FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" }, // no preflight, as the CRM expects
      body: JSON.stringify({ name, company, phone: internationalPhone(phone), email, message }),
      keepalive: true, // finishes even if WhatsApp takes over the page
    });
    return response.ok;
  } catch {
    return false;
  }
}
