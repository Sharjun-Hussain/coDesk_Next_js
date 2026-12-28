"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "./Icons";
import { SITE } from "@/data/site";
import { whatsappLink } from "@/data/whatsapp";

export default function PartnerForm() {
  const [sentLink, setSentLink] = useState("");
  const [partnerType, setPartnerType] = useState("Referral Partner");

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const link = whatsappLink("Hi CoDesk, I would like to join the Partner Program.", [
      ["Name", data.get("name")],
      ["Company", data.get("company")],
      ["Phone", data.get("phone")],
      ["Email", data.get("email")],
      ["City", data.get("city")],
      ["Partner track", partnerType],
    ]);
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
  };

  if (sentLink) {
    return (
      <div className="partner-success" role="status">
        <span className="partner-success-icon" aria-hidden="true">
          <Check size={20} />
        </span>
        <h3>Press send in WhatsApp</h3>
        <p>
          Your <strong>{partnerType}</strong> application is ready in a WhatsApp
          message to {SITE.phoneDisplay}. We only receive it after you press send.
        </p>
        <p>
          <a href={sentLink} target="_blank" rel="noopener noreferrer">
            WhatsApp didn&apos;t open? Try again
          </a>
        </p>
        <p className="partner-success-alt">
          Prefer email?{" "}
          <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>
        </p>
      </div>
    );
  }

  return (
    <form className="partner-form" onSubmit={handleSubmit}>
      <div className="partner-form-grid">
        <label className="partner-field">
          <span>Your name</span>
          <input type="text" name="name" placeholder="Kavinda Perera" required />
        </label>

        <label className="partner-field">
          <span>Company / practice name</span>
          <input
            type="text"
            name="company"
            placeholder="Perera & Associates / Apex POS"
            required
          />
        </label>

        <label className="partner-field">
          <span>Work email</span>
          <input
            type="email"
            name="email"
            placeholder="you@company.lk"
            required
          />
        </label>

        <label className="partner-field">
          <span>WhatsApp / phone</span>
          <input
            type="tel"
            name="phone"
            placeholder="07X XXX XXXX"
            required
          />
        </label>

        <label className="partner-field">
          <span>City</span>
          <input type="text" name="city" placeholder="Colombo / Kandy / Galle" required />
        </label>

        <label className="partner-field">
          <span>Partner track</span>
          <select
            name="track"
            value={partnerType}
            onChange={(e) => setPartnerType(e.target.value)}
          >
            <option value="Referral Partner">
              Referral Partner (20% recurring)
            </option>
            <option value="Reseller & Implementation Partner">
              Reseller &amp; Implementation (25%–30% margin)
            </option>
          </select>
        </label>
      </div>

      <button type="submit" className="btn btn-acid btn-lg">
        Apply on WhatsApp
        <ArrowUpRight size={18} />
      </button>
    </form>
  );
}

