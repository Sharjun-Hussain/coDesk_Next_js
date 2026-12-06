"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "./Icons";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (event) => {
    event.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
  };

  return (
    <div className="newsletter">
      {sent ? (
        <p className="newsletter-success" role="status">
          <span className="newsletter-check">
            <Check size={13} />
          </span>
          You&apos;re on the list. First dispatch lands next Tuesday.
        </p>
      ) : (
        <form className="newsletter-form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="newsletter-email">
            Work email
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit" className="newsletter-submit" aria-label="Subscribe">
            <ArrowUpRight size={18} />
          </button>
        </form>
      )}
      <p className="newsletter-note">
        One useful email a month. No fluff, unsubscribe anytime.
      </p>
    </div>
  );
}
