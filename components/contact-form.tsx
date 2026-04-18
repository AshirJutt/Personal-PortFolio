"use client";

import { useState } from "react";
import { budgetRanges, siteConfig, timelineOptions } from "@/lib/data";

const projectTypes = [
  "AI Systems & Automation",
  "Full-Stack Web Application",
  "SaaS Development",
  "CRM & Workflow Automation",
  "API Integration",
];

const WEB3FORMS_ACCESS_KEY = "7afeab45-3bbf-48e0-bd93-916a4a536363";

type FormSnapshot = {
  name: string;
  email: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  message: string;
};

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [budgetRange, setBudgetRange] = useState(budgetRanges[1]);
  const [timeline, setTimeline] = useState(timelineOptions[1]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function restoreForm(snapshot: FormSnapshot) {
    setName(snapshot.name);
    setEmail(snapshot.email);
    setProjectType(snapshot.projectType);
    setBudgetRange(snapshot.budgetRange);
    setTimeline(snapshot.timeline);
    setMessage(snapshot.message);
  }

  function clearForm() {
    setName("");
    setEmail("");
    setProjectType(projectTypes[0]);
    setBudgetRange(budgetRanges[1]);
    setTimeline(timelineOptions[1]);
    setMessage("");
  }

  async function submitInquiry() {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and message first.");
      return;
    }

    const snapshot: FormSnapshot = {
      name,
      email,
      projectType,
      budgetRange,
      timeline,
      message,
    };

    setStatus("loading");
    setFeedback("Sending your inquiry now...");
    clearForm();

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Project Inquiry - " + snapshot.projectType,
          from_name: snapshot.name,
          replyto: snapshot.email,
          botcheck: false,
          name: snapshot.name,
          email: snapshot.email,
          projectType: snapshot.projectType,
          budgetRange: snapshot.budgetRange,
          timeline: snapshot.timeline,
          message: snapshot.message,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
        body?: { message?: string };
      };

      const errorMessage = result.message || result.body?.message || "Something went wrong while sending your inquiry.";

      if (!response.ok || result.success !== true) {
        throw new Error(errorMessage);
      }

      setStatus("success");
      setFeedback("Project inquiry sent successfully.");
    } catch (error) {
      restoreForm(snapshot);
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Submission failed. Please contact " + siteConfig.email + " directly.");
    }
  }

  const statusClassName =
    status === "success"
      ? "border border-emerald-400/25 bg-emerald-400/12 text-emerald-200"
      : status === "error"
        ? "border border-rose-400/25 bg-rose-400/12 text-rose-200"
        : status === "loading"
          ? "border border-highlight/25 bg-highlight/12 text-slate-100"
          : "border border-white/10 bg-slate-950/50 text-slate-400";

  return (
    <div className="min-w-0 rounded-[32px] border border-white/10 bg-slate-950/65 p-5 shadow-card sm:p-6 md:p-8">
      <div className="space-y-2">
        <h2 className="font-heading text-3xl font-semibold text-white">Start your project</h2>
        <p className="text-sm leading-7 text-slate-300">
          Share the business problem, your timeline, and the kind of outcome you want. {siteConfig.responseTime}.
        </p>
      </div>

      <form className="mt-8 grid gap-5" onSubmit={(event) => event.preventDefault()} noValidate>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-200">Name</span>
          <input
            required
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition-colors focus:border-highlight"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-200">Email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition-colors focus:border-highlight"
            placeholder="you@company.com"
          />
        </label>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">Project Type</span>
            <select
              value={projectType}
              onChange={(event) => setProjectType(event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition-colors focus:border-highlight"
            >
              {projectTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">Budget Range</span>
            <select
              value={budgetRange}
              onChange={(event) => setBudgetRange(event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition-colors focus:border-highlight"
            >
              {budgetRanges.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-200">Timeline</span>
          <select
            value={timeline}
            onChange={(event) => setTimeline(event.target.value)}
            className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition-colors focus:border-highlight"
          >
            {timelineOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-200">Message</span>
          <textarea
            required
            rows={6}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition-colors focus:border-highlight"
            placeholder="Tell me what you want to build, what is not working now, and what success should look like."
          />
        </label>

        <div className="grid gap-3">
          <button
            type="button"
            onClick={submitInquiry}
            disabled={status === "loading"}
            className="inline-flex w-full justify-center rounded-full bg-highlight px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-[#7cc7ff] disabled:cursor-not-allowed disabled:opacity-80 sm:w-auto"
          >
            {status === "loading" ? "Sending Inquiry..." : "Send Project Inquiry"}
          </button>

          <div aria-live="polite" className={`min-h-[56px] break-words rounded-2xl px-4 py-3 text-sm leading-6 ${statusClassName}`}>
            {status === "success"
              ? feedback
              : status === "error"
                ? feedback
                : status === "loading"
                  ? feedback
                  : `Messages are delivered to ${siteConfig.email}.`}
          </div>
        </div>
      </form>
    </div>
  );
}
