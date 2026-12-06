"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "./Icons";
import { SITE } from "@/data/site";

export default function PartnerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [partnerType, setPartnerType] = useState("Referral Partner");

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="partner-success" role="status">
        <span className="partner-success-icon" aria-hidden="true">
          <Check size={20} />
        </span>
        <h3>Application received</h3>
        <p>
          Thank you for applying as a <strong>{partnerType}</strong>. Our
          Colombo partner team will reach out via WhatsApp or email within 1
          business day with partner rates and onboarding details.
        </p>
        <p className="partner-success-alt">
          Need immediate assistance? Email{" "}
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
            placeholder="+94 77 123 4567"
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
        Apply to Partner Program
        <ArrowUpRight size={18} />
      </button>
    </form>
  );
}

