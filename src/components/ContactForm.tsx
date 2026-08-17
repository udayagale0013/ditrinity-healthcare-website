"use client";

import { useState, type FormEvent } from "react";
import {
  healthcareAreaOptions,
  submitContactForm,
  validateContactForm,
  type ContactPayload,
} from "@/lib/contact-form";
import { cn } from "@/lib/cn";

const emptyForm: ContactPayload = {
  name: "",
  organization: "",
  email: "",
  phone: "",
  healthcareArea: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<ContactPayload>(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [successMode, setSuccessMode] = useState<"captured" | "submitted">(
    "captured",
  );

  function update<K extends keyof ContactPayload>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const validationError = validateContactForm(form);
    if (validationError) {
      setStatus("error");
      setError(validationError);
      return;
    }

    setStatus("loading");

    try {
      const result = await submitContactForm(form);
      setSuccessMode(result.mode);
      setStatus("success");
      setForm(emptyForm);
    } catch {
      setStatus("error");
      setError(
        "We could not submit your enquiry right now. Please try again shortly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-card border border-teal/30 bg-teal-light p-6 sm:p-8"
        role="status"
      >
        <h3 className="text-lg font-bold text-navy">Thank you</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-text">
          {successMode === "submitted"
            ? "Thank you. Your enquiry has been submitted. Our team will get back to you."
            : "Thank you. Your enquiry has been captured. Our team will get back to you."}
        </p>
        <button
          type="button"
          className="btn-secondary mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-lg border border-navy/10 bg-white px-3.5 py-2.5 text-[15px] text-text placeholder:text-text-muted/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
            Name <span className="text-primary">*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label
            htmlFor="organization"
            className="mb-1.5 block text-sm font-medium text-navy"
          >
            Organization <span className="text-primary">*</span>
          </label>
          <input
            id="organization"
            name="organization"
            autoComplete="organization"
            required
            value={form.organization}
            onChange={(e) => update("organization", e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
            Work email <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="healthcareArea"
          className="mb-1.5 block text-sm font-medium text-navy"
        >
          Healthcare area <span className="text-primary">*</span>
        </label>
        <select
          id="healthcareArea"
          name="healthcareArea"
          required
          value={form.healthcareArea}
          onChange={(e) => update("healthcareArea", e.target.value)}
          className={cn(fieldClass, "bg-white")}
        >
          <option value="">Select an area</option>
          {healthcareAreaOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
          Message <span className="text-primary">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={cn(fieldClass, "resize-y")}
        />
      </div>

      {status === "error" && error ? (
        <p className="text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn-primary w-full sm:w-auto"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Sending…" : "Request a Conversation"}
      </button>
    </form>
  );
}
