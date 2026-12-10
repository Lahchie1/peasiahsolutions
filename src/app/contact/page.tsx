"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Send,
  CheckCircle2,
  Clock,
  Layers,
  Zap,
} from "lucide-react";
import { NIGERIAN_STATES } from "@/lib/data";
import CustomSelect from "@/components/CustomSelect";

const POWER_CONTACT_OPTIONS = [
  {
    value: "Solar Generator (Built on Request — Custom kVA)",
    label: "Solar Generator (Built on Request — Custom kVA)",
  },
  {
    value: "Custom Battery Bank Build (Built on Request — 12V to 48V+)",
    label: "Custom Battery Bank Build (Built on Request — 12V to 48V+)",
  },
  {
    value: "Mobile Power Bank (Built on Request — Custom Capacity)",
    label: "Mobile Power Bank (Built on Request — Custom Capacity)",
  },
  {
    value: "Bicycle-to-E-Bike Full Conversion (Turnkey Retrofit)",
    label: "Bicycle-to-E-Bike Full Conversion (Turnkey Retrofit)",
  },
  {
    value: "Custom Battery Pack Only — For Existing E-Bike",
    label: "Custom Battery Pack Only — For Existing E-Bike",
  },
  {
    value: "Custom Battery Pack Only — For Rechargeable Fan / UPS",
    label: "Custom Battery Pack Only — For Rechargeable Fan / UPS",
  },
];

function resolvePowerOptionFromParam(buildType: string): string {
  const lower = buildType.toLowerCase();
  if (lower.includes("solar generator")) return POWER_CONTACT_OPTIONS[0].value;
  if (lower.includes("custom battery build") || lower.includes("battery bank"))
    return POWER_CONTACT_OPTIONS[1].value;
  if (lower.includes("mobile power bank") || lower.includes("power bank"))
    return POWER_CONTACT_OPTIONS[2].value;
  if (lower.includes("conversion") || lower.includes("bicycle-to-e-bike"))
    return POWER_CONTACT_OPTIONS[3].value;
  if (lower.includes("e-bike") || lower.includes("ebike"))
    return POWER_CONTACT_OPTIONS[4].value;
  if (lower.includes("fan") || lower.includes("ups"))
    return POWER_CONTACT_OPTIONS[5].value;
  return POWER_CONTACT_OPTIONS[0].value;
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[60vh] bg-[#F7F8FA] flex items-center justify-center text-sm font-mono text-zinc-500">
          Loading inquiry workspace...
        </div>
      }
    >
      <ContactPageContent />
    </Suspense>
  );
}

