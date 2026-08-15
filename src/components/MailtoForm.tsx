"use client";

import { FormEvent, useState } from "react";
import { SITE } from "@/lib/site";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "textarea" | "select";
  required?: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
};

export function MailtoForm({
  subjectPrefix,
  fields,
  submitLabel = "Send",
  note,
}: {
  subjectPrefix: string;
  fields: Field[];
  submitLabel?: string;
  note?: string;
}) {
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const lines: string[] = [];
    for (const field of fields) {
      const value = String(data.get(field.name) ?? "").trim();
      if (field.required && !value) {
        setStatus(`Please fill in ${field.label}.`);
        return;
      }
      lines.push(`${field.label}: ${value || "(blank)"}`);
    }
    const subject = encodeURIComponent(subjectPrefix);
    const body = encodeURIComponent(lines.join("\n"));
    setStatus("Opening your email app…");
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="mailto-form" onSubmit={onSubmit} noValidate>
      {fields.map((field) => (
        <label key={field.name} className="form-field">
          <span>
            {field.label}
            {field.required ? " *" : ""}
          </span>
          {field.type === "textarea" ? (
            <textarea
              name={field.name}
              rows={4}
              placeholder={field.placeholder}
              required={field.required}
            />
          ) : field.type === "select" ? (
            <select name={field.name} required={field.required} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              name={field.name}
              type={field.type ?? "text"}
              placeholder={field.placeholder}
              required={field.required}
            />
          )}
        </label>
      ))}
      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>
      <p className="form-note">
        {note ??
          `Submitting opens an email to ${SITE.email}. No data is stored on this website.`}
      </p>
      {status ? <p className="form-status" role="status">{status}</p> : null}
    </form>
  );
}
