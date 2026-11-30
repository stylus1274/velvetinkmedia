"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import SiteLink from "../components/SiteLink";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (
      command: "event",
      eventName: string,
      parameters: Record<string, string>,
    ) => void;
  }
}

type SubmissionState =
  | { type: "idle"; message: "" }
  | { type: "success" | "error"; message: string };

type LocalSeoLeadFormProps = {
  formSource: "below_hero" | "below_reviews";
  goalLabel?: string;
  goalPlaceholder?: string;
  submitLabel?: string;
};

export default function LocalSeoLeadForm({
  formSource,
  goalLabel = "What would you like to improve?",
  goalPlaceholder = "Tell us about your visibility, rankings, leads, or Google Business Profile.",
  submitLabel = "Request a Local SEO Review",
}: LocalSeoLeadFormProps) {
  const startedAt = useRef(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState>({
    type: "idle",
    message: "",
  });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setIsSubmitting(true);
    setSubmission({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: "",
          website: data.get("website"),
          service: "Local SEO",
          source: formSource,
          projectDetails: data.get("projectDetails"),
          companyWebsite: data.get("companyWebsite"),
          startedAt: startedAt.current,
        }),
      });

      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(
          result.message ||
            "We could not send your request. Please try again or email us directly.",
        );
      }

      form.reset();
      startedAt.current = Date.now();
      const trackingParameters = {
        form_name: "local_seo_inquiry",
        form_location: formSource,
        service: "local_seo",
      };
      if (window.gtag) {
        window.gtag("event", "generate_lead", trackingParameters);
      } else {
        window.dataLayer?.push({
          event: "generate_lead",
          ...trackingParameters,
        });
      }
      setSubmission({
        type: "success",
        message: "Thanks. Your request was sent successfully. We will be in touch soon.",
      });
    } catch (error) {
      setSubmission({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not send your request. Please try again or email us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="lse-lead-form" onSubmit={handleSubmit}>
      <div className="lse-lead-form-grid">
        <label>
          Your name
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Name"
            minLength={2}
            maxLength={100}
            required
          />
        </label>
        <label>
          Business email
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            maxLength={254}
            required
          />
        </label>
        <label className="lse-lead-form-wide">
          Website
          <input
            type="url"
            name="website"
            autoComplete="url"
            placeholder="https://"
            maxLength={500}
          />
        </label>
        <label className="lse-lead-form-wide">
          {goalLabel}
          <textarea
            name="projectDetails"
            rows={3}
            placeholder={goalPlaceholder}
            minLength={10}
            maxLength={5000}
            required
          />
        </label>
        <div className="lse-lead-form-honeypot" aria-hidden="true">
          <label>
            Leave this field empty
            <input type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      <div className="lse-lead-form-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : submitLabel}
        </button>
        <p>
          Your information stays private. Prefer email?{" "}
          <SiteLink href="mailto:hello@velvetinkmedia.com">hello@velvetinkmedia.com</SiteLink>
        </p>
      </div>
      {submission.type !== "idle" && (
        <p
          className={`lse-lead-form-status lse-lead-form-status-${submission.type}`}
          role={submission.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {submission.message}
        </p>
      )}
    </form>
  );
}
