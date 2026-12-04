"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Minus,
  RotateCcw,
  Zap,
  BatteryCharging,
  Sun,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

interface ApplianceItem {
  id: string;
  name: string;
  watts: number;
  qty: number;
}

const DEFAULT_APPLIANCES: ApplianceItem[] = [
  { id: "phone", name: "Smartphones / Tablets", watts: 20, qty: 2 },
  { id: "led-bulb", name: "LED Light Bulbs", watts: 10, qty: 6 },
  { id: "fan", name: "Standing / Ceiling Fans", watts: 60, qty: 2 },
  { id: "laptop", name: "Laptops / Workstations", watts: 65, qty: 2 },
  { id: "router", name: "Wi-Fi Router / Starlink", watts: 35, qty: 1 },
  { id: "tv", name: "LED TV (43\" – 55\")", watts: 110, qty: 1 },
  { id: "fridge", name: "Refrigerator", watts: 180, qty: 1 },
  { id: "freezer", name: "Deep Freezer", watts: 250, qty: 0 },
  { id: "ac-1hp", name: "1HP Inverter AC", watts: 900, qty: 0 },
  { id: "ac-15hp", name: "1.5HP Inverter AC", watts: 1200, qty: 0 },
  { id: "pos-cctv", name: "POS / Printer / CCTV", watts: 80, qty: 0 },
];

const PRESETS: Array<{
  label: string;
  hours: number;
  quantities: Record<string, number>;
}> = [
  {
    label: "Workstation / Basic",
    hours: 6,
    quantities: { phone: 2, "led-bulb": 2, fan: 1, laptop: 1, router: 1 },
  },
  {
    label: "Home Office",
    hours: 8,
    quantities: { phone: 2, "led-bulb": 6, fan: 2, laptop: 2, router: 1, tv: 1, fridge: 1 },
  },
  {
    label: "Retail / Boutique",
    hours: 10,
    quantities: { "led-bulb": 8, fan: 3, laptop: 1, router: 1, fridge: 1, "pos-cctv": 2 },
  },
  {
    label: "Clinic / Office",
    hours: 12,
    quantities: { "led-bulb": 10, fan: 4, laptop: 3, router: 1, fridge: 2, "ac-1hp": 1, "pos-cctv": 2 },
  },
  {
    label: "Heavy Commercial",
    hours: 12,
    quantities: { "led-bulb": 12, laptop: 4, router: 1, freezer: 1, "ac-15hp": 2, "pos-cctv": 2 },
  },
];

