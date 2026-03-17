"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import {
  buildWhatsAppUrl,
  business,
  defaultWhatsAppMessage,
  serviceOptions,
} from "@/lib/site";

type FormState = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  service: serviceOptions[0],
  message: "",
};

const inputClasses =
  "w-full rounded-2xl border border-border-soft bg-white px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/10";

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    setFormState((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      `Hello Chinese Laundry, my name is ${formState.name}.`,
      `Phone number: ${formState.phone}.`,
      `Service needed: ${formState.service}.`,
      formState.message
        ? `Details: ${formState.message}`
        : defaultWhatsAppMessage,
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");

    setStatusMessage(
      "WhatsApp opened with your enquiry. If a new tab did not appear, use the direct WhatsApp button below.",
    );
    setFormState(initialState);
  };

  return (
    <div className="rounded-[2rem] border border-border-soft bg-white p-6 shadow-card sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-text-muted">
        Send an Enquiry
      </p>
      <h3 className="mt-4 font-heading text-3xl font-semibold text-foreground">
        Tell us what you need cleaned.
      </h3>
      <p className="mt-3 text-sm leading-7 text-text-muted sm:text-base">
        Fill in your details and we will prepare your message for WhatsApp so
        you can reach us quickly from any device.
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-foreground">Full Name</span>
            <input
              className={inputClasses}
              type="text"
              name="name"
              value={formState.name}
              onChange={handleChange}
              autoComplete="name"
              placeholder="Your name"
              required
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-foreground">
              Phone Number
            </span>
            <input
              className={inputClasses}
              type="tel"
              name="phone"
              value={formState.phone}
              onChange={handleChange}
              autoComplete="tel"
              placeholder="0803 000 0000"
              required
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm font-medium text-foreground">
            Service Needed
          </span>
          <select
            className={inputClasses}
            name="service"
            value={formState.service}
            onChange={handleChange}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-foreground">
            Additional Details
          </span>
          <textarea
            className={`${inputClasses} min-h-32 resize-y`}
            name="message"
            value={formState.message}
            onChange={handleChange}
            placeholder="Tell us about the items or the help you need."
          />
        </label>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <MessageCircle className="h-4 w-4" />
          Send via WhatsApp
        </button>
      </form>

      <p aria-live="polite" className="mt-4 text-sm text-text-muted">
        {statusMessage}
      </p>

      <div className="mt-8 rounded-[1.5rem] border border-border-soft bg-surface-muted p-5">
        <p className="text-sm leading-7 text-text-muted">
          Prefer a direct call? We are available Monday to Saturday from
          8:00 AM to 7:00 PM.
        </p>
        <a
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-brand-strong"
          href={business.phoneHref}
        >
          <PhoneCall className="h-4 w-4" />
          Call {business.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
