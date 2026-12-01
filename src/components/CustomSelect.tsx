"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  name: string;
  value: string;
  placeholder: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  className?: string;
}

export default function CustomSelect({
  id,
  name,
  value,
  placeholder,
  options,
  onChange,
  className = "",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full h-11 px-3.5 text-sm text-left bg-[#F8FAFC] border rounded-lg transition-all flex items-center justify-between gap-2 focus:outline-none ${
          open
            ? "border-[#1F4EAA] ring-2 ring-[#1F4EAA]/15 bg-white"
            : "border-zinc-300 hover:border-zinc-400 focus:border-[#1F4EAA] focus:ring-2 focus:ring-[#1F4EAA]/15 focus:bg-white"
        }`}
      >
        <span className={`truncate ${selectedOption ? "text-[#0F172A]" : "text-zinc-400"}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#1F4EAA]" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-[#E2E8F0] rounded-xl shadow-xl py-1.5 max-h-60 overflow-y-auto overscroll-contain animate-fade-in"
        >
          <button
            type="button"
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
            className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between transition-colors ${
              value === ""
                ? "bg-[#EBF2FF] text-[#1F4EAA] font-medium"
                : "text-zinc-400 hover:bg-[#F8FAFC]"
            }`}
          >
            <span className="truncate">{placeholder}</span>
            {value === "" && <Check className="w-4 h-4 text-[#1F4EAA] shrink-0" />}
          </button>

          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition-colors ${
                  isSelected
                    ? "bg-[#EBF2FF] text-[#1F4EAA] font-semibold"
                    : "text-[#0F172A] hover:bg-[#F8FAFC]"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="w-4 h-4 text-[#1F4EAA] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
