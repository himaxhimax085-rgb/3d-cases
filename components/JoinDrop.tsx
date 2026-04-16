"use client";

import { useState, useRef } from "react";

/**
 * JoinDrop — waitlist CTA section.
 * Pixel-perfect match of original function I (pos ~58000 in 5baabc9d998219fd.js).
 */
export function JoinDrop() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [emailBlurred, setEmailBlurred] = useState(false);
  const [hovered, setHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isValid = email.length > 0 && email.includes("@");
  const canSubmit = isValid && agreed && !submitted && !submitting;

  /* Email validation on blur */
  const emailError = emailBlurred && email.length > 0 && !email.includes("@");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
      setSubmitting(false);
    }, 800);
  }

  return (
    <section
      id="join-drop"
      className="relative w-full bg-white text-[#0e0f11]"
    >
      <div className="relative flex min-h-screen w-full flex-col items-center px-[1rem] pb-[1.25rem] pt-0 md:px-[1.25rem] lg:h-[102.0625rem] lg:min-h-0 lg:pb-0 lg:pt-0">
        <div className="relative mx-auto flex w-full flex-col items-center">
          {/* Spacer (mobile) */}
          <div
            className="h-[clamp(11.875rem,30vw,16.125rem)] w-full lg:hidden"
            aria-hidden="true"
          />

          {/* Title: BECOME SOMEONE POWERFUL */}
          <div className="flex w-full max-w-[21.4375rem] flex-col items-center gap-0 text-center uppercase leading-none text-[#ff3a1f] lg:absolute lg:left-1/2 lg:top-[16.125rem] lg:max-w-[23.5625rem] lg:-translate-x-1/2">
            <p className="font-druk text-[3rem] leading-[0.76] max-[375px]:text-[2.5rem] lg:text-[4.5rem] lg:leading-[0.75]">
              BECOME
            </p>
            <div className="-mt-[1rem] flex items-baseline justify-center gap-[0.0625rem] text-[3rem] leading-[0.76] max-[375px]:text-[2.5rem] sm:-mt-[1.375rem] lg:text-[4.5rem] lg:leading-[0.75]">
              <span className="font-druk-wide">SOM</span>
              <span className="font-druk">EONE</span>
            </div>
            <p className="!pt-[0.125rem] font-druk text-[3rem] leading-[0.76] max-[375px]:text-[2.5rem] lg:text-[4.5rem] lg:leading-[0.75]">
              POWERFUL
            </p>
          </div>

          {/* Subtitle */}
          <p
            className="max-w-[21.4375rem] text-center font-diatype-mono text-[0.875rem] font-medium uppercase leading-[1.3] text-[#0e0f11] lg:absolute lg:left-1/2 lg:top-[29rem] lg:mt-0 lg:max-w-[22.375rem] lg:leading-[1.14] lg:-translate-x-1/2"
            style={{ marginTop: "24px" }}
          >
            <span className="block">
              DON&apos;T JUST WATCH. COMMAND THE DROP.
            </span>
            <span className="block lg:inline">
              JOIN THE WAITLIST FOR PRIORITY ACCESS
            </span>
            <span className="block lg:hidden">TO THE FIRST RITUAL.</span>
            <span className="hidden lg:inline"> TO THE FIRST RITUAL.</span>
          </p>

          {/* Form */}
          <form
            className="flex w-full max-w-[21.4375rem] flex-col lg:absolute lg:left-1/2 lg:top-[35.125rem] lg:mt-0 lg:max-w-[34.5rem] lg:-translate-x-1/2"
            style={{ marginTop: "32px" }}
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col">
              {/* FloatingLabelInput — exact match of original (module 53993) */}
              <div className="relative">
                <input
                  ref={inputRef}
                  type="email"
                  id="join-drop-email"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailBlurred(true)}
                  className={`peer flex h-[4.6875rem] w-full rounded-[0.25rem] border font-diatype-mono text-[0.875rem] uppercase leading-[0.875rem] tracking-[0.02em] text-[#0e0f11] placeholder:text-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,58,31,0.2)] ${
                    emailError
                      ? "border-[#ff3a1f] bg-[rgba(255,58,31,0.05)]"
                      : "border-[#ffe6dc] bg-white"
                  }`}
                  style={{
                    paddingTop: "30px",
                    paddingBottom: "14px",
                    paddingLeft: "24px",
                    paddingRight: "24px",
                  }}
                  placeholder=" "
                  autoComplete="email"
                />
                <label
                  htmlFor="join-drop-email"
                  className="pointer-events-none absolute top-1/2 -translate-y-1/2 font-diatype-mono text-[0.875rem] uppercase leading-[1] text-[#C7ACA3] transition-all duration-200 ease-out peer-focus:top-[14px] peer-focus:translate-y-0 peer-focus:text-[0.75rem] peer-[:not(:placeholder-shown)]:top-[14px] peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[0.75rem]"
                  style={{ left: "24px" }}
                >
                  EMAIL ADDRESS
                </label>
                {emailError && (
                  <div
                    className="flex items-center gap-[6px] font-diatype-mono text-[10px] uppercase tracking-[0.12em] text-[#ff3a1f]"
                    style={{ marginTop: "6px" }}
                  >
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <circle cx="8" cy="8" r="7" stroke="#FF3A1F" strokeWidth="1.5" />
                      <line x1="8" y1="4" x2="8" y2="9" stroke="#FF3A1F" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="8" cy="12" r="1" fill="#FF3A1F" />
                    </svg>
                    <span>INVALID EMAIL ADDRESS</span>
                  </div>
                )}
              </div>

              {/* AnimatedCheckbox — exact match of original (module 74852) */}
              <div
                className="flex items-start gap-[0.5rem]"
                style={{ marginTop: "12px" }}
              >
                <div className="relative h-[1rem] w-[1rem] flex-shrink-0">
                  <input
                    type="checkbox"
                    id="join-drop-privacy"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="peer h-[1rem] w-[1rem] cursor-pointer appearance-none rounded-[0.125rem] border border-[#ffe6dc] bg-white transition-colors duration-200 checked:border-[#ff3a1f] checked:bg-[#ff3a1f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,58,31,0.25)]"
                  />
                  <svg
                    className="pointer-events-none absolute left-0 top-0 h-[1rem] w-[1rem] text-white"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4 8L7 11L12 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        opacity: agreed ? 1 : 0,
                        transition: "opacity 0.1s",
                      }}
                    />
                  </svg>
                </div>
                <label
                  htmlFor="join-drop-privacy"
                  className="max-w-[19.9375rem] cursor-pointer font-diatype-mono text-[0.875rem] uppercase leading-[1.3] text-[#C7ACA3] lg:max-w-[33rem]"
                >
                  I accept the{" "}
                  <a
                    href="/tos#privacy"
                    className="pointer-events-auto text-[#ff3a1f] underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,58,31,0.25)]"
                  >
                    Privacy Policy
                  </a>{" "}
                  and want to receive SŌM news.
                </label>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={submitted || submitting}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className={`group h-[3.625rem] w-full gap-[0.375rem] rounded-[0.25rem] bg-[#ff3a1f] font-diatype-mono text-[0.875rem] font-normal uppercase tracking-[-0.02625rem] text-white shadow-none transition-[background-color,color] duration-300 hover:bg-[#ff3a1f] hover:text-white ${
                !canSubmit ? "cursor-not-allowed opacity-40" : ""
              }`}
              style={{ marginTop: "28px" }}
            >
              <span className="inline-flex items-center gap-[0.375rem]">
                <span>{submitting ? "SUBMITTING" : "JOIN WAITLIST"}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-[1.16em] w-[1em] items-center justify-center will-change-transform"
                  style={{
                    transition:
                      "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    transform:
                      hovered && canSubmit
                        ? "rotate(-45deg)"
                        : "rotate(0deg)",
                  }}
                >
                  →
                </span>
              </span>
            </button>

            {/* Success message */}
            {submitted && (
              <div className="relative z-[41] !mt-[1rem] flex items-center justify-between rounded-[0.25rem] border border-[rgba(14,15,17,0.04)] bg-[#F5FFE2] !p-[1.25rem]">
                <div className="flex items-center gap-[1rem]">
                  <div className="flex flex-col gap-[0.25rem] font-diatype-mono text-[0.875rem] uppercase leading-[1.16] tracking-[-0.02625rem]">
                    <span className="text-[#98AA76]">YOU ARE ON THE LIST</span>
                    <span className="text-[#4C9F00]">
                      WE&apos;LL REACH OUT SOON. PRIORITY ACCESS IS YOURS
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Error message */}
            {error && !submitted && (
              <div
                role="alert"
                className="relative z-[41] !mt-[1rem] flex items-center gap-3 rounded-[0.25rem] border border-[#ff3a1f] bg-white !px-[1rem] !py-[0.75rem] font-diatype-mono text-[0.75rem] uppercase tracking-[0.12em] text-[#ff3a1f]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#ff3a1f]" />
                {error}
              </div>
            )}
          </form>
        </div>

        {/* Bottle placeholder */}
        <div
          id="join-drop-bottle"
          className="pointer-events-none mx-auto mt-[3.5rem] h-[12rem] w-[9rem] md:mt-[4rem] md:h-[14rem] md:w-[11rem] lg:absolute lg:left-1/2 lg:top-[65.4375rem] lg:mt-0 lg:h-[25.0625rem] lg:w-[20.625rem] lg:-translate-x-1/2 lg:-translate-y-1/2"
          aria-hidden="true"
        />

        {/* Bottom footer text */}
        <div className="mt-auto w-full max-w-[21.4375rem] pb-[1.25rem] md:max-w-[22.375rem] xl:absolute xl:left-[1.25rem] xl:right-[1.25rem] xl:top-[63.875rem] xl:mt-0 xl:w-auto xl:max-w-none xl:pb-0">
          {/* Mobile: two columns */}
          <div className="flex w-full items-start justify-between text-[0.875rem] uppercase leading-[1.2] tracking-[-0.02rem] text-[rgba(14,15,17,0.32)] xl:hidden">
            <div className="text-left font-diatype-mono">
              <p>GET SŌM(E)</p>
              <p>POWER</p>
            </div>
            <div className="text-right font-diatype-mono">
              <p>COMING SOON</p>
              <p>2026</p>
            </div>
          </div>
          {/* Desktop: 4 columns */}
          <div className="hidden w-full font-diatype-mono text-[1rem] uppercase leading-[1.2] tracking-[-0.02rem] text-[rgba(14,15,17,0.32)] xl:grid xl:grid-cols-4 xl:items-end">
            <div className="whitespace-nowrap">
              <p>PERFORMANCE IS</p>
              <p>CULTURE //</p>
            </div>
            <p className="whitespace-nowrap text-center">GET SŌM(e) POWER</p>
            <p className="whitespace-nowrap text-center">COMING SOON</p>
            <p className="whitespace-nowrap text-right">2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}
