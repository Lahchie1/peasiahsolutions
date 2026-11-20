"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  AlertOctagon,
  Send,
  CheckCircle2,
  Clock,
  Building,
  Layers,
  Zap,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export default function ContactPage() {
  const [division, setDivision] = useState<"visibility" | "power">("visibility");
  const [formData, setFormData] = useState({
    fullName: "",
    contactPhone: "",
    email: "",
    companyCity: "",
    budgetTier: "core-visibility",
    projectBrief: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const handleDivisionChange = (div: "visibility" | "power") => {
    setDivision(div);
    setFormData((prev) => ({
      ...prev,
      budgetTier: div === "visibility" ? "core-visibility" : "power-hardware-low",
    }));
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Peasiah Specification Brief:\n- Name: ${formData.fullName || "Client"}\n- Division: ${division.toUpperCase()} SOLUTIONS\n- Company/City: ${formData.companyCity || "N/A"}\n- Target Budget/Scale: ${formData.budgetTier}\n- Requirements: ${formData.projectBrief || "General enquiry"}`
    );
    window.open(`https://wa.me/2348066726631?text=${text}`, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: division,
          ...formData,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
      } else {
        setErrorMsg(data.error || "Failed to submit. Please try again or use WhatsApp.");
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again or reach out directly on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col">
      {/* Top Telemetry Header Ribbon */}
      <section className="w-full bg-[#16181B] text-zinc-300 py-2.5 px-4 sm:px-6 lg:px-8 border-b border-[#25282C] text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="text-white font-bold uppercase tracking-wider">
              INSTITUTIONAL DIRECT ENGAGEMENT — LAGOS HQ &amp; DISPATCH
            </span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>DIRECT HUMAN DESK: ACTIVE</span>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span className="text-emerald-400 font-semibold">2–4 HOUR SLA</span>
          </div>
        </div>
      </section>

      {/* Hero Header Area */}
      <section className="w-full bg-white border-b border-brand-border py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-primary font-bold mb-2">
            <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
            <span>CONTACT &amp; BRIEF SUBMISSION</span>
          </div>
          <h1 className="font-headline text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-brand-text leading-tight">
            Get in Touch With Engineering &amp; Dispatch
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 mt-2 max-w-3xl leading-relaxed">
            Have a project in mind or need hardware quotes? Reach our team directly via
            WhatsApp for rapid triage or submit your formal specification brief below.
          </p>
        </div>
      </section>

      {/* Main 2-Column Split Workspace */}
      <section className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Direct Desks & Telemetry Footprint (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* SLA Header Card */}
              <div className="bg-white p-6 border border-brand-border rounded-sm shadow-subtle">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="font-mono text-xs uppercase tracking-wider font-bold text-zinc-900">
                      Instant Priority Escalation
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase font-bold text-brand-primary bg-brand-primary-pale px-2 py-0.5 rounded">
                    2–4 HOUR SLA
                  </span>
                </div>
                <p className="text-xs text-zinc-600 pt-3 leading-relaxed">
                  Direct technical routing. Inquiries route straight to principal solutions
                  engineers and procurement dispatch officers in Lagos.
                </p>
              </div>

              {/* Channel 1: WhatsApp Visibility Desk */}
              <div className="bg-white p-6 border border-brand-border rounded-sm shadow-subtle hover:border-brand-primary transition-colors">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold text-brand-primary tracking-wider block mb-1">
                      BRAND &amp; WEB ARCHITECTURE (PRIMARY)
                    </span>
                    <h2 className="font-headline text-lg uppercase font-bold text-brand-text">
                      WhatsApp Visibility Desk
                    </h2>
                  </div>
                  <div className="w-9 h-9 rounded bg-brand-primary-pale text-brand-primary flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                  Fast-track onboarding for corporate visual identity, executive web
                  applications, and institutional brand presence. Minimum engagement ₦120,000.
                </p>
                <a
                  href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20am%20requesting%20a%20consultation%20for%20Corporate%20Brand%20Visibility."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 rounded-sm transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Open Visibility Desk (08066726631)</span>
                </a>
              </div>

              {/* Channel 2: WhatsApp Hardware Desk */}
              <div className="bg-white p-6 border border-brand-border rounded-sm shadow-subtle hover:border-zinc-500 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold text-zinc-600 tracking-wider block mb-1">
                      POWER INFRASTRUCTURE (SECONDARY)
                    </span>
                    <h2 className="font-headline text-lg uppercase font-bold text-brand-text">
                      WhatsApp Hardware Desk
                    </h2>
                  </div>
                  <div className="w-9 h-9 rounded bg-zinc-100 text-zinc-800 flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                </div>

                {/* Scope Alert Notice */}
                <div className="bg-red-50 border-l-4 border-red-700 p-2.5 rounded-sm text-[11px] text-red-950 mb-3">
                  <span className="font-mono font-bold uppercase block text-red-900">
                    CRITICAL SERVICE BOUNDARY:
                  </span>
                  <span>Supply &amp; crated shipping only. No on-site installation.</span>
                </div>

                <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                  Request immediate OEM spec sheets, commercial bulk tariffs, and interstate
                  haulage turnaround schedules for all 36 states.
                </p>

                <a
                  href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Power%20Desk,%20I%20am%20requesting%20a%20quote%20for%20supply-only%20hardware%20components."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-zinc-800 hover:bg-black text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 rounded-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Open Hardware Desk (08066726631)</span>
                </a>
              </div>

              {/* Direct Phone & Email Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 border border-brand-border rounded-sm">
                  <span className="text-[10px] font-mono uppercase text-zinc-400 font-bold block mb-1">
                    TELEPHONE &amp; WHATSAPP
                  </span>
                  <a
                    href="tel:08066726631"
                    className="font-headline text-base font-bold text-brand-text hover:text-brand-primary transition-colors block"
                  >
                    08066726631
                  </a>
                  <span className="text-xs font-mono text-zinc-500">
                    +234 806 672 6631
                  </span>
                </div>

                <div className="bg-white p-4 border border-brand-border rounded-sm">
                  <span className="text-[10px] font-mono uppercase text-zinc-400 font-bold block mb-1">
                    EXECUTIVE BRIEFS
                  </span>
                  <a
                    href="mailto:info@peasiahsolutions.com.ng"
                    className="text-xs font-mono font-bold text-brand-primary hover:underline block truncate"
                  >
                    info@peasiahsolutions.com.ng
                  </a>
                  <span className="text-[11px] font-mono text-zinc-500 block mt-0.5">
                    Official RFPs &amp; Quotes
                  </span>
                </div>
              </div>

              {/* Logistical Compliance */}
              <div className="bg-white p-6 border border-brand-border rounded-sm shadow-subtle space-y-3 text-xs font-mono">
                <span className="text-[11px] uppercase tracking-wider text-zinc-900 font-bold block">
                  LOGISTICAL &amp; OPERATIONAL COMPLIANCE
                </span>
                <div className="flex items-start gap-2.5 text-zinc-600">
                  <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                  <span>Nationwide Freight covering all 36 states and Abuja FCT.</span>
                </div>
                <div className="flex items-start gap-2.5 text-zinc-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Standard OEM warranty and bench check on all Tier-1 cells.</span>
                </div>
                <div className="flex items-start gap-2.5 text-zinc-600">
                  <Clock className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span>Active Hours: Monday – Saturday, 8:00 AM – 6:00 PM WAT.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Formal Specification Submission Portal (7 cols) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-brand-border rounded-sm shadow-card">
              <div className="pb-6 mb-6 border-b border-zinc-200">
                <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold block mb-1">
                  SECURE SPECIFICATION PORTAL
                </span>
                <h2 className="font-headline text-2xl uppercase font-bold tracking-tight text-brand-text">
                  Submit Formal Engagement Brief
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  Provide project constraints or hardware specifications. Direct human review
                  by our engineering leads within 4–6 business hours.
                </p>
              </div>

              {success ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-900 animate-fade-in">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-headline font-bold text-base uppercase">
                        Specification Brief Transmitted
                      </h4>
                      <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                        Thank you, <strong>{formData.fullName}</strong>. Your project brief has been
                        received by our central operations desk. A principal consultant will review
                        your requirements and respond with a formal quotation and milestone SLA.
                      </p>
                      <div className="mt-4 pt-3 border-t border-emerald-200 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={handleWhatsAppDirect}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold uppercase font-mono tracking-wider transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Follow up on WhatsApp Direct</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSuccess(false)}
                          className="px-3.5 py-2 bg-white text-zinc-700 hover:bg-zinc-100 rounded text-xs font-mono uppercase border border-zinc-300"
                        >
                          Submit Another Brief
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-900 text-xs rounded">
                      {errorMsg}
                    </div>
                  )}

                  {/* Division Selection Matrix Toggle */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold">
                      OPERATIONAL DIVISION SELECTION <span className="text-red-600">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleDivisionChange("visibility")}
                        className={`p-3.5 rounded-sm border text-left flex flex-col gap-1 transition-all ${
                          division === "visibility"
                            ? "border-brand-primary bg-brand-primary-pale/40 text-brand-primary font-semibold ring-1 ring-brand-primary"
                            : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-headline text-xs uppercase font-bold">
                            Visibility Solutions
                          </span>
                          <Layers className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-mono text-zinc-500 font-normal">
                          Brand Identity &amp; High-Speed Web
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDivisionChange("power")}
                        className={`p-3.5 rounded-sm border text-left flex flex-col gap-1 transition-all ${
                          division === "power"
                            ? "border-zinc-800 bg-zinc-900 text-white font-semibold ring-1 ring-zinc-800"
                            : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-headline text-xs uppercase font-bold">
                            Power Solutions
                          </span>
                          <Zap className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-mono text-zinc-400 font-normal">
                          Tier-1 Hardware Supply Only (OEM)
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Dynamic Alert Banner based on selection */}
                  <div className="p-3 bg-zinc-100 rounded-sm text-xs text-zinc-700 border border-zinc-200 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0 mt-1.5"></span>
                    {division === "visibility" ? (
                      <p>
                        Visibility tier minimum engagement starts at{" "}
                        <strong className="text-brand-text">₦120,000 flat</strong>.
                        Includes full vector source files, responsive deployment, and WhatsApp lead routing.
                      </p>
                    ) : (
                      <p className="text-zinc-800">
                        <strong className="text-red-700 uppercase">
                          POWER SUPPLY &amp; CRATED SHIPPING ONLY:
                        </strong>{" "}
                        Peasiah handles cell benchmarking and insured freight. Onsite wiring and physical building retrofitting are strictly excluded.
                      </p>
                    )}
                  </div>

                  {/* Input Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cFullName"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
                      >
                        Full Name / Representative <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cFullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Babatunde Adeyemi"
                        className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cPhone"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
                      >
                        WhatsApp Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cPhone"
                        name="contactPhone"
                        type="tel"
                        required
                        value={formData.contactPhone}
                        onChange={handleChange}
                        placeholder="08066726631"
                        className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cEmail"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
                      >
                        Corporate Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cEmail"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="procurement@company.com.ng"
                        className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="companyCity"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
                      >
                        Registered Entity &amp; City <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="companyCity"
                        name="companyCity"
                        type="text"
                        required
                        value={formData.companyCity}
                        onChange={handleChange}
                        placeholder="e.g. Apex Logistics, Ikeja, Lagos"
                        className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budgetTier"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
                    >
                      Target Budget Allocation (NGN) <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="budgetTier"
                      name="budgetTier"
                      value={formData.budgetTier}
                      onChange={handleChange}
                      className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
                    >
                      {division === "visibility" ? (
                        <>
                          <option value="core-visibility">
                            Core Visibility Architecture — ₦120,000 Flat
                          </option>
                          <option value="growth-visibility">
                            Growth Visibility Infrastructure — ₦180,000 to ₦220,000
                          </option>
                          <option value="custom-enterprise">
                            Custom Enterprise Specification — ₦250,000+
                          </option>
                          <option value="under-120k">
                            Under ₦120,000 (Requires Custom Exception)
                          </option>
                        </>
                      ) : (
                        <>
                          <option value="power-hardware-low">
                            Power Hardware Commercial: ₦500,000 – ₦2,000,000
                          </option>
                          <option value="power-hardware-high">
                            Power Hardware Institutional: ₦2,000,000 – ₦10,000,000+
                          </option>
                          <option value="custom-quote">
                            Custom Freight &amp; Cell Bank Quotation
                          </option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectBrief"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
                    >
                      Operational Brief &amp; Hardware Quantities <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="projectBrief"
                      name="projectBrief"
                      rows={4}
                      required
                      value={formData.projectBrief}
                      onChange={handleChange}
                      placeholder="Detail your specifications, operational timeline, required deliverables, battery kWh ratings, or inverter capacities..."
                      className="w-full p-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:flex-1 py-3 px-6 text-xs font-headline font-semibold uppercase tracking-wider bg-brand-primary hover:bg-brand-primary-dark text-white rounded-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60 shadow-sm"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{loading ? "Transmitting..." : "Transmit Formal Brief"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="w-full sm:w-auto py-3 px-5 text-xs font-headline font-semibold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white rounded-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
