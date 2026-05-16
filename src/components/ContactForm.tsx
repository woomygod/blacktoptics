"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";

const interests = [
  "Architectural Lighting",
  "Horticulture Grow Lights",
  "OEM / ODM Program",
  "Distribution Partnership",
  "Technical Question",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [interest, setInterest] = useState(interests[0]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Static demo — replace with real endpoint
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-brand-green/30 bg-brand-green/10 text-brand-green">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight">
          Inquiry received.
        </h3>
        <p className="mt-3 text-sm text-bone-muted max-w-sm mx-auto leading-relaxed">
          A Black Optics sales engineer will reply within 24 hours, usually
          much sooner. Check your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-accent-400 mb-3">
          I&apos;m interested in
        </div>
        <div className="flex flex-wrap gap-2">
          {interests.map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => setInterest(i)}
              className={`text-xs px-3 py-1.5 rounded-sm border transition ${
                interest === i
                  ? "border-accent bg-accent/15 text-white"
                  : "border-white/10 text-bone-muted hover:border-white/30 hover:text-white"
              }`}
            >
              {i}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name" name="name" type="text" required />
        <Field label="Company" name="company" type="text" required />
        <Field label="Work email" name="email" type="email" required />
        <Field label="Phone (optional)" name="phone" type="tel" />
      </div>

      <Field label="Country" name="country" type="text" required />

      <div>
        <label className="block text-[11px] uppercase tracking-[0.18em] text-bone-muted mb-2">
          Project details
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Quantity, target spec, timeline, certification requirements…"
          className="w-full rounded-sm border border-white/10 bg-ink-900 px-4 py-3 text-sm placeholder:text-bone-muted/60 focus:outline-none focus:border-accent transition"
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-accent-400 transition glow-red"
      >
        Send Inquiry
        <Send className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>

      <p className="text-[11px] text-bone-muted/70 text-center">
        We respect your privacy. Inquiries are routed only to the regional
        engineer assigned to your country.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.18em] text-bone-muted mb-2">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-sm border border-white/10 bg-ink-900 px-4 py-3 text-sm placeholder:text-bone-muted/60 focus:outline-none focus:border-accent transition"
      />
    </div>
  );
}
