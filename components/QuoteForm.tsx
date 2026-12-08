"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { whatsappLink } from "@/data/company";

/**
 * Static-site friendly quotation form: no server needed.
 * On submit it opens WhatsApp with all the details pre-filled.
 */
export default function QuoteForm() {
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const service = String(data.get("service") ?? "");
    const location = String(data.get("location") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !/^[0-9+\s-]{10,15}$/.test(phone)) {
      setError("Please enter your name and a valid phone number.");
      return;
    }
    setError("");

    const text = [
      "*New Quotation Request*",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      location && `Location: ${location}`,
      message && `Details: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          Your Name *
          <input name="name" type="text" autoComplete="name" required placeholder="e.g. Ramesh Kumar" />
        </label>
        <label>
          Phone Number *
          <input name="phone" type="tel" autoComplete="tel" required placeholder="e.g. 98765 43210" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Service Needed
          <select name="service" defaultValue={services[0].name}>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label>
          Site Location
          <input name="location" type="text" placeholder="e.g. Saravanampatti, Coimbatore" />
        </label>
      </div>
      <label>
        Work Details
        <textarea name="message" rows={4} placeholder="Size, material, design idea, timeline…" />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn--whatsapp">
        Send Quotation Request on WhatsApp
      </button>
    </form>
  );
}
