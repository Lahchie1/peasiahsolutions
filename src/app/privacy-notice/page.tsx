import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Notice & Data Processing Policy",
  description:
    "Peasiah Solutions privacy notice explaining transparent data collection, transient inquiry processing, and communication protocols in Nigeria.",
  alternates: {
    canonical: "https://peasiahsolutions.com.ng/privacy-notice",
  },
};

export default function PrivacyNoticePage() {
  return (
    <div className="w-full flex flex-col bg-white">
      {/* Top Banner */}
      <div className="w-full bg-[#16181B] text-zinc-300 py-2.5 px-4 sm:px-6 lg:px-8 border-b border-[#25282C] text-xs font-mono">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
            <span className="text-white font-bold uppercase tracking-wider">
              DATA GOVERNANCE PROTOCOL // REV. 2025.1
            </span>
          </div>
          <span className="text-zinc-400">JURISDICTION: NIGERIA</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-[220px]">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-brand-primary hover:underline mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-brand-text mb-4">
          Privacy Notice &amp; Data Policy
        </h1>
        <p className="text-sm font-mono text-zinc-500 mb-8 pb-4 border-b border-zinc-200">
          Last Updated: January 2025 • Peasiah Solutions (peasiahsolutions.com.ng)
        </p>

        <div className="prose prose-zinc max-w-none space-y-6 text-sm text-zinc-700 leading-relaxed">
          <div>
            <h2 className="font-headline text-lg uppercase font-bold text-brand-text mb-2">
              1. Introduction &amp; Commitment
            </h2>
            <p>
              Peasiah Solutions operates this public website to present our commercial
              Visibility Solutions and Power hardware product lines. We respect your privacy
              and are committed to handling all personal and business inquiries with complete
              confidentiality and institutional rigor.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-lg uppercase font-bold text-brand-text mb-2">
              2. Data Collected &amp; Transient Handling
            </h2>
            <p>
              When you submit a specification brief or hardware requisition through our website
              forms or contact us via WhatsApp/Email, we collect only the necessary parameters
              required to evaluate your requirements and provide a quotation:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>Full name and representative title</li>
              <li>WhatsApp telephone number and/or corporate email address</li>
              <li>Business or enterprise entity name and operational city</li>
              <li>Estimated budget allocation and project/hardware technical details</li>
              <li>Technical UTM referral tags to assess marketing channel efficiency</li>
            </ul>
            <p className="mt-2 text-xs text-zinc-600 bg-zinc-50 p-3 rounded border border-zinc-200">
              <strong>Transient Storage:</strong> In version one, Peasiah Solutions does not
              maintain user accounts, public customer databases, or login portals. Submitted
              inquiries are transmitted directly and securely to our central operations desk at{" "}
              <code>info@peasiahsolutions.com.ng</code> and followed up via authenticated
              channels.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-lg uppercase font-bold text-brand-text mb-2">
              3. No Financial or Cardholder Data Collected
            </h2>
            <p>
              Our website does not process credit cards, debit cards, or bank credentials
              directly online. Official payments and retainer deposits are handled via formal
              corporate bank invoices or secure commercial settlement links provided after
              contract execution.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-lg uppercase font-bold text-brand-text mb-2">
              4. Service Boundary &amp; Customer Information Protection
            </h2>
            <p>
              We do not sell, rent, or trade your inquiry details with any third-party marketing
              networks or gray-market lead aggregators. Your parameters are used strictly by
              Peasiah Solutions engineering and procurement personnel to formulate project
              proposals and coordinate crated logistics dispatch.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-lg uppercase font-bold text-brand-text mb-2">
              5. Communications &amp; Data Rights
            </h2>
            <p>
              You have the right to request the deletion or correction of your inquiry record
              at any time. For questions regarding your information or to update your commercial
              brief, contact our compliance officer:
            </p>
            <div className="mt-3 p-4 bg-zinc-50 rounded border border-zinc-200 font-mono text-xs space-y-1">
              <div>
                Email:{" "}
                <a
                  href="mailto:info@peasiahsolutions.com.ng"
                  className="text-brand-primary underline"
                >
                  info@peasiahsolutions.com.ng
                </a>
              </div>
              <div>
                WhatsApp / Tel:{" "}
                <a href="tel:08066726631" className="text-zinc-900 font-semibold">
                  08066726631
                </a>
              </div>
              <div>Headquarters: Lagos State, Nigeria</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
