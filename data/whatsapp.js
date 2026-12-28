import { SITE } from "./site";

/**
 * Builds a wa.me link to the CoDesk sales number with a pre-filled message.
 * Rows are [label, value] pairs; empty values are left out.
 */
export function whatsappLink(heading, rows = []) {
  const number = SITE.phone.replace(/\D/g, "");
  const lines = rows
    .map(([label, value]) => [label, String(value ?? "").trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  const text = [heading, ...(lines.length ? ["", ...lines] : [])].join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