export default function SolarLoadCalculator() {
  const [appliances, setAppliances] = useState<ApplianceItem[]>(DEFAULT_APPLIANCES);
  const [backupHours, setBackupHours] = useState<number>(8);
  const [hoursInput, setHoursInput] = useState<string>("8");
  const [activePreset, setActivePreset] = useState<string | null>("Home Office");
  const [customName, setCustomName] = useState("");
  const [customWatts, setCustomWatts] = useState("");

  const PRESET_HOURS = [4, 8, 12, 18, 24];
  const isCustomHoursActive = !PRESET_HOURS.includes(backupHours);

  const selectHours = (hr: number, keepPreset = false) => {
    const clamped = Math.max(1, Math.min(24, Math.round(hr)));
    setBackupHours(clamped);
    setHoursInput(String(clamped));
    if (!keepPreset) setActivePreset(null);
  };

  const updateQty = (id: string, delta: number) => {
    setActivePreset(null);
    setAppliances((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
      )
    );
  };

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    selectHours(preset.hours, true);
    setActivePreset(preset.label);
    setAppliances((prev) =>
      prev.map((item) => ({
        ...item,
        qty: preset.quantities[item.id] ?? 0,
      }))
    );
  };

  const resetAll = () => {
    selectHours(8);
    setActivePreset(null);
    setAppliances(DEFAULT_APPLIANCES.map((item) => ({ ...item, qty: 0 })));
  };

  const addCustomAppliance = (e: React.FormEvent) => {
    e.preventDefault();
    const wattsNum = Number(customWatts);
    if (!customName.trim() || !wattsNum || wattsNum <= 0) return;
    setActivePreset(null);
    setAppliances((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: customName.trim(),
        watts: Math.round(wattsNum),
        qty: 1,
      },
    ]);
    setCustomName("");
    setCustomWatts("");
  };

  const results = useMemo(() => {
    const totalWatts = appliances.reduce((sum, item) => sum + item.watts * item.qty, 0);
    const dailyKwh = (totalWatts * backupHours) / 1000;
    const requiredBatteryKwh = dailyKwh * 1.2; // 20% reserve margin

    let solarGenerator = "Compact Portable Solar Generator (500W – 1kVA Custom Build)";
    let batteryBuild = "12V / 24V Custom Lithium Battery Pack (Sized to load)";
    let generatorCost = 220000;

    if (totalWatts > 4200 || dailyKwh > 15) {
      solarGenerator = "10kVA+ Heavy-Duty Solar Generator (Scalable)";
      batteryBuild = "48V+ High-Capacity Custom Battery Bank";
      generatorCost = 1850000;
    } else if (totalWatts > 2500 || dailyKwh > 8) {
      solarGenerator = "5kVA Modular Solar Generator";
      batteryBuild = "48V Custom Lithium Battery Bank";
      generatorCost = 980000;
    } else if (totalWatts > 1500 || dailyKwh > 4) {
      solarGenerator = "3kVA – 3.5kVA Modular Solar Generator";
      batteryBuild = "24V / 48V Custom Battery Build";
      generatorCost = 580000;
    } else if (totalWatts >= 500 || dailyKwh >= 1.5) {
      solarGenerator = "1.5kVA – 2.5kVA Custom Solar Generator";
      batteryBuild = "24V Custom Lithium Battery Bank";
      generatorCost = 380000;
    }

    // Assuming ~4.5 peak sun hours/day in Nigeria with 550W panels at 80% efficiency
    const panelCount =
      totalWatts === 0 ? 0 : Math.max(1, Math.ceil((dailyKwh * 1000) / (550 * 4.5 * 0.8)));

    // Proportional package cost estimate in NGN so every appliance & hour change recalculates live
    let estimateRange = "—";
    if (totalWatts > 0) {
      const loadScaling = totalWatts * 120;
      const batteryCost = requiredBatteryKwh * 210000;
      const panelCost = panelCount * 155000;

      const rawTotal = generatorCost + loadScaling + batteryCost + panelCost;
      const estMin = Math.round(rawTotal / 5000) * 5000;
      const estMax = Math.round((rawTotal * 1.15) / 5000) * 5000;
      const formatNaira = (val: number) => `₦${val.toLocaleString("en-NG")}`;
      estimateRange = `${formatNaira(estMin)} – ${formatNaira(estMax)}`;
    }

    return {
      totalWatts,
      dailyKwh: dailyKwh.toFixed(2),
      requiredBatteryKwh: requiredBatteryKwh.toFixed(1),
      solarGenerator,
      batteryBuild,
      panelCount,
      estimateRange,
    };
  }, [appliances, backupHours]);

  const activeItemsList = appliances
    .filter((a) => a.qty > 0)
    .map((a) => `${a.qty}x ${a.name} (${a.watts}W)`)
    .join(", ");

  const whatsappUrl = `https://wa.me/2348066726631?text=${encodeURIComponent(
    `Hello Peasiah Solutions, I used your Solar Load Sizing Calculator and want a custom build quote:\n• Total Load: ${results.totalWatts}W\n• Backup Duration: ${backupHours} hrs/day (${results.dailyKwh} kWh)\n• Recommended Build: ${results.solarGenerator} + ${results.batteryBuild}\n• Estimated Budget: ${results.estimateRange}${
      activeItemsList ? `\n• Appliances: ${activeItemsList}` : ""
    }\n\nCan we finalize specs and delivery to my location?`
  )}`;

  return (
    <div id="solar-calculator" className="w-full bg-white pt-16 sm:pt-24 pb-[220px] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vertical Section Header (No section badge) */}
        <div className="flex flex-col gap-3 max-w-2xl mb-10 text-center sm:text-left items-center sm:items-start mx-auto sm:mx-0">
          <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
            Solar Load Sizing Calculator
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Select the appliances you want to power and your desired backup hours to get an
            instant Solar Generator, Custom Battery, and cost estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Presets + Backup Hours + Appliance List */}
          <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 space-y-6 h-full flex flex-col justify-between">
            {/* Quick Presets (Above Desired Backup Duration) */}
            <div className="pb-5 border-b border-[#E2E8F0]">
              <span className="block text-xs font-mono uppercase tracking-wider font-bold text-[#0F172A] mb-3">
                Quick Setup Presets
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {PRESETS.map((preset) => {
                  const isActive = activePreset === preset.label;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-headline font-semibold border transition-all ${
                        isActive
                          ? "bg-[#1F4EAA] text-white border-[#1F4EAA] shadow-sm"
                          : "bg-white hover:bg-[#EBF2FF] text-[#0F172A] hover:text-[#1F4EAA] border-[#E2E8F0]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-3 py-2 rounded-lg text-xs font-mono text-zinc-500 hover:text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-zinc-50 inline-flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Backup Hours Selector (Presets + Custom Input) */}
            <div className="pb-6 border-b border-[#E2E8F0]">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-mono uppercase tracking-wider font-bold text-[#0F172A]">
                  Desired Backup Duration
                </label>
                <span className="text-sm font-headline font-bold text-[#1F4EAA]">
                  {backupHours} Hours / Day
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {PRESET_HOURS.map((hr) => (
                  <button
                    key={hr}
                    type="button"
                    onClick={() => selectHours(hr)}
                    className={`py-2.5 rounded-lg text-xs font-mono font-bold transition-all ${
                      backupHours === hr
                        ? "bg-[#1F4EAA] text-white shadow-sm"
                        : "bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#1F4EAA]"
                    }`}
                  >
                    {hr}h
                  </button>
                ))}
                <div className="relative">
                  <input
                    type="number"
                    min={1}
                    max={24}
                    value={hoursInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setHoursInput(raw);
                      setActivePreset(null);
                      const num = Number(raw);
                      if (raw !== "" && !Number.isNaN(num) && num >= 1) {
                        setBackupHours(Math.min(24, Math.round(num)));
                      }
                    }}
                    onBlur={() => {
                      const num = Number(hoursInput);
                      if (!hoursInput || Number.isNaN(num) || num < 1) {
                        selectHours(1);
                      } else {
                        selectHours(num);
                      }
                    }}
                    aria-label="Custom backup hours"
                    placeholder="Custom"
                    className={`w-full h-full min-h-[38px] px-2.5 pr-6 text-xs font-mono font-bold text-center border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4EAA]/20 transition-all ${
                      isCustomHoursActive
                        ? "bg-[#1F4EAA] text-white border-[#1F4EAA] shadow-sm placeholder:text-white/70"
                        : "bg-white text-[#0F172A] border-[#E2E8F0] focus:border-[#1F4EAA] placeholder:text-zinc-400"
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono ${
                      isCustomHoursActive ? "text-white/80" : "text-zinc-400"
                    }`}
                  >
                    h
                  </span>
                </div>
              </div>
            </div>

            {/* Appliances Grid */}
            <div className="space-y-2.5">
              <span className="block text-xs font-mono uppercase tracking-wider font-bold text-[#0F172A] mb-2">
                Select Appliances
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {appliances.map((item) => {
                  const isActive = item.qty > 0;
                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                        isActive
                          ? "bg-white border-[#1F4EAA]/40 shadow-sm"
                          : "bg-white/60 border-[#E2E8F0]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] font-mono text-[#64748B]">{item.watts}W each</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Decrease ${item.name}`}
                          className="w-7 h-7 rounded-lg bg-[#F1F5F9] hover:bg-zinc-200 text-[#0F172A] flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-mono font-bold text-[#0F172A]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Increase ${item.name}`}
                          className="w-7 h-7 rounded-lg bg-[#1F4EAA] hover:bg-[#183D88] text-white flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Add Custom Appliance */}
            <form
              onSubmit={addCustomAppliance}
              className="p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Custom appliance (e.g. Water Pump)"
                className="w-full sm:flex-1 h-11 px-3.5 text-xs sm:text-sm font-medium bg-[#F8FAFC] text-[#0F172A] placeholder:text-zinc-400 border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#1F4EAA] focus:ring-4 focus:ring-[#1F4EAA]/10 transition-all"
              />
              <input
                type="number"
                min={1}
                value={customWatts}
                onChange={(e) => setCustomWatts(e.target.value)}
                placeholder="Watts (e.g. 750)"
                className="w-full sm:w-36 h-11 px-3.5 text-xs sm:text-sm font-medium bg-[#F8FAFC] text-[#0F172A] placeholder:text-zinc-400 border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#1F4EAA] focus:ring-4 focus:ring-[#1F4EAA]/10 transition-all"
              />
              <button
                type="submit"
                className="w-full sm:w-auto h-11 px-5 bg-[#1F4EAA] hover:bg-[#183D88] text-white text-xs font-headline font-bold uppercase tracking-wider rounded-lg transition-colors shrink-0 shadow-sm"
              >
                + Add
              </button>
            </form>
          </div>

          {/* Right: Live Recommendation Panel */}
          <div className="lg:col-span-5 bg-[#0B0F19] text-white rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl h-full flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#3A6BC4] font-bold">
                Recommended System
              </span>
              <h3 className="mt-1 font-headline text-2xl font-bold text-white">
                Your Custom Power Setup
              </h3>

            {/* Live Totals */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="text-[11px] font-mono text-zinc-400 uppercase block">
                  Total Load
                </span>
                <span className="font-headline text-2xl font-extrabold text-white mt-1 block">
                  {results.totalWatts.toLocaleString()} W
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="text-[11px] font-mono text-zinc-400 uppercase block">
                  Daily Energy
                </span>
                <span className="font-headline text-2xl font-extrabold text-white mt-1 block">
                  {results.dailyKwh} kWh
                </span>
              </div>
            </div>

            {/* Hardware Recommendations */}
            <div className="mt-6 space-y-3">
              <div className="p-4 rounded-xl bg-[#1F4EAA]/15 border border-[#1F4EAA]/35 flex items-start gap-3">
                <Zap className="w-5 h-5 text-[#3A6BC4] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-400 block">
                    Solar Generator Unit
                  </span>
                  <span className="text-sm font-bold text-white">
                    {results.totalWatts > 0 ? results.solarGenerator : "Select appliances to size"}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-3">
                <BatteryCharging className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-400 block">
                    Battery Bank (Lithium &amp; NMC)
                  </span>
                  <span className="text-sm font-bold text-white">
                    {results.totalWatts > 0 ? results.batteryBuild : "—"}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-3">
                <Sun className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-400 block">
                    Suggested Solar Panels
                  </span>
                  <span className="text-sm font-bold text-white">
                    {results.totalWatts > 0
                      ? `${results.panelCount}x 550W Monocrystalline Panels`
                      : "—"}
                  </span>
                </div>
              </div>

              {/* Estimated Package Total */}
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <span className="text-[10px] font-mono uppercase text-emerald-300 block">
                  Estimated Package Total
                </span>
                <span className="font-headline text-xl sm:text-2xl font-extrabold text-white mt-1 block">
                  {results.estimateRange}
                </span>
                <span className="text-[11px] text-zinc-400 mt-1 block">
                  Custom-built to order. Final quote depends on your exact battery voltage/capacity
                  choice and delivery location across Nigeria (excludes installation).
                </span>
              </div>
            </div>
            </div>

            {/* CTAs — Filled vs Outlined hierarchy + icon-fly (Equal Height) */}
            <div className="mt-7 flex flex-col gap-3">
              <Link
                href={{
                  pathname: "/contact",
                  query: {
                    division: "power",
                    buildType: "Solar Generator (Custom Build)",
                    load: `${results.totalWatts}W`,
                    hours: `${backupHours}h`,
                    energy: `${results.dailyKwh}kWh`,
                    system: results.solarGenerator,
                    battery: results.batteryBuild,
                    estimate: results.estimateRange,
                    appliances: activeItemsList || "Custom Setup",
                  },
                }}
                className="group w-full h-11 px-5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <span>Request Quote for This Setup</span>
                <span className="inline-flex overflow-hidden">
                  <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                </span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full h-11 px-5 bg-transparent hover:bg-white/10 text-white border border-white/30 font-headline text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all"
              >
                <span className="inline-flex overflow-hidden">
                  <MessageSquare className="w-3.5 h-3.5 icon-fly" />
                </span>
                <span>Send Sizing via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
