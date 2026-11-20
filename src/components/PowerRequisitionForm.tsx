"use client";

import React, { useState } from "react";
import { MessageSquare, Send, CheckCircle2, AlertCircle, AlertOctagon } from "lucide-react";

export default function PowerRequisitionForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    contactPhone: "",
    email: "",
    locationState: "Lagos State",
    productCategory: "Custom Battery Builds (LiFePO4)",
    intendedUse: "Commercial Backup & Inverter System",
    quantityOrCapacity: "1x 48V 200Ah Rack Unit",
    additionalNotes: "",
    boundaryConfirmed: true,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const value =
      e.target.type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
    setErrorMsg("");
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello Peasiah Solutions Power Desk,\n\nI want to request a quote for Power Hardware Supply:\n- Name: ${formData.fullName || "Client"}\n- Delivery State: ${formData.locationState}\n- Category: ${formData.productCategory}\n- Spec/Capacity: ${formData.quantityOrCapacity}\n- Intended Use: ${formData.intendedUse}\n- Notes: ${formData.additionalNotes || "Please supply pricing and shipping timeline"}\n(Confirmed: Supply and shipping only; no installation required)`
    );
    window.open(`https://wa.me/2348066726631?text=${text}`, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.boundaryConfirmed) {
      setErrorMsg("Please acknowledge the supply-only service boundary before submitting.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "power",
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
      setErrorMsg("Network error. Please try again or use WhatsApp Direct.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id="hardware-requisition-form"
      className="bg-white p-6 sm:p-8 rounded-sm border border-brand-border shadow-card scroll-mt-24"
    >
      <div className="mb-6 pb-4 border-b border-zinc-200">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-600 font-bold">
            HARDWARE SPECIFICATION ROUTE
          </span>
          <span className="font-mono text-xs text-zinc-500">REF: REQ-PWR</span>
        </div>
        <h3 className="font-headline text-xl sm:text-2xl font-bold uppercase tracking-tight text-brand-text mt-1">
          Hardware Requisition & Freight Schedule
        </h3>
        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
          Transmit your exact hardware parameters. Our logistics dispatch calculates insured transit pricing, crating weights, and schedules courier freight across Nigeria.
        </p>
      </div>

      {success ? (
        <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-900 animate-fade-in">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-headline font-bold text-base uppercase">
                Hardware Requisition Received
              </h4>
              <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                Thank you, <strong>{formData.fullName}</strong>. We have received your hardware requirements for{" "}
                <strong>{formData.productCategory}</strong> to be shipped to{" "}
                <strong>{formData.locationState}</strong>. Our logistics and engineering team will calculate crated freight rates and respond with an official specification quotation.
              </p>
              <div className="mt-4 pt-3 border-t border-emerald-200 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold uppercase font-mono tracking-wider transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send Requisition via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="px-3.5 py-2 bg-white text-zinc-700 hover:bg-zinc-100 rounded text-xs font-mono uppercase border border-zinc-300"
                >
                  Submit Another Requisition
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
                htmlFor="pFullName"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Full Name / Procurement Officer <span className="text-red-600">*</span>
              </label>
              <input
                id="pFullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Engr. Emeka Okon"
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="pPhone"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                WhatsApp Contact Phone <span className="text-red-600">*</span>
              </label>
              <input
                id="pPhone"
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
                htmlFor="pEmail"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="pEmail"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="procurement@company.com"
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="locationState"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Destination State (Freight LGA) <span className="text-red-600">*</span>
              </label>
              <input
                id="locationState"
                name="locationState"
                type="text"
                required
                value={formData.locationState}
                onChange={handleChange}
                placeholder="e.g. Lagos (Ikeja) / Abuja / Rivers (PH)"
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="productCategory"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Hardware Category <span className="text-red-600">*</span>
              </label>
              <select
                id="productCategory"
                name="productCategory"
                value={formData.productCategory}
                onChange={handleChange}
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              >
                <option value="Solar Generators">
                  Solar Generators (Modular 3kVA / 5kVA / 10kVA)
                </option>
                <option value="Custom Battery Builds (LiFePO4)">
                  Custom Battery Builds (LiFePO4 Prismatic)
                </option>
                <option value="Pure Sine Wave Inverters">
                  Pure Sine Wave Inverters (Heavy Toroidal)
                </option>
                <option value="Electric Commute Bikes (E-Bikes)">
                  Electric Commute Bikes (E-Bikes)
                </option>
                <option value="Rechargeable Fans & UPS">
                  Rechargeable Fans & Continuous UPS
                </option>
                <option value="Mobile Power Banks">
                  Mobile Power Banks (Field-Ready 100W PD)
                </option>
                <option value="Bicycle-to-E-Bike Conversion Kits">
                  Bicycle-to-E-Bike Conversion Kits
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quantityOrCapacity"
                className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
              >
                Required Capacity / Quantity
              </label>
              <input
                id="quantityOrCapacity"
                name="quantityOrCapacity"
                type="text"
                value={formData.quantityOrCapacity}
                onChange={handleChange}
                placeholder="e.g. 5kVA Inverter + 10kWh LiFePO4 bank"
                className="w-full h-11 px-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="additionalNotes"
              className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-1"
            >
              Application Details / Load Equipment List
            </label>
            <textarea
              id="additionalNotes"
              name="additionalNotes"
              rows={3}
              value={formData.additionalNotes}
              onChange={handleChange}
              placeholder="List the appliances you intend to run (e.g. 2hp inverter AC, borehole pump, cold room, office computers)..."
              className="w-full p-3 text-sm bg-zinc-50 border border-zinc-300 rounded-sm focus:outline-none focus:border-brand-primary focus:bg-white resize-none"
            />
          </div>

          {/* Hard Boundary Checkbox Confirmation */}
          <div className="p-3.5 bg-red-50/70 border border-red-200 rounded-sm">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                name="boundaryConfirmed"
                checked={formData.boundaryConfirmed}
                onChange={handleChange}
                className="mt-1 w-4 h-4 text-red-700 rounded border-red-300 focus:ring-red-600"
              />
              <span className="text-xs text-red-950 leading-snug">
                <strong>I acknowledge and confirm:</strong> Peasiah Solutions provides
                hardware engineering, bench-testing, and crated freight supply ONLY.
                Peasiah does <strong>NOT</strong> provide on-site electrical installation,
                roof solar mounting, or building wiring. I will arrange an accredited local
                technician for installation.
              </span>
            </label>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:flex-1 py-3 px-6 text-xs font-headline font-semibold uppercase tracking-wider bg-brand-text hover:bg-black text-white rounded-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60 shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{loading ? "Transmitting..." : "Submit Requisition"}</span>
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
  );
}
