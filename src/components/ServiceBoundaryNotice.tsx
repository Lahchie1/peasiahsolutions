import React from "react";
import { AlertOctagon, ShieldAlert, CheckCircle2 } from "lucide-react";

interface ServiceBoundaryNoticeProps {
  compact?: boolean;
}

export default function ServiceBoundaryNotice({
  compact = false,
}: ServiceBoundaryNoticeProps) {
  if (compact) {
    return (
      <div className="bg-red-50 border-l-4 border-red-700 p-3 rounded-sm flex items-start gap-2.5 text-xs text-red-950">
        <AlertOctagon className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold uppercase tracking-wider block text-red-900">
            Mandatory Service Boundary:
          </span>
          <span>
            Product supply & shipping only. Peasiah does{" "}
            <strong>NOT</strong> install, wire, mount, or service on-site.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full bg-white border border-red-200 shadow-sm overflow-hidden"
      style={{ boxShadow: "inset 4px 0 0 0 #BA1A1A" }}
    >
      <div className="p-5 sm:p-6 bg-red-50/40">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-sm bg-red-100 text-red-800 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-red-700" />
            </div>

            <div className="flex flex-col">
              <div className="font-mono text-xs uppercase tracking-wider text-red-800 font-bold">
                OPERATIONAL REGULATION • SEC. 4.1 SUPPLY PROTOCOL
              </div>

              <h2 className="font-headline font-bold text-base sm:text-lg uppercase tracking-tight text-red-900 mt-0.5">
                HARD BOUNDARY: SUPPLY & SHIPPING ONLY
              </h2>

              <p className="text-sm text-zinc-800 mt-1 max-w-4xl leading-relaxed">
                Peasiah Solutions engineers, validates, and dispatches institutional-grade power equipment across Nigeria.{" "}
                <strong className="text-red-950 font-bold bg-red-100/80 px-1 py-0.5">
                  We DO NOT INSTALL, COMMISSION, WIRE, OR PROVIDE ON-SITE TECHNICAL SERVICES.
                </strong>{" "}
                Corporate and individual buyers retain responsibility for engaging their own accredited local electrical contractors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
