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
import { POWER_PRODUCTS, SITE_CONFIG } from "@/lib/data";

export default function ContactPage() {
  const [division, setDivision] = useState<"visibility" | "power">("visibility");
  const [formData, setFormData] = useState({
    fullName: "",
    contactPhone: "",
    email: "",
    companyCity: "",
    budgetTier: "core-visibility",
    productCategory: "Solar Generators (Modular)",
    locationState: "Lagos State",
    quantityOrCapacity: "1x 5kVA System / 48V 200Ah",
    intendedUse: "Commercial Backup",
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
    const powerExtra =
      division === "power"
        ? `\n- Hardware Category: ${formData.productCategory}\n- Delivery State: ${formData.locationState}\n- Spec / Capacity: ${formData.quantityOrCapacity}\n- Intended Use: ${formData.intendedUse}`
        : "";
    const text = encodeURIComponent(
      `Peasiah Specification Brief:\n- Name: ${formData.fullName || "Client"}\n- Division: ${division.toUpperCase()} SOLUTIONS\n- Company/City: ${formData.companyCity || "N/A"}\n- Target Budget/Scale: ${formData.budgetTier}${powerExtra}\n- Requirements: ${formData.projectBrief || "General enquiry"}`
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

      {/* Hero Header Area (Aligned with Landing Page Hero) */}
      <div className="relative w-full bg-[#030303] text-white overflow-hidden py-24 sm:py-32">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[70vw] max-w-4xl h-[45vh] rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at 50% 10%, rgba(255, 255, 255, 0.22) 0%, rgba(31, 78, 170, 0.18) 35%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
          <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-[1.05]">
            Get in Touch With <span className="text-[#3A6BC4]">Engineering &amp; Dispatch</span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-200 font-light max-w-2xl leading-relaxed">
            Have a project in mind or need hardware quotes? Reach our team directly via
            WhatsApp for rapid triage or submit your formal specification brief below.
          </p>
        </div>
      </div>

      {/* Main 2-Column Split Workspace */}
      <div className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Direct Channels & Operational SLA (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {/* Priority Escalation Card — Vibrant Royal Blue */}
              <div className="bg-[#1F4EAA] text-white p-7 rounded-2xl border border-[#183D88] shadow-lg">
                <div className="pb-4 border-b border-white/15">
                  <span className="font-mono text-xs uppercase tracking-wider font-bold text-white">
                    Instant Priority Escalation
                  </span>
                </div>
                <p className="text-sm text-blue-100 pt-4 leading-relaxed">
                  Direct human routing. Inquiries go straight to principal solutions leads and
                  engineering specialists in Lagos — zero bots or ticket queues.
                </p>
                <a
                  href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions%2C%20I%20would%20like%20to%20make%20a%20direct%20inquiry%20about%20your%20Visibility%20or%20Power%20solutions."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 w-full py-3 px-4 bg-white hover:bg-blue-50 text-[#1F4EAA] font-headline text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 rounded-lg transition-all shadow-sm"
                >
                  <MessageSquare className="w-4 h-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                  <span>Direct WhatsApp Inquiry</span>
                </a>
              </div>

              {/* Direct Phone & Email Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#0F172A] text-white p-5 rounded-2xl border border-[#1E293B] shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                      TELEPHONE &amp; WHATSAPP
                    </span>
                    <Phone className="w-4 h-4 text-[#3A6BC4]" />
                  </div>
                  <a
                    href="tel:08066726631"
                    className="font-headline text-lg font-bold text-white hover:text-blue-300 transition-colors block"
                  >
                    08066726631
                  </a>
                  <span className="text-xs font-mono text-slate-400">
                    +234 806 672 6631
                  </span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                      EXECUTIVE BRIEFS
                    </span>
                    <Mail className="w-4 h-4 text-[#1F4EAA]" />
                  </div>
                  <a
                    href="mailto:info@peasiahsolutions.com.ng"
                    className="text-xs font-mono font-bold text-[#1F4EAA] hover:underline block truncate"
                  >
                    info@peasiahsolutions.com.ng
                  </a>
                  <span className="text-[11px] font-mono text-zinc-500 block mt-1">
                    Official RFPs &amp; Quotes
                  </span>
                </div>
              </div>

              {/* Delivery & Operational Standards */}
              <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-3.5 text-xs font-mono">
                <span className="text-[11px] uppercase tracking-wider text-[#0F172A] font-bold block">
                  DELIVERY &amp; OPERATIONAL STANDARDS
                </span>
                <div className="flex items-start gap-3 text-zinc-600">
                  <MapPin className="w-4 h-4 text-[#1F4EAA] shrink-0 mt-0.5" />
                  <span>Nationwide delivery to any location across all 36 states &amp; FCT.</span>
                </div>
                <div className="flex items-start gap-3 text-zinc-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Bench-tested hardware with OEM warranty before dispatch.</span>
                </div>
                <div className="flex items-start gap-3 text-zinc-600">
                  <Clock className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span>Active Hours: Monday – Saturday, 8:00 AM – 6:00 PM WAT.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Formal Specification Submission Portal (7 cols) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-[#E2E8F0] rounded-2xl shadow-lg">
              <div className="pb-6 mb-6 border-b border-zinc-200">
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
                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold">
                      OPERATIONAL DIVISION SELECTION <span className="text-red-600">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleDivisionChange("visibility")}
                        className={`group p-4 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                          division === "visibility"
                            ? "border-[#1F4EAA] bg-[#EBF2FF] text-[#1F4EAA] font-semibold ring-2 ring-[#1F4EAA]/20"
                            : "border-zinc-200 bg-[#F8FAFC] hover:bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-headline text-xs uppercase font-bold">
                            Visibility Solutions
                          </span>
                          <Layers className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        <span className="text-[11px] font-mono text-zinc-500 font-normal">
                          Brand Identity &amp; High-Speed Web
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDivisionChange("power")}
                        className={`group p-4 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                          division === "power"
                            ? "border-[#0F172A] bg-[#0F172A] text-white font-semibold ring-2 ring-[#0F172A]/20"
                            : "border-zinc-200 bg-[#F8FAFC] hover:bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-headline text-xs uppercase font-bold">
                            Power Solutions
                          </span>
                          <Zap className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        <span className="text-[11px] font-mono text-zinc-400 font-normal">
                          Custom Power &amp; Clean Mobility
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cFullName"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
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
                        className="w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-zinc-400 bg-[#F8FAFC] border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cPhone"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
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
                        className="w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-zinc-400 bg-[#F8FAFC] border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cEmail"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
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
                        className="w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-zinc-400 bg-[#F8FAFC] border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="companyCity"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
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
                        className="w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-zinc-400 bg-[#F8FAFC] border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budgetTier"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                    >
                      Target Budget Allocation (NGN) <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="budgetTier"
                      name="budgetTier"
                      value={formData.budgetTier}
                      onChange={handleChange}
                      className="w-full h-11 px-3.5 text-sm text-[#0F172A] bg-[#F8FAFC] border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white cursor-pointer"
                    >
                      {division === "visibility" ? (
                        <>
                          <option value="core-visibility">
                            Core Visibility Architecture: ₦120,000 Flat
                          </option>
                          <option value="growth-visibility">
                            Growth Visibility Infrastructure: ₦180,000 to ₦220,000
                          </option>
                          <option value="custom-enterprise">
                            Custom Enterprise Specification: ₦250,000+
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
                            Custom Solar &amp; Cell Bank Quotation
                          </option>
                        </>
                      )}
                    </select>
                  </div>

                  {/* Hardware Requisition & Delivery Schedule (Shown when Power Solutions is selected) */}
                  {division === "power" && (
                    <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-4">
                      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                        <span className="font-headline text-xs uppercase font-bold text-[#0F172A] tracking-wider">
                          Hardware Requisition &amp; Delivery Schedule
                        </span>
                        <span className="text-[11px] font-mono text-[#1F4EAA] font-semibold">
                          Nationwide Delivery
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="productCategory"
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                          >
                            Hardware Class <span className="text-red-600">*</span>
                          </label>
                          <select
                            id="productCategory"
                            name="productCategory"
                            value={formData.productCategory}
                            onChange={handleChange}
                            className="w-full h-11 px-3.5 text-sm text-[#0F172A] bg-white border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 cursor-pointer"
                          >
                            {POWER_PRODUCTS.map((p) => (
                              <option key={p.id} value={p.title}>
                                {p.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="locationState"
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                          >
                            Delivery State <span className="text-red-600">*</span>
                          </label>
                          <select
                            id="locationState"
                            name="locationState"
                            value={formData.locationState}
                            onChange={handleChange}
                            className="w-full h-11 px-3.5 text-sm text-[#0F172A] bg-white border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 cursor-pointer"
                          >
                            {[
                              "Lagos State",
                              "Abuja FCT",
                              "Rivers State",
                              "Oyo State",
                              "Ogun State",
                              "Kano State",
                              "Enugu State",
                              "Other Nigerian State",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="quantityOrCapacity"
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                          >
                            Quantity / Target Capacity
                          </label>
                          <input
                            id="quantityOrCapacity"
                            name="quantityOrCapacity"
                            type="text"
                            value={formData.quantityOrCapacity}
                            onChange={handleChange}
                            placeholder="e.g. 1x 5kVA / 48V 200Ah"
                            className="w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-zinc-400 bg-white border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="intendedUse"
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                          >
                            Intended Application
                          </label>
                          <select
                            id="intendedUse"
                            name="intendedUse"
                            value={formData.intendedUse}
                            onChange={handleChange}
                            className="w-full h-11 px-3.5 text-sm text-[#0F172A] bg-white border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 cursor-pointer"
                          >
                            <option value="Commercial Backup">Commercial Backup</option>
                            <option value="Residential / Home Office">Residential / Home Office</option>
                            <option value="Fleet / Dispatch Operations">Fleet / Dispatch Operations</option>
                            <option value="Medical / Lab Equipment">Medical / Lab Equipment</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="projectBrief"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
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
                      placeholder="Detail your specifications, operational timeline, required deliverables, or battery kWh ratings..."
                      className="w-full p-3.5 text-sm text-[#0F172A] placeholder:text-zinc-400 bg-[#F8FAFC] border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="group w-full sm:flex-1 py-3.5 px-6 text-xs font-headline font-semibold uppercase tracking-wider bg-[#1F4EAA] hover:bg-[#183D88] text-white rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-60 shadow-sm"
                    >
                      <Send className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span>{loading ? "Transmitting..." : "Transmit Formal Brief"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="group w-full sm:w-auto py-3.5 px-5 text-xs font-headline font-semibold uppercase tracking-wider bg-transparent hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-600 rounded-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <MessageSquare className="w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
