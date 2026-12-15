"use client";

import React, { useMemo, useState } from "react";
import {
  Battery,
  Bike,
  Fan,
  MessageSquare,
  Scale,
  Clock,
  Zap,
  ShieldCheck,
} from "lucide-react";

type ApplicationType = "Electric Bike" | "UPS / Backup" | "Rechargeable Fan";

interface ApplicationOption {
  id: ApplicationType;
  label: string;
  drawWatts: number;
  icon: React.ComponentType<{ className?: string }>;
  hint: string;
}

const APPLICATIONS: ApplicationOption[] = [
  {
    id: "Electric Bike",
    label: "Electric Bike",
    drawWatts: 500,
    icon: Bike,
    hint: "~500W avg draw",
  },
  {
    id: "UPS / Backup",
    label: "UPS / Backup",
    drawWatts: 150,
    icon: Zap,
    hint: "~150W avg draw",
  },
  {
    id: "Rechargeable Fan",
    label: "Rechargeable Fan",
    drawWatts: 20,
    icon: Fan,
    hint: "~20W avg draw",
  },
];

const VOLTAGE_OPTIONS = [12, 24, 36, 48, 60, 72] as const;

function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString("en-NG")}`;
}

export default function CustomBatteryBuilder() {
  const [application, setApplication] = useState<ApplicationType>("Electric Bike");
  const [voltage, setVoltage] = useState<number>(48);
  const [voltageInput, setVoltageInput] = useState<string>("48");
  const [capacityAh, setCapacityAh] = useState<number>(25);
  const [capacityInput, setCapacityInput] = useState<string>("25");

  const isCustomVoltageActive = !VOLTAGE_OPTIONS.includes(
    voltage as (typeof VOLTAGE_OPTIONS)[number]
  );

  const selectVoltage = (v: number) => {
    const clamped = Math.max(1, Math.min(400, Math.round(v)));
    setVoltage(clamped);
    setVoltageInput(String(clamped));
  };

  const selectCapacity = (ah: number) => {
    const clamped = Math.max(1, Math.min(1000, Math.round(ah)));
    setCapacityAh(clamped);
    setCapacityInput(String(clamped));
  };

  const selectedApp = useMemo(
    () => APPLICATIONS.find((a) => a.id === application) || APPLICATIONS[0],
    [application]
  );

  const metrics = useMemo(() => {
    const totalWh = voltage * capacityAh;
    const minCost = totalWh * 300 + 15000;
    const maxCost = totalWh * 420 + 25000;
    const runTimeHours = totalWh / selectedApp.drawWatts;
    const weightKg = totalWh / 150;

    return {
      totalWh,
      totalKwh: (totalWh / 1000).toFixed(2),
      priceRange: `${formatNaira(minCost)} – ${formatNaira(maxCost)}`,
      runTimeFormatted:
        runTimeHours >= 24
          ? `${runTimeHours.toFixed(1)} hrs (${(runTimeHours / 24).toFixed(1)} days)`
          : `${runTimeHours.toFixed(1)} hrs`,
      weightFormatted: `${weightKg.toFixed(1)} kg`,
    };
  }, [voltage, capacityAh, selectedApp]);

  const whatsappUrl = useMemo(() => {
    const message = [
      "Hello Peasiah Solutions, I configured a Custom Lithium Battery Build:",
      `• Application: ${application} (~${selectedApp.drawWatts}W draw)`,
      `• Voltage: ${voltage}V`,
      `• Capacity: ${capacityAh}Ah (${metrics.totalWh.toLocaleString("en-NG")}Wh)`,
      `• Est. Run Time: ${metrics.runTimeFormatted}`,
      `• Est. Pack Weight: ~${metrics.weightFormatted}`,
      `• Estimated Build Cost: ${metrics.priceRange}`,
      "",
      "Please share cell availability and build timeline.",
    ].join("\n");
    return `https://wa.me/2348066726631?text=${encodeURIComponent(message)}`;
  }, [application, selectedApp, voltage, capacityAh, metrics]);

  return (
    <section
      id="custom-battery-builder"
      className="w-full bg-[#030303] text-white py-16 sm:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-3 max-w-2xl mb-10 text-center sm:text-left items-center sm:items-start mx-auto sm:mx-0">
          <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-white">
            Custom Battery <span className="text-[#6096FF]">Pack Builder</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Configure your exact voltage, capacity, and target device to estimate energy output,
            runtime, pack weight, and Grade-A LiFePO4 build cost independently.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Interactive Controls (7 cols) */}
          <div className="lg:col-span-7 bg-[#0B0F19] rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-7 shadow-2xl">
            {/* 1. Application Selector */}
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold block mb-3">
                1. Select Target Application
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {APPLICATIONS.map((app) => {
                  const Icon = app.icon;
                  const isActive = application === app.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => setApplication(app.id)}
                      className={`p-4 rounded-xl border text-left transition-all flex items-center sm:flex-col sm:items-start gap-3 sm:gap-2 ${
                        isActive
                          ? "bg-[#1F4EAA] border-[#6096FF] text-white shadow-lg shadow-[#1F4EAA]/30"
                          : "bg-white/[0.03] border-white/10 text-zinc-300 hover:bg-white/[0.07] hover:border-white/25"
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive ? "bg-white/15 text-white" : "bg-[#1F4EAA]/20 text-[#6096FF]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="font-headline text-sm font-bold block">{app.label}</span>
                        <span
                          className={`text-[11px] font-mono block mt-0.5 ${
                            isActive ? "text-blue-100" : "text-zinc-500"
                          }`}
                        >
                          {app.hint}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Nominal System Voltage (Presets + Custom Input) */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold">
                  2. Nominal System Voltage
                </label>
                <span className="text-sm font-headline font-bold text-[#6096FF]">
                  {voltage}V Lithium Pack
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
                {VOLTAGE_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => selectVoltage(v)}
                    className={`py-2.5 rounded-lg text-xs font-mono font-bold transition-all ${
                      voltage === v
                        ? "bg-[#1F4EAA] text-white border border-[#6096FF] shadow-sm shadow-[#1F4EAA]/30"
                        : "bg-white/[0.03] text-zinc-300 border border-white/10 hover:bg-white/[0.07] hover:border-white/25"
                    }`}
                  >
                    {v}V
                  </button>
                ))}
                <div className="relative col-span-3 sm:col-span-1">
                  <input
                    type="number"
                    min={1}
                    max={400}
                    value={voltageInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setVoltageInput(raw);
                      const num = Number(raw);
                      if (raw !== "" && !Number.isNaN(num) && num >= 1) {
                        setVoltage(Math.min(400, Math.round(num)));
                      }
                    }}
                    onBlur={() => {
                      const num = Number(voltageInput);
                      if (!voltageInput || Number.isNaN(num) || num < 1) {
                        selectVoltage(12);
                      } else {
                        selectVoltage(num);
                      }
                    }}
                    aria-label="Custom nominal voltage in Volts"
                    placeholder="Custom"
                    className={`w-full h-full min-h-[38px] px-2.5 pr-6 text-xs font-mono font-bold text-center border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6096FF]/25 transition-all ${
                      isCustomVoltageActive
                        ? "bg-[#1F4EAA] text-white border-[#6096FF] shadow-sm placeholder:text-white/70"
                        : "bg-[#111827] text-white border-white/15 focus:border-[#6096FF] placeholder:text-zinc-500"
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono ${
                      isCustomVoltageActive ? "text-white/80" : "text-zinc-400"
                    }`}
                  >
                    V
                  </span>
                </div>
              </div>
            </div>

            {/* 3. Capacity Slider + Custom Capacity Input */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <label
                  htmlFor="battery-capacity-slider"
                  className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold"
                >
                  3. Battery Capacity (Ah)
                </label>
                <div className="relative w-28">
                  <input
                    type="number"
                    min={1}
                    max={1000}
                    step={1}
                    aria-label="Custom Battery Capacity in Ah"
                    value={capacityInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setCapacityInput(raw);
                      const num = Number(raw);
                      if (raw !== "" && !Number.isNaN(num) && num >= 1) {
                        setCapacityAh(Math.min(1000, Math.round(num)));
                      }
                    }}
                    onBlur={() => {
                      const num = Number(capacityInput);
                      if (!capacityInput || Number.isNaN(num) || num < 1) {
                        selectCapacity(5);
                      } else {
                        selectCapacity(num);
                      }
                    }}
                    className="w-full h-9 pl-3 pr-9 rounded-lg bg-[#1F4EAA]/25 border border-[#6096FF]/50 font-headline text-sm font-black text-white text-right focus:outline-none focus:border-[#6096FF] focus:ring-2 focus:ring-[#6096FF]/25"
                  />
                  <span className="text-xs font-mono font-bold text-[#6096FF] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2">
                    Ah
                  </span>
                </div>
              </div>

              <input
                id="battery-capacity-slider"
                type="range"
                min={5}
                max={100}
                step={5}
                value={Math.min(100, Math.max(5, capacityAh))}
                onChange={(e) => selectCapacity(Number(e.target.value))}
                className="w-full h-2.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#1F4EAA]"
              />

              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mt-2">
                <span>5Ah</span>
                <span>25Ah</span>
                <span>50Ah</span>
                <span>75Ah</span>
                <span>100Ah+ (Type above)</span>
              </div>
            </div>

            {/* Technical Assurance Note */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3 text-xs text-zinc-400 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                Built on request in Lagos using matched Grade-A LiFePO4 / Lithium-ion cells, smart
                BMS protection, and full load-bench verification prior to dispatch.
              </span>
            </div>
          </div>

          {/* Right Panel: Real-Time Computed Outputs (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0F172A] to-[#0B0F19] rounded-2xl border border-[#1F4EAA]/40 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-wider text-[#6096FF] font-bold">
                  Live Build Specification
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-[11px] font-mono text-zinc-200">
                  {voltage}V · {capacityAh}Ah
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 mt-5">
                {/* Total Energy Capacity */}
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-[#1F4EAA]/25 text-[#6096FF] flex items-center justify-center shrink-0">
                      <Battery className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-zinc-400 block">
                        Total Energy Capacity
                      </span>
                      <span className="font-headline text-xl font-black text-white">
                        {metrics.totalWh.toLocaleString("en-NG")} Wh
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-zinc-400">{metrics.totalKwh} kWh</span>
                </div>

                {/* Estimated Run Time */}
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#1F4EAA]/25 text-[#6096FF] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-zinc-400 block">
                      Estimated Run Time ({selectedApp.drawWatts}W)
                    </span>
                    <span className="font-headline text-xl font-black text-white">
                      {metrics.runTimeFormatted}
                    </span>
                  </div>
                </div>

                {/* Estimated Pack Weight */}
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#1F4EAA]/25 text-[#6096FF] flex items-center justify-center shrink-0">
                    <Scale className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-zinc-400 block">
                      Estimated Pack Weight
                    </span>
                    <span className="font-headline text-xl font-black text-white">
                      ~{metrics.weightFormatted}
                    </span>
                  </div>
                </div>
              </div>

              {/* Estimated Build Cost */}
              <div className="mt-4 p-5 rounded-xl bg-[#1F4EAA]/15 border border-[#6096FF]/35">
                <span className="text-[11px] font-mono uppercase tracking-wider text-blue-200 block">
                  Estimated Build Cost (Includes Grade-A Cells, Smart BMS & Assembly)
                </span>
                <span className="font-headline text-2xl sm:text-3xl font-black text-white mt-1 block">
                  {metrics.priceRange}
                </span>
              </div>
            </div>

            {/* Action Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full h-12 px-5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-[#1F4EAA]/25"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Request WhatsApp Quote for this Build</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
