"use client";

import { useState, FormEvent } from "react";

type Field = { id: string; label: string; type: string; placeholder: string; required: boolean; };

const fields: Field[] = [
  { id: "name", label: "Full Name", type: "text", placeholder: "Jane Smith", required: true },
  { id: "email", label: "Business Email", type: "email", placeholder: "jane@company.com", required: true },
  { id: "company", label: "Company / Organisation", type: "text", placeholder: "Acme Corp", required: false },
  { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210", required: false },
];

const interests = [
  "Enterprise Solutions",
  "SMB Growth Suite",
  "EdTech Platform",
  "AI & Analytics",
  "Cloud & DevOps",
  "Mobile & Web App",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [selected, setSelected] = useState<string[]>([]);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const toggle = (s: string) =>
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const handleChange = (id: string, val: string) =>
    setFormData((prev) => ({ ...prev, [id]: val }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selected.length) {
      alert("Please select at least one area of interest.");
      return;
    }
    setStatus("loading");
    // Simulate API — replace with Formspree / Resend / API route
    await new Promise<void>((res) => setTimeout(res, 1500));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="glass flex flex-col items-center justify-center gap-5 rounded-3xl p-10 text-center min-h-[520px]">
        <span className="text-6xl">🎉</span>
        <h2 className="font-display text-2xl font-bold text-slate-900">Message Received!</h2>
        <p className="text-slate-600">
          Thanks for reaching out. A member of the Orizo team will be in touch within
          one business day.
        </p>
        <button
          onClick={() => { setStatus("idle"); setSelected([]); setFormData({}); }}
          className="mt-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-2.5 text-sm font-semibold text-white"
          style={{ boxShadow: "0 4px 14px rgba(249,115,22,0.3)" }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass rounded-3xl p-8"
      aria-label="Contact Orizo Technologies"
      noValidate
    >
      <h2 className="font-display text-xl font-semibold text-slate-900">
        Tell us about your project
      </h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.id} className={f.id === "company" ? "sm:col-span-2" : ""}>
            <label htmlFor={f.id} className="mb-1.5 block text-xs font-semibold text-slate-700">
              {f.label} {f.required && <span className="text-orange-500">*</span>}
            </label>
            <input
              id={f.id}
              name={f.id}
              type={f.type}
              required={f.required}
              placeholder={f.placeholder}
              value={formData[f.id] ?? ""}
              onChange={(e) => handleChange(f.id, e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
            />
          </div>
        ))}
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2 text-xs font-semibold text-slate-700">
          Area of Interest <span className="text-orange-500">*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {interests.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggle(s)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                selected.includes(s)
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-slate-300 text-slate-600 hover:border-orange-400 hover:text-orange-600"
              }`}
              aria-pressed={selected.includes(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Project Brief
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Briefly describe what you're looking to build, your timeline, and any specific requirements..."
          value={formData["message"] ?? ""}
          onChange={(e) => handleChange("message", e.target.value)}
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-3 text-xs text-red-500">
          Something went wrong. Please fill all required fields and try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 py-3 font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
        style={{ boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}
      >
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>

      <p className="mt-3 text-center text-xs text-slate-500">
        We respond within 1 business day. No spam, ever.
      </p>
    </form>
  );
}
