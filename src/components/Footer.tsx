import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/data";
import {
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#121315] text-[#ECEEF1] border-t border-[#25282C]">
      {/* Top Pre-Footer Boundary Assurance Banner */}
      <div className="border-b border-[#25282C] bg-[#16181B] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2 text-amber-400">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span className="font-semibold uppercase tracking-wider">
              Service Boundary Notice:
            </span>
            <span className="text-zinc-300">
              Power hardware is supplied & shipped crated nationwide. Peasiah does{" "}
              <strong className="text-white underline decoration-amber-400">
                NOT
              </strong>{" "}
              provide on-site installation, wiring, or mounting services.
            </span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400 shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>RC Verified Nigerian Enterprise</span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-[#25282C]">
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-brand-primary flex items-center justify-center text-white font-headline font-bold text-base shadow-sm">
                <span>P</span>
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full -ml-0.5 mt-2"></span>
              </div>
              <span className="font-headline font-bold text-xl uppercase tracking-tight text-white">
                Peasiah Solutions
              </span>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Helping Nigerian business owners{" "}
              <span className="text-white font-medium">Be Seen. Stay Powered.</span>{" "}
              High-precision corporate brand and web presence starting at ₦120,000,
              backed by certified build-on-demand power supply hardware.
            </p>

            <div className="flex flex-col gap-2 pt-2 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-primary" />
                <span>Lagos Central Hub (Ikeja / Lekki Axis)</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-primary" />
                <span>Interstate Freight to All 36 States & FCT</span>
              </div>
            </div>
          </div>

          {/* Solutions Navigation (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-200 font-bold mb-1">
              Solutions & Services
            </h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link
                  href="/visibility"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Visibility Architecture (Primary)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/visibility#packages"
                  className="hover:text-white transition-colors text-xs text-brand-primary-light"
                >
                  • Core Package (₦120,000 Flat)
                </Link>
              </li>
              <li>
                <Link
                  href="/visibility#packages"
                  className="hover:text-white transition-colors text-xs text-brand-primary-light"
                >
                  • Growth Package (₦180,000–₦220,000)
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/power"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Power Hardware (Supply Only)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Case Studies & Track Record</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-200 font-bold mb-1">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Peasiah
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Briefs
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-notice"
                  className="hover:text-white transition-colors text-xs"
                >
                  Privacy Notice
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Communications Desk (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-200 font-bold mb-1">
              Direct Desks
            </h3>

            <div className="space-y-3">
              <a
                href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20am%20enquiring%20from%20your%20website."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded bg-[#1C1F23] border border-[#2B2F36] hover:border-emerald-500/50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono uppercase text-zinc-400">
                    Official WhatsApp
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    08066726631
                  </span>
                </div>
              </a>

              <a
                href="mailto:info@peasiahsolutions.com.ng"
                className="flex items-center gap-3 p-3 rounded bg-[#1C1F23] border border-[#2B2F36] hover:border-brand-primary/50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[11px] font-mono uppercase text-zinc-400">
                    Official Email
                  </span>
                  <span className="text-xs font-semibold text-white truncate group-hover:text-blue-400 transition-colors">
                    info@peasiahsolutions.com.ng
                  </span>
                </div>
              </a>

              <div className="text-[11px] font-mono text-zinc-500 pt-1">
                Active Hours: Mon – Sat, 8:00 AM – 6:00 PM WAT
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Verification Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <p>© {new Date().getFullYear()} Peasiah Solutions. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-notice"
              className="hover:text-zinc-300 transition-colors"
            >
              Privacy Notice
            </Link>
            <span>•</span>
            <span className="text-zinc-400">Built for Nigerian Commercial Reality</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
