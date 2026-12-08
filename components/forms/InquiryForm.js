"use client";

import { useState, useRef } from "react";
import Script from "next/script";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import settings from "@/data/settings.json";
import services from "@/data/services.json";
import { formatWhatsappHref } from "@/utils/format";

export default function InquiryForm({
  mode = "booking",
  defaultService = "Wedding Photography",
  title,
  subtitle,
}) {
  const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";
  const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
  const lastSubmitRef = useRef(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService,
    eventDate: "",
    city: "Haridwar",
    message: "",
    website_url: "", // Honeypot trap
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");

  function validate() {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!/^[+\d\s()-]{8,18}$/.test(formData.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (mode !== "quick" && !formData.message.trim()) {
      nextErrors.message = "Share a few details about your event or vision.";
    }
    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Honeypot bot check
    if (formData.website_url.trim() !== "") {
      setStatus("success");
      setStatusMessage("Thank you! Your inquiry has been recorded.");
      return;
    }

    // Simple client-side rate limiting (15s cooldown)
    const now = Date.now();
    if (now - lastSubmitRef.current < 15000 && status === "success") {
      setStatus("error");
      setStatusMessage("Please wait a moment before sending another request.");
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setStatusMessage("");

    try {
      if (formEndpoint) {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            ...formData,
            formMode: mode,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Submission failed");
      } else {
        // Static-host graceful simulation delay
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      lastSubmitRef.current = Date.now();
      setStatus("success");
      setStatusMessage(
        "Thank you! Your inquiry has been received. Karan's studio coordinator will reply within 4 business hours."
      );
    } catch {
      setStatus("error");
      setStatusMessage(
        "We could not deliver your form automatically. Please message us directly on WhatsApp or call " +
          settings.contact.phoneDisplay +
          "."
      );
    }
  }

  const heading =
    title ||
    (mode === "booking"
      ? "Book a Shoot & Check Date Availability"
      : mode === "quick"
        ? "Quick Availability Check"
        : "Send Us a Message");

  const whatsappQuickUrl = formatWhatsappHref(
    settings.contact.whatsapp,
    `Hi Karan Studios, I'm ${formData.name || "interested"} looking for ${formData.service} in ${formData.city}${formData.eventDate ? ` on ${formData.eventDate}` : ""}.`
  );

  return (
    <div className="rounded-2xl border border-border-warm bg-white p-6 shadow-sm sm:p-8">
      {turnstileKey && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      )}

      <div className="mb-6">
        <h3 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{heading}</h3>
        {subtitle && <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>}
      </div>

      {status === "success" ? (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">Inquiry Received</p>
              <p className="mt-1 text-sm leading-relaxed">{statusMessage}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={whatsappQuickUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900"
                >
                  Fast-Track on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFormData((prev) => ({ ...prev, message: "" }));
                  }}
                  className="text-xs font-medium text-emerald-800 underline cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Honeypot field for spam bots */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor={`website-url-${mode}`}>Leave this blank</label>
            <input
              id={`website-url-${mode}`}
              name="website_url"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website_url}
              onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`name-${mode}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Full Name *
              </label>
              <input
                id={`name-${mode}`}
                type="text"
                required
                placeholder="e.g., Ananya Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl border border-border-warm bg-cream/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:bg-white focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor={`phone-${mode}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Phone / WhatsApp *
              </label>
              <input
                id={`phone-${mode}`}
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full rounded-xl border border-border-warm bg-cream/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:bg-white focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`email-${mode}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Email Address *
              </label>
              <input
                id={`email-${mode}`}
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-xl border border-border-warm bg-cream/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:bg-white focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor={`service-${mode}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Photography Service
              </label>
              <select
                id={`service-${mode}`}
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full rounded-xl border border-border-warm bg-cream/50 px-4 py-2.5 text-sm text-ink focus:border-gold focus:bg-white focus:outline-none"
              >
                {services.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {mode !== "quick" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`date-${mode}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Preferred Event Date
                </label>
                <input
                  id={`date-${mode}`}
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full rounded-xl border border-border-warm bg-cream/50 px-4 py-2.5 text-sm text-ink focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor={`city-${mode}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Event City / Venue
                </label>
                <input
                  id={`city-${mode}`}
                  type="text"
                  placeholder="Haridwar, Rishikesh, Dehradun..."
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full rounded-xl border border-border-warm bg-cream/50 px-4 py-2.5 text-sm text-ink focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor={`message-${mode}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {mode === "quick" ? "Event Date & Notes" : "Tell Us About Your Celebration *"}
            </label>
            <textarea
              id={`message-${mode}`}
              rows={mode === "quick" ? 2 : 4}
              placeholder="Share guest count, ceremonies, venue name, or questions..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full rounded-xl border border-border-warm bg-cream/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:bg-white focus:outline-none"
            />
            {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
          </div>

          {turnstileKey && (
            <div className="cf-turnstile" data-sitekey={turnstileKey} data-theme="light" />
          )}

          {status === "error" && (
            <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" variant="primary" disabled={status === "submitting"}>
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === "submitting" ? "Sending Inquiry..." : "Check Availability & Get Quote"}
            </Button>
            <p className="text-xs text-ink-muted">Protected against spam · Replies within 4 hours</p>
          </div>
        </form>
      )}
    </div>
  );
}
