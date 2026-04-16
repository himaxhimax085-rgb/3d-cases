"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Logo } from "./Logo";

/* ─── section colour mapping ─── */
interface SectionMeta {
  id: string;
  label: string;
  dark: boolean;
}

const SECTIONS: SectionMeta[] = [
  { id: "hero", label: "The Ritual", dark: true },
  { id: "power-pillars", label: "The Ritual", dark: true },
  { id: "power-pillars-scroll", label: "Power Pillars", dark: true },
  { id: "origin", label: "The Origin", dark: false },
  { id: "join-drop", label: "Join the Drop", dark: false },
];

interface NavProps {
  visible?: boolean;
}

export function Nav({ visible = true }: NavProps) {
  const [isDark, setIsDark] = useState(true); // j in original
  const [scrollPct, setScrollPct] = useState(0); // a in original
  const [sectionLabel, setSectionLabel] = useState("The Ritual"); // p in original
  const [linkAnim, setLinkAnim] = useState({ tiktok: false, instagram: false }); // O in original
  const [ctaHover, setCtaHover] = useState(false); // A in original
  const [mobileCTAHover, setMobileCTAHover] = useState(false); // M in original
  const [labelKey, setLabelKey] = useState(0); // g in original

  /* scroll progress (original uses rAF) */
  useEffect(() => {
    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollPct(Math.min(Math.max(window.scrollY / docHeight, 0), 1));
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  /* IntersectionObserver for section tracking */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
            const meta = SECTIONS.find((s) => s.id === entry.target.id);
            if (meta) {
              setIsDark(meta.dark);
              if (meta.label !== sectionLabel) {
                setSectionLabel(meta.label);
                setLabelKey((k) => k + 1);
              }
            }
          }
        });
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin: "-5% 0px -90% 0px",
      }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sectionLabel]);

  /* ─── derived styles (exact from original) ─── */
  // E = clip for progress bar
  const clipRight = Math.max(0, 100 - 100 * scrollPct);
  // S = progress bg, R = progress fill (using y ≈ isDark for simplicity)
  const progressBg = isDark ? "rgba(255,255,255,0.35)" : "#FFE6DC";
  const progressFill = isDark ? "rgba(255,255,255,0.85)" : "rgba(255,58,31,0.85)";
  // T = main text color
  const textColor = isDark ? "text-white" : "text-[#0e0f11]";
  // _ = link text color (k ≈ isDark in simplified version)
  const linkTextColor = isDark ? "text-white" : "text-[#0e0f11]";
  // L = social link base classes (exact from original)
  const socialLinkClass =
    "pointer-events-auto relative inline-block overflow-hidden pb-[0.1875rem] font-diatype-mono text-[12px] uppercase tracking-[-0.42px] transition-colors duration-300 sm:text-[14px]";
  // z = underline element classes
  const underlineClass = `pointer-events-none absolute bottom-0 left-0 h-[0.0625rem] w-full will-change-transform transition-[background-color] duration-300 ${
    isDark ? "bg-white" : "bg-[#0e0f11]"
  }`;
  // F = button bg
  const btnBg = isDark
    ? "bg-white text-[#0e0f11]"
    : "bg-[#0e0f11] text-white";

  const triggerAnim = (key: "tiktok" | "instagram") => {
    setLinkAnim((s) => ({ ...s, [key]: false }));
    window.requestAnimationFrame(() => {
      setLinkAnim((s) => ({ ...s, [key]: true }));
    });
  };
  const endAnim = (key: "tiktok" | "instagram") => {
    setLinkAnim((s) => ({ ...s, [key]: false }));
  };

  return (
    <header
      className={`pointer-events-none fixed top-0 left-0 right-0 w-full z-50 transition-colors duration-300 ${textColor}`}
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? undefined : "none",
        transition: "opacity 0.4s ease",
      }}
    >
      {/* ─── Progress bar (original: h-4 = 16px) ─── */}
      <div className="absolute left-[20px] right-[20px] top-[12px]">
        <div className="relative h-4 w-full">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `repeating-linear-gradient(to right, ${progressBg} 0, ${progressBg} 2px, transparent 2px, transparent 8px)`,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              clipPath: `inset(0 ${clipRight}% 0 0)`,
              backgroundImage: `repeating-linear-gradient(to right, ${progressFill} 0, ${progressFill} 2px, transparent 2px, transparent 8px)`,
            }}
          />
        </div>
      </div>

      {/* ─── Desktop Logo (top-left) ─── */}
      <div className="absolute left-[20px] top-[49px] hidden lg:block">
        <a href="/#hero" className="pointer-events-auto block">
          <Logo
            className={`${textColor} transition-colors duration-300`}
            symbolSrc="/branding/logo-symbol.svg"
            altSymbolSrc="/branding/logo-symbol-black.svg"
            symbolOpacity={isDark ? 1 : 0}
          />
        </a>
      </div>

      {/* ─── Desktop centre title (Power | Section Label) ─── */}
      <div className="absolute left-1/2 top-12 -translate-x-1/2 hidden lg:block">
        <div className="relative h-[97px] w-[336px]">
          {/* Section label (bottom) */}
          <p
            className={`absolute left-1/2 top-[62.87px] -translate-x-1/2 font-diatype-mono text-[14px] uppercase leading-[1.2] tracking-[-0.28px] transition-colors duration-300 whitespace-nowrap ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            {sectionLabel}
          </p>

          {/* Logo (top, centered) */}
          <a
            href="/#hero"
            className="pointer-events-auto absolute left-1/2 top-0 h-[31px] -translate-x-1/2 flex items-center justify-center"
          >
            <div className="relative h-[30.017px] w-[109.892px]">
              <img
                src="/branding/logo.png"
                alt="SOM"
                className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300"
                style={{ opacity: isDark ? 1 : 0 }}
              />
              <img
                src="/branding/logo.png"
                alt="SOM"
                className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300"
                style={{ opacity: isDark ? 0 : 1, filter: "brightness(0)" }}
              />
            </div>
          </a>

          {/* Divider (middle, rotated 90°) */}
          <div className="absolute left-1/2 top-[39px] h-[16px] w-[336px] -translate-x-1/2">
            <img
              src="/branding/title-divider.svg"
              alt=""
              className="absolute left-1/2 top-1/2 h-[336px] w-[16px] -translate-x-1/2 -translate-y-1/2 rotate-90 transition-opacity duration-300"
              style={{ opacity: isDark ? 1 : 0 }}
            />
            <img
              src="/branding/title-divider-orange.svg"
              alt=""
              className="absolute left-1/2 top-1/2 h-[336px] w-[16px] -translate-x-1/2 -translate-y-1/2 rotate-90 transition-opacity duration-300"
              style={{ opacity: isDark ? 0 : 1 }}
            />
          </div>
        </div>
      </div>

      {/* ─── Social links bar (fixed) ─── */}
      <div className="pointer-events-none fixed left-[20px] right-[20px] top-[49px] z-50 grid grid-cols-[1fr_auto_1fr] items-center lg:flex lg:justify-between lg:top-1/2 lg:-translate-y-1/2">
        {/* TikTok */}
        <a
          href="https://tiktok.com/@drink.som"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.preventDefault()}
          onMouseEnter={() => triggerAnim("tiktok")}
          onFocus={() => triggerAnim("tiktok")}
          className={`${socialLinkClass} justify-self-start ${linkTextColor}`}
        >
          TikTok
          <span
            aria-hidden="true"
            onAnimationEnd={() => endAnim("tiktok")}
            className={`${underlineClass} ${
              linkAnim.tiktok ? "animate-[navUnderlineSweep_900ms_ease-in-out]" : ""
            }`}
          />
        </a>

        {/* Mobile Logo (center) */}
        <a
          href="/#hero"
          className="pointer-events-auto justify-self-center lg:hidden"
        >
          <Logo
            className={`${textColor} scale-[0.9] origin-center transition-colors duration-300`}
            symbolSrc="/branding/logo-symbol.svg"
            altSymbolSrc="/branding/logo-symbol-black.svg"
            symbolOpacity={isDark ? 1 : 0}
          />
        </a>

        {/* Instagram */}
        <a
          href="https://instagram.com/drink.som"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.preventDefault()}
          onMouseEnter={() => triggerAnim("instagram")}
          onFocus={() => triggerAnim("instagram")}
          className={`${socialLinkClass} justify-self-end ${linkTextColor}`}
        >
          Instagram
          <span
            aria-hidden="true"
            onAnimationEnd={() => endAnim("instagram")}
            className={`${underlineClass} ${
              linkAnim.instagram ? "animate-[navUnderlineSweep_900ms_ease-in-out]" : ""
            }`}
          />
        </a>
      </div>

      {/* ─── Desktop CTA (top-right, hidden on mobile) ─── */}
      <div className="fixed right-[20px] top-[48px] hidden lg:block">
        <button
          onMouseEnter={() => setCtaHover(true)}
          onMouseLeave={() => setCtaHover(false)}
          className={`pointer-events-auto group relative h-[58px] w-[150px] rounded-[4px] font-diatype-mono text-[14px] uppercase tracking-[-0.42px] transition-[background-color,color] duration-300 ease-out ${btnBg}`}
        >
          <span className="absolute inset-0 flex items-center justify-center gap-[6px]">
            <img
              src="/branding/cta-line.svg"
              alt=""
              className={`h-[10px] w-[0.01px] transition-[filter] duration-300 ${isDark ? "" : "invert"}`}
            />
            <span>JOIN WAITLIST</span>
            <span
              aria-hidden="true"
              className={`inline-flex h-[1.16em] w-[1em] items-center justify-center will-change-transform ${
                isDark ? "text-white" : "text-[#0e0f11]"
              }`}
              style={{
                transition: "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                transform: ctaHover ? "rotate(-45deg)" : "rotate(0deg)",
              }}
            >
              →
            </span>
          </span>
        </button>
      </div>

      {/* ─── Mobile CTA (bottom floating, hidden on desktop) ─── */}
      <div
        className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 lg:hidden transition-opacity duration-300 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          pointerEvents: visible ? "auto" : "none",
        }}
      >
        <button
          onMouseEnter={() => setMobileCTAHover(true)}
          onMouseLeave={() => setMobileCTAHover(false)}
          className={`pointer-events-auto group flex h-[3.625rem] items-center justify-center gap-[0.375rem] rounded-[0.25rem] !px-[0.875rem] font-diatype-mono text-[0.875rem] uppercase tracking-[-0.02625rem] shadow-lg transition-[background-color,color] duration-300 ease-out ${btnBg}`}
        >
          <span>JOIN WAITLIST</span>
          <span
            aria-hidden="true"
            className="inline-flex h-[1.16em] w-[1em] items-center justify-center will-change-transform"
            style={{
              transition: "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              transform: mobileCTAHover ? "rotate(-45deg)" : "rotate(0deg)",
            }}
          >
            →
          </span>
        </button>
      </div>
    </header>
  );
}