function ContactPageContent() {
  const searchParams = useSearchParams();
  const [division, setDivision] = useState<"visibility" | "power">("visibility");
  const [formData, setFormData] = useState({
    fullName: "",
    contactPhone: "",
    email: "",
    companyCity: "",
    budgetTier: "",
    productCategory: "",
    locationState: "",
    quantityOrCapacity: "",
    intendedUse: "",
    projectBrief: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const paramDivision = searchParams.get("division");
    const buildType = searchParams.get("buildType");
    const load = searchParams.get("load");
    const hours = searchParams.get("hours");
    const energy = searchParams.get("energy");
    const system = searchParams.get("system");
    const battery = searchParams.get("battery");
    const estimate = searchParams.get("estimate");
    const appliances = searchParams.get("appliances");
    const budgetTier = searchParams.get("budgetTier");
    const service = searchParams.get("service");

    if (paramDivision === "power" || buildType) {
      setDivision("power");
      const matchedCategory = buildType ? resolvePowerOptionFromParam(buildType) : "";
      const hasCalculatorParams = Boolean(load || hours || system || battery || estimate);

      let prefilledBrief = "";
      if (hasCalculatorParams) {
        prefilledBrief = `--- Solar Load Sizing Calculator Estimate ---\n• Total Load: ${
          load || "N/A"
        }\n• Desired Backup: ${hours || "N/A"}/day (${energy || "N/A"})\n• Recommended System: ${
          system || "N/A"
        }\n• Battery Bank: ${battery || "N/A"}\n• Selected Appliances: ${
          appliances || "Custom Setup"
        }\n• Estimated Package Range: ${
          estimate || "N/A"
        }\n\nAdditional notes / delivery state: `;
      } else if (buildType) {
        prefilledBrief = `I would like a custom build quote for: ${buildType}. Here are my required voltage/capacity/device specs and delivery state: `;
      }

      setFormData((prev) => ({
        ...prev,
        productCategory: matchedCategory || prev.productCategory,
        budgetTier: hasCalculatorParams ? "custom-quote" : prev.budgetTier,
        projectBrief: prefilledBrief || prev.projectBrief,
      }));
    } else if (paramDivision === "visibility" || budgetTier || service) {
      setDivision("visibility");
      setFormData((prev) => ({
        ...prev,
        budgetTier: budgetTier || prev.budgetTier,
        projectBrief: service
          ? `I would like to request the ${service} visibility service. Here are my project goals and timeline: `
          : prev.projectBrief,
      }));
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
  };

  const handleDivisionChange = (div: "visibility" | "power") => {
    setDivision(div);
    setFormData((prev) => ({
      ...prev,
      budgetTier: "",
    }));
  };

  const handleWhatsAppDirect = () => {
    const powerExtra =
      division === "power"
        ? `\n- Hardware Category: ${formData.productCategory || "Not specified"}\n- Delivery Location: ${formData.companyCity || "Not specified"}\n- Spec / Capacity: ${formData.quantityOrCapacity || "Not specified"}\n- Intended Use: ${formData.intendedUse || "Not specified"}`
        : "";
    const text = encodeURIComponent(
      `Peasiah Specification Brief:\n- Name: ${formData.fullName || "Client"}\n- Division: ${division.toUpperCase()} SOLUTIONS\n- Location: ${formData.companyCity || "N/A"}\n- Target Option: ${formData.budgetTier || "Not selected"}${powerExtra}\n- Requirements: ${formData.projectBrief || "General enquiry"}`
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
      <div className="w-full bg-[#F7F8FA] pt-16 sm:pt-24 pb-[220px] border-b border-brand-border">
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
                  <span className="inline-flex overflow-hidden">
                    <MessageSquare className="w-4 h-4 icon-fly" />
                  </span>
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
                  <span>Quality assurance checked hardware with OEM warranty before dispatch.</span>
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
                          className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold uppercase font-mono tracking-wider transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Follow up on WhatsApp Direct</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSuccess(false)}
                          className="inline-flex items-center justify-center h-9 px-3.5 bg-white text-zinc-700 hover:bg-zinc-100 rounded text-xs font-mono uppercase border border-zinc-300"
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
                        className={`group p-4 rounded-lg border text-left flex flex-col gap-1 transition-all ${division === "visibility"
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
                        className={`group p-4 rounded-lg border text-left flex flex-col gap-1 transition-all ${division === "power"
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
                        Full Name <span className="text-red-600">*</span>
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
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cEmail"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com.ng"
                        className="w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-zinc-400 bg-[#F8FAFC] border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="companyCity"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                      >
                        {division === "power" ? "Delivery Location" : "Location"}{" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <CustomSelect
                        id="companyCity"
                        name="companyCity"
                        value={formData.companyCity}
                        placeholder={
                          division === "power"
                            ? "Select Delivery Location"
                            : "Select Location"
                        }
                        options={NIGERIAN_STATES.map((st) => ({ value: st, label: st }))}
                        onChange={(val) => handleSelectChange("companyCity", val)}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budgetTier"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                    >
                      {division === "visibility" ? "Visibility Option" : "Power Budget Range"}{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <CustomSelect
                      id="budgetTier"
                      name="budgetTier"
                      value={formData.budgetTier}
                      placeholder={
                        division === "visibility"
                          ? "Select Visibility Option"
                          : "Select Power Budget Range"
                      }
                      options={
                        division === "visibility"
                          ? [
                            {
                              value: "core-visibility",
                              label: "Core Visibility: ₦120,000 Flat",
                            },
                            {
                              value: "growth-visibility",
                              label: "Growth Visibility: ₦180,000 to ₦220,000",
                            },
                            {
                              value: "custom-enterprise",
                              label: "Custom Enterprise: ₦250,000+",
                            },
                            {
                              value: "under-120k",
                              label: "Under ₦120,000 (Custom Scope)",
                            },
                            {
                              value: "web-dev-portfolio",
                              label: "Web Development Package — Portfolio / Informative Site (₦260,000)",
                            },
                            {
                              value: "web-dev-business",
                              label: "Web Development Package — Business / Corporate Site with CMS (₦550,000)",
                            },
                            {
                              value: "web-dev-ecommerce",
                              label: "Web Development Package — E-commerce Store (₦970,000)",
                            },
                            {
                              value: "web-dev-webapp",
                              label: "Web Development Package — Interactive Web Application (₦2,420,000)",
                            },
                          ]
                          : [
                            {
                              value: "power-hardware-low",
                              label: "Commercial Power: ₦500,000 – ₦2,000,000",
                            },
                            {
                              value: "power-hardware-high",
                              label: "Institutional Power: ₦2,000,000 – ₦10,000,000+",
                            },
                            {
                              value: "custom-quote",
                              label: "Custom Solar & Battery Bank Quote",
                            },
                          ]
                      }
                      onChange={(val) => handleSelectChange("budgetTier", val)}
                    />
                  </div>

                  {/* Hardware Requisition & Delivery Schedule (Shown when Power Solutions is selected) */}
                  {division === "power" && (
                    <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-4">
                      <div className="border-b border-[#E2E8F0] pb-2.5">
                        <span className="font-headline text-xs uppercase font-bold text-[#0F172A] tracking-wider">
                          Hardware Requisition &amp; Delivery Schedule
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
                          <CustomSelect
                            id="productCategory"
                            name="productCategory"
                            value={formData.productCategory}
                            placeholder="Select Hardware Class"
                            options={POWER_CONTACT_OPTIONS}
                            onChange={(val) => handleSelectChange("productCategory", val)}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="intendedUse"
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                          >
                            Intended Application
                          </label>
                          <CustomSelect
                            id="intendedUse"
                            name="intendedUse"
                            value={formData.intendedUse}
                            placeholder="Select Intended Application"
                            options={[
                              { value: "Commercial Backup", label: "Commercial Backup" },
                              {
                                value: "Residential / Home Office",
                                label: "Residential / Home Office",
                              },
                              {
                                value: "Fleet / Dispatch Operations",
                                label: "Fleet / Dispatch Operations",
                              },
                              {
                                value: "Medical / Lab Equipment",
                                label: "Medical / Lab Equipment",
                              },
                            ]}
                            onChange={(val) => handleSelectChange("intendedUse", val)}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="projectBrief"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1.5"
                    >
                      Additional Info{" "}
                      <span className="text-zinc-400 font-normal normal-case">(Optional)</span>
                    </label>
                    <textarea
                      id="projectBrief"
                      name="projectBrief"
                      rows={4}
                      value={formData.projectBrief}
                      onChange={handleChange}
                      placeholder="Any extra details, preferred timeline, or questions (optional)..."
                      className="w-full p-3.5 text-sm text-[#0F172A] placeholder:text-zinc-400 bg-[#F8FAFC] border border-zinc-300 rounded-lg transition-all focus:outline-none focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="group w-full sm:flex-1 h-11 px-6 text-xs font-headline font-semibold uppercase tracking-wider bg-[#1F4EAA] hover:bg-[#183D88] text-white rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-60 shadow-sm"
                    >
                      <span className="inline-flex overflow-hidden">
                        <Send className="w-3.5 h-3.5 icon-fly" />
                      </span>
                      <span>{loading ? "Transmitting..." : "Transmit Formal Brief"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="group w-full sm:w-auto h-11 px-5 text-xs font-headline font-semibold uppercase tracking-wider bg-transparent hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-600 rounded-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <span className="inline-flex overflow-hidden">
                        <MessageSquare className="w-3.5 h-3.5 icon-fly" />
                      </span>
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
