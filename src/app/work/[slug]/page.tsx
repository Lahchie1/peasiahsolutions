import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { WORK_CASE_STUDIES } from "@/lib/data";
import { ArrowLeft, ArrowRight, Check, ExternalLink, TrendingUp } from "lucide-react";

export function generateStaticParams() {
  return WORK_CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = WORK_CASE_STUDIES.find((item) => item.slug === slug);
  if (!cs) return { title: "Case Study" };
  return {
    title: `${cs.title} | Brand & Web Case Study`,
    description: cs.shortDescription,
    alternates: {
      canonical: `https://peasiahsolutions.com.ng/work/${cs.slug}`,
    },
    openGraph: {
      title: `${cs.title} | Peasiah Solutions Case Study`,
      description: cs.shortDescription,
      url: `https://peasiahsolutions.com.ng/work/${cs.slug}`,
    },
  };
}

export default async function WorkCaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = WORK_CASE_STUDIES.find((item) => item.slug === slug);

  if (!cs) {
    notFound();
  }

  const otherStudies = WORK_CASE_STUDIES.filter((item) => item.slug !== slug).slice(0, 3);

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
            href="/work"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to Works</span>
          </Link>

          <h1 className="font-headline text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[1.05]">
            {cs.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-mono uppercase tracking-wider text-[#3A6BC4]">
            {cs.heroSubtitle}
          </p>
          <p className="mt-5 text-base sm:text-xl text-zinc-200 font-light max-w-2xl leading-relaxed">
            {cs.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {cs.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-zinc-200"
              >
                {tag}
              </span>
            ))}
          </div>

          {cs.liveUrl && (
            <div className="mt-8 w-full sm:w-auto">
              <a
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto px-6 py-3.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-lg inline-flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <span>Visit Live Website</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Cover Showcase */}
      <div className="w-full bg-[#F8FAFC] pt-14 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative w-full h-72 sm:h-[460px] rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-lg bg-zinc-900">
            <Image
              src={cs.coverImage}
              alt={`${cs.title} cover`}
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Challenge, Solution, Deliverables & Outcome */}
      <div className="w-full bg-[#F8FAFC] py-12 sm:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Challenge & Solution */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 shadow-sm">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold block mb-2">
                  01 / Challenge
                </span>
                <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-3">
                  The Brand Challenge
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {cs.challenge}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 shadow-sm">
                <span className="text-xs font-mono uppercase tracking-wider text-[#1F4EAA] font-bold block mb-2">
                  02 / Solution
                </span>
                <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-3">
                  Our Approach
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {cs.solution}
                </p>
              </div>
            </div>

            {/* Right: Deliverables & Outcome */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 shadow-sm">
                <h3 className="font-headline text-lg font-bold uppercase text-[#0F172A] mb-4">
                  Deliverables
                </h3>
                <ul className="space-y-3">
                  {cs.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1F4EAA]/10 text-[#1F4EAA] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className="text-sm text-[#334155] font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0B0F19] text-white rounded-2xl border border-white/10 p-8 shadow-md">
                <div className="flex items-center gap-2 text-[#3A6BC4] mb-3">
                  <TrendingUp className="w-4 h-4" />
                  <h3 className="font-headline text-lg font-bold uppercase text-white">
                    {cs.outcomeTitle}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {cs.outcomePoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3A6BC4] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                {cs.note && (
                  <p className="mt-5 pt-4 border-t border-white/10 text-xs font-mono text-zinc-400">
                    {cs.note}
                  </p>
                )}
              </div>

              {cs.liveUrl && (
                <a
                  href={cs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full py-3.5 px-6 bg-[#0F172A] hover:bg-black text-white font-headline text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              <Link
                href="/contact"
                className="group w-full py-3.5 px-6 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <span>Start a Similar Project</span>
                <span className="inline-flex overflow-hidden">
                  <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Project Gallery (Shots from PDFs) */}
      <div className="w-full bg-white py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 max-w-2xl mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-[#1F4EAA] font-bold">
              Visual Showcase
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl uppercase font-extrabold tracking-tight text-[#0F172A]">
              Project Highlights
            </h2>
          </div>

          {/* Bento Grid (Min 5 images, max 2 images per row) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {cs.gallery.map((shot, idx) => {
              const isLastOdd =
                cs.gallery.length % 2 === 1 && idx === cs.gallery.length - 1;
              const colSpan = isLastOdd
                ? "md:col-span-12"
                : idx % 4 === 0 || idx % 4 === 3
                ? "md:col-span-7"
                : "md:col-span-5";
              const heightClass = isLastOdd
                ? "h-72 sm:h-[400px]"
                : idx < 2
                ? "h-72 sm:h-96"
                : "h-64 sm:h-80";

              return (
                <div
                  key={`${shot.src}-${idx}`}
                  className={`${colSpan} bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-sm flex flex-col`}
                >
                  <div className={`relative w-full ${heightClass} bg-zinc-900`}>
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      fill
                      sizes={
                        isLastOdd
                          ? "(max-width: 768px) 100vw, 1152px"
                          : "(max-width: 768px) 100vw, 60vw"
                      }
                      className="object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* More Case Studies */}
      <div className="w-full bg-[#F8FAFC] pt-16 pb-[220px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-xl font-bold uppercase text-[#0F172A] mb-6">
            More Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group p-5 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#1F4EAA] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#1F4EAA] font-bold">
                    {item.discipline}
                  </span>
                  <h3 className="font-headline text-base font-bold text-[#0F172A] mt-1 group-hover:text-[#1F4EAA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#475569] mt-1.5 line-clamp-2">
                    {item.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-headline font-semibold text-[#1F4EAA]">
                  <span>Explore Project</span>
                  <span className="inline-flex overflow-hidden">
                    <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
