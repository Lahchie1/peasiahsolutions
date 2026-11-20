"use client";

import React, { useState } from "react";
import { MessageSquare, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function VisibilityEnquiryForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    businessName: "",
    contactPhone: "",
    email: "",
    needType: "Brand Identity + Landing Page",
    budgetBand: "₦120,000 (Core Baseline)",
    goalNote: "",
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

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello Peasiah Solutions,\n\nI want to enquire about Visibility Solutions.\n- Name: ${formData.fullName || "Client"}\n- Business: ${formData.businessName || "N/A"}\n- Need: ${formData.needType}\n- Target Budget: ${formData.budgetBand}\n- Goals: ${formData.goalNote || "Standard specification"}`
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
          formType: "visibility",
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
      setErrorMsg("Network error. Please try again or contact us directly via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-sm border border-brand-border shadow-card">
      <div className="mb-6 pb-4 border-b border-zinc-200">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold">
            DIRECT INTAKE DESK
          </span>
          <span className="font-mono text-xs text-zinc-500">REF: VIS-INTAKE</span>
        </div>
        <h3 className="font-headline text-xl sm:text-2xl font-bold uppercase tracking-tight text-brand-text mt-1">
          Configure Your Visibility Architecture
        </h3>
        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
          Submit your requirements for direct engineering evaluation. All proposals include contractually locked scope & milestones.
        </p>
      </div>

      {success ? (
        <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-900 animate-fade-in">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-headline font-bold text-base uppercase">
                Specification Transmitted Successfully
              </h4>
              <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                Thank you, <strong>{formData.fullName}</strong>. Your project brief has been logged and routed to our solutions director. We will review your goals and follow up within 2–4 business hours.
              </p>
              <div className="mt-4 pt-3 border-t border-emerald-200 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold uppercase font-mono tracking-wider transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Continue on WhatsApp Direct</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="px-3.5 py-2 bg-white text-zinc-700 hover:bg-zinc-100 rounded text-xs font-mono uppercase border border-zinc-300"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-900 text-xs rounded flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Your Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Tunde Balogun"
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="businessName"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Business / Enterprise Name <span className="text-red-600">*</span>
              </label>
              <input
                id="businessName"
                name="businessName"
                type="text"
                required
                value={formData.businessName}
                onChange={handleChange}
                placeholder="e.g. Apex Advisory Ltd"
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contactPhone"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                WhatsApp Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                id="contactPhone"
                name="contactPhone"
                type="tel"
                required
                value={formData.contactPhone}
                onChange={handleChange}
                placeholder="08066726631"
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Corporate / Contact Email <span className="text-red-600">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="tunde@company.com.ng"
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="needType"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Requirement Scope
              </label>
              <select
                id="needType"
                name="needType"
                value={formData.needType}
                onChange={handleChange}
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              >
                <option value="Brand Identity + Landing Page">
                  Brand Identity + Landing Page (Core)
                </option>
                <option value="Multi-Section Platform + Telemetry">
                  Multi-Section Platform + Telemetry (Growth)
                </option>
                <option value="Complete Brand Refresh + Web Presence">
                  Complete Brand Refresh + Web Presence
                </option>
                <option value="Custom Enterprise Specification">
                  Custom Enterprise Specification
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="budgetBand"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Target Budget Band (NGN) <span className="text-red-600">*</span>
              </label>
              <select
                id="budgetBand"
                name="budgetBand"
                value={formData.budgetBand}
                onChange={handleChange}
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              >
                <option value="₦120,000 (Core Baseline)">
                  ₦120,000 (Core Baseline)
                </option>
                <option value="₦180,000 – ₦220,000 (Growth Platform)">
                  ₦180,000 – ₦220,000 (Growth Platform)
                </option>
                <option value="₦250,000 – ₦500,000 (Custom Enterprise)">
                  ₦250,000 – ₦500,000 (Custom Enterprise)
                </option>
                <option value="Below ₦120,000 (Pre-qualification)">
                  Below ₦120,000 (Requires Scope Exception)
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="goalNote"
              className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
            >
              Primary Commercial Goal / Notes
            </label>
            <textarea
              id="goalNote"
              name="goalNote"
              rows={3}
              value={formData.goalNote}
              onChange={handleChange}
              placeholder="Tell us what your business does and what you want to achieve with your new presence..."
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
              <span>{loading ? "Transmitting..." : "Submit Project Specification"}</span>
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

          <p className="text-[11px] font-mono text-zinc-500 pt-1 text-center sm:text-left">
            Direct notification sent to info@peasiahsolutions.com.ng. No spam guaranteed.
          </p>
        </form>
      )}
    </div>
  );
}
