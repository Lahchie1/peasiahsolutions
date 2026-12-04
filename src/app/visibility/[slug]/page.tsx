import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { VISIBILITY_SERVICES } from "@/lib/data";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  MessageSquare,
  Users,
} from "lucide-react";

export function generateStaticParams() {
  return VISIBILITY_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = VISIBILITY_SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Visibility Service" };
  return {
    title: `${service.shortTitle} | Visibility Solutions`,
    description: service.summary,
  };
}

export default async function VisibilityServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = VISIBILITY_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = VISIBILITY_SERVICES.filter((s) => s.slug !== slug);
  const whatsappUrl = `https://wa.me/2348066726631?text=${encodeURIComponent(
    service.whatsappMessage
  )}`;

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section (Aligned with Landing Page Hero) */}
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
          <Link
            href="/visibility"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to Visibility Solutions</span>
          </Link>

          <h1 className="font-headline text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[1.05]">
            {service.title}
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-200 font-light max-w-2xl leading-relaxed">
            {service.summary}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={{
                pathname: "/contact",
                query: {
                  division: "visibility",
                  budgetTier: "under-120k",
                  service: service.title,
                },
              }}
              className="group h-11 px-6 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <span>Start This Engagement</span>
              <span className="inline-flex overflow-hidden">
                <ArrowRight className="w-3.5 h-3.5 icon-fly" />
              </span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-11 px-6 bg-transparent hover:bg-white/10 text-white border border-white/35 font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all flex items-center justify-center gap-2"
            >
              <span className="inline-flex overflow-hidden">
                <MessageSquare className="w-3.5 h-3.5 icon-fly" />
              </span>
              <span>Direct Inquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Service Details — Hand-Drawn Bento Grid: Full-width Image on Top, 2 Columns Below */}
      <div className="w-full bg-[#F8FAFC] py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          {/* Top Full-Width Visual Box */}
          <div className="relative w-full h-72 sm:h-[420px] rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-zinc-900">
            <Image
              src={service.image}
              alt={service.title}
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
          </div>

          {/* Bottom 2-Column Bento Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Box: Service Overview */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E2E8F0] p-8 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-3">
                  Service Overview
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#1F4EAA]/10 text-[#1F4EAA] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase text-zinc-400 font-bold block">
                      Typical Turnaround
                    </span>
                    <span className="text-sm font-semibold text-[#0F172A]">
                      {service.turnaround}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#1F4EAA]/10 text-[#1F4EAA] shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase text-zinc-400 font-bold block">
                      Ideal For
                    </span>
                    <span className="text-sm text-[#334155]">{service.idealFor}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Box: Deliverables + Outcomes + Individual Request CTA */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 shadow-sm">
                <h3 className="font-headline text-lg font-bold uppercase text-[#0F172A] mb-4">
                  Core Deliverables
                </h3>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1F4EAA]/10 text-[#1F4EAA] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className="text-sm text-[#334155] font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0F172A] text-white rounded-2xl border border-[#1E293B] p-8 shadow-md flex-1 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-headline text-lg font-bold uppercase text-white mb-4">
                    Commercial Outcomes
                  </h3>
                  <ul className="space-y-3">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-3 text-sm text-slate-300">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3A6BC4] shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Individual Service Request CTA Row (Equal Height Buttons) */}
                <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href={{
                      pathname: "/contact",
                      query: {
                        division: "visibility",
                        budgetTier: "under-120k",
                        service: service.title,
                      },
                    }}
                    className="group w-full sm:flex-1 h-11 px-5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm"
                  >
                    <span>Request {service.shortTitle}</span>
                    <span className="inline-flex overflow-hidden">
                      <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                    </span>
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full sm:w-auto h-11 px-5 bg-transparent hover:bg-white/10 text-white border border-white/30 font-headline text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shrink-0"
                  >
                    <span className="inline-flex overflow-hidden">
                      <MessageSquare className="w-3.5 h-3.5 icon-fly" />
                    </span>
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Other Visibility Services */}
      <div className="w-full bg-white pt-16 pb-[220px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-xl font-bold uppercase text-[#0F172A] mb-6">
            Explore Other Visibility Divisions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/visibility/${s.slug}`}
                className="group p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white hover:border-[#1F4EAA] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono text-[#1F4EAA] font-bold">{s.number}</span>
                  <h3 className="font-headline text-base font-bold text-[#0F172A] mt-1 group-hover:text-[#1F4EAA] transition-colors">
                    {s.shortTitle}
                  </h3>
                  <p className="text-xs text-[#475569] mt-1.5 line-clamp-2">{s.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-headline font-semibold text-[#1F4EAA]">
                  <span>View Service</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
