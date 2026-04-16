"use client";
import { useState } from "react";
import { siteConfig } from "@/lib/data";
const projectTypes = ["AI Solution", "Website Development", "Design & Creative", "Automation & Technical"];
const WEB3FORMS_ACCESS_KEY = "cd2e5d3c-c229-49b3-ab1c-48fade9ce252";
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, subject: `New Project Inquiry - ${projectType}`, from_name: siteConfig.name, name, email, projectType, message }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Something went wrong while sending your inquiry.");
      setStatus("success");
      setFeedback("Your inquiry has been sent successfully. Ashir Techs will receive it by email.");
      setName(""); setEmail(""); setProjectType(projectTypes[0]); setMessage("");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : `Submission failed. Please contact ${siteConfig.email} directly.`);
    }
  }
  return <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-card backdrop-blur md:p-8"><div className="space-y-2"><h2 className="font-heading text-3xl font-semibold text-white">Start your project</h2><p className="text-sm leading-7 text-slate-300">Share a few details and your inquiry will be sent directly to Ashir Techs by email.</p></div><form className="mt-8 grid gap-5" onSubmit={handleSubmit}><label className="grid gap-2"><span className="text-sm font-medium text-slate-200">Name</span><input required type="text" value={name} onChange={(event) => setName(event.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-highlight" placeholder="Your name" /></label><label className="grid gap-2"><span className="text-sm font-medium text-slate-200">Email</span><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-highlight" placeholder="you@company.com" /></label><label className="grid gap-2"><span className="text-sm font-medium text-slate-200">Project Type</span><select value={projectType} onChange={(event) => setProjectType(event.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-highlight">{projectTypes.map((item) => <option key={item} value={item}>{item}</option>)}</select></label><label className="grid gap-2"><span className="text-sm font-medium text-slate-200">Message</span><textarea required rows={6} value={message} onChange={(event) => setMessage(event.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-highlight" placeholder="Tell us about your project, goals, or timeline." /></label><button type="submit" disabled={status === "loading"} className="inline-flex justify-center rounded-full bg-highlight px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-[#7cc7ff]">{status === "loading" ? "Sending Inquiry..." : "Send Project Inquiry"}</button></form>{status !== "idle" ? <p className={`mt-4 text-sm ${status === "success" ? "text-emerald-300" : status === "error" ? "text-rose-300" : "text-slate-400"}`}>{feedback}</p> : <p className="mt-4 text-sm text-slate-400">Messages are delivered to {siteConfig.email}.</p>}</div>;
}
