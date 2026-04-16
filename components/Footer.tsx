"use client";

export function Footer() {
  const footerVars = {
    "--watermark-size": "clamp(7rem, 11vw, 13rem)",
    "--watermark-top": "clamp(22rem, 28vw, 42rem)",
    "--watermark-offset": "clamp(6rem, 12vw, 16.5rem)",
    "--watermark-gap": "0rem",
    "--watermark-bar-gap": "clamp(2rem, 4vw, 5rem)",
    "--watermark-block-height":
      "calc(var(--watermark-size) + var(--watermark-size) + var(--watermark-size) + var(--watermark-gap) + var(--watermark-gap))",
    "--bar-height": "3.625rem",
    "--bar-bottom": "clamp(1.5rem, 3vw, 3rem)",
    "--consistency-section-height": "clamp(20rem, 33.54vw, 644px)",
  } as React.CSSProperties;

  const mobileBottomOffset = "calc(20rem + clamp(1.5rem, 4vw, 2.5rem))";

  const badges = [1, 2, 3, 4, 5];

  const navLinks = [
    { label: "Privacy Policy", href: "/policies/privacy-policy" },
    { label: "Refund Policy", href: "/policies/refund-policy" },
    { label: "Shipping Policy", href: "/policies/shipping-policy" },
    { label: "Terms of Service", href: "/policies/terms-of-service" },
  ];

  return (
    <footer
      className="relative m-0 w-full overflow-clip bg-white p-0"
      role="contentinfo"
    >
      <style>{`
        .contacts-trigger:hover .contacts-popup {
          opacity: 1;
          pointer-events: auto;
        }
      `}</style>

      {/* ==================== DESKTOP FOOTER ==================== */}
      <div
        className="relative hidden w-full md:block"
        style={{
          ...footerVars,
          minHeight:
            "calc(var(--watermark-top) + var(--watermark-block-height) + var(--watermark-bar-gap) + var(--bar-height) + var(--bar-bottom) + var(--consistency-section-height))",
        }}
      >
        {/* Sun background — original: absolute inset-0 overflow-hidden wrapper */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/footer-sun.webp"
            alt=""
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              width: "140%",
              maxWidth: "none",
              height: "250%",
              top: "-13%",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 5%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 5%)",
            }}
          />
        </div>

        {/* "Beyond" watermark */}
        <img
          src="/images/beyond.webp"
          alt="Beyond"
          className="absolute left-0 w-full z-[1] pointer-events-none"
          style={{ top: "var(--watermark-top)" }}
        />

        {/* Glassmorphism nav bar */}
        <div
          className="absolute left-0 right-0 z-10 flex items-center justify-between px-8"
          style={{
            height: "var(--bar-height)",
            bottom:
              "calc(var(--bar-bottom) + var(--consistency-section-height))",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            borderBottom: "1px solid rgba(255,255,255,0.16)",
            background: "rgba(255,255,255,0.16)",
            backdropFilter: "blur(2px)",
            WebkitBackdropFilter: "blur(2px)",
          }}
        >
          {/* Left: Contacts */}
          <div className="contacts-trigger relative cursor-pointer">
            <span className="text-black text-xs tracking-widest uppercase font-light">
              Contacts
            </span>
            {/* Contacts popup */}
            <div
              className="contacts-popup absolute bottom-full left-0 mb-2 opacity-0 pointer-events-none transition-opacity duration-300 z-50"
              style={{
                background: "rgba(0,0,0,0.75)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderRadius: "0.75rem",
                padding: "1.25rem 1.5rem",
                minWidth: "14rem",
              }}
            >
              <p className="text-white/60 text-[0.65rem] uppercase tracking-widest mb-1">
                For all inquiries
              </p>
              <a
                href="mailto:hello@drinksom.eu"
                onClick={(e) => e.preventDefault()}
                className="text-white text-sm hover:underline block mb-3"
              >
                hello@drinksom.eu
              </a>
              <div className="flex gap-6">
                <div>
                  <p className="text-white/60 text-[0.65rem] uppercase tracking-widest mb-0.5">
                    Tiktok
                  </p>
                  <a
                    href="https://tiktok.com/@drink.som"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.preventDefault()}
                    className="text-white text-sm hover:underline"
                  >
                    @drink.som
                  </a>
                </div>
                <div>
                  <p className="text-white/60 text-[0.65rem] uppercase tracking-widest mb-0.5">
                    Instagram
                  </p>
                  <a
                    href="https://instagram.com/drink.som"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.preventDefault()}
                    className="text-white text-sm hover:underline"
                  >
                    @drink.som
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Center: Nav links */}
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-black text-xs tracking-widest uppercase font-light hover:opacity-70 transition-opacity"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Credit */}
          <span className="text-black text-xs tracking-widest uppercase font-light">
            Website by .RAW
          </span>
        </div>

        {/* Bottom gradient section */}
        <div
          className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-end pb-10 z-10"
          style={{
            height: "var(--consistency-section-height)",
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(160,20,7,1) 100%)",
          }}
        >
          {/* Badges */}
          <div className="flex items-center gap-4 mb-6">
            {badges.map((n) => (
              <img
                key={n}
                src={`/badges/badge-${n}.svg`}
                alt={`Badge ${n}`}
                className="h-[40px] w-[32px] object-contain"
              />
            ))}
          </div>

          {/* Tagline */}
          <p className="text-white text-center text-sm tracking-widest uppercase font-light leading-relaxed">
            Consistency is the ritual.
            <br />
            Ritual is SŌM.
          </p>
        </div>
      </div>

      {/* ==================== MOBILE FOOTER ==================== */}
      <div
        className="relative block md:hidden w-full overflow-hidden"
        style={{
          height: "96rem",
          ...footerVars,
        }}
      >
        {/* Sun background (mobile) */}
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: "300%",
            bottom: "-10rem",
          }}
        >
          <img
            src="/images/footer-sun.webp"
            alt=""
            className="w-full h-auto object-cover"
          />
        </div>

        {/* "Beyond" text (mobile) — single combined image */}
        <div className="absolute left-1/2 -translate-x-1/2 w-[90%] z-[1] pointer-events-none"
          style={{ top: "var(--watermark-top)" }}
        >
          <img
            src="/images/Beyond-text.webp"
            alt="Beyond"
            className="w-full h-auto"
          />
        </div>

        {/* Glassmorphism bar (mobile) */}
        <div
          className="absolute left-0 right-0 z-10 flex px-5"
          style={{
            height: "8rem",
            bottom: mobileBottomOffset,
            borderTop: "1px solid rgba(255,255,255,0.16)",
            borderBottom: "1px solid rgba(255,255,255,0.16)",
            background: "rgba(255,255,255,0.16)",
            backdropFilter: "blur(2px)",
            WebkitBackdropFilter: "blur(2px)",
          }}
        >
          {/* Left: Nav links stacked */}
          <div className="flex flex-col justify-center gap-1.5 flex-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white text-[0.6rem] tracking-widest uppercase font-light hover:opacity-70 transition-opacity"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Contacts + credit */}
          <div className="flex flex-col justify-center items-end gap-1.5">
            <div className="contacts-trigger relative cursor-pointer">
              <span className="text-white text-[0.6rem] tracking-widest uppercase font-light">
                Contacts
              </span>
              {/* Contacts popup (mobile) */}
              <div
                className="contacts-popup absolute bottom-full right-0 mb-2 opacity-0 pointer-events-none transition-opacity duration-300 z-50"
                style={{
                  background: "rgba(0,0,0,0.75)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  borderRadius: "0.75rem",
                  padding: "1rem 1.25rem",
                  minWidth: "12rem",
                }}
              >
                <p className="text-white/60 text-[0.6rem] uppercase tracking-widest mb-1">
                  For all inquiries
                </p>
                <a
                  href="mailto:hello@drinksom.eu"
                  onClick={(e) => e.preventDefault()}
                  className="text-white text-xs hover:underline block mb-2"
                >
                  hello@drinksom.eu
                </a>
                <div className="flex gap-4">
                  <div>
                    <p className="text-white/60 text-[0.6rem] uppercase tracking-widest mb-0.5">
                      Tiktok
                    </p>
                    <a
                      href="https://tiktok.com/@drink.som"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.preventDefault()}
                      className="text-white text-xs hover:underline"
                    >
                      @drink.som
                    </a>
                  </div>
                  <div>
                    <p className="text-white/60 text-[0.6rem] uppercase tracking-widest mb-0.5">
                      Instagram
                    </p>
                    <a
                      href="https://instagram.com/drink.som"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.preventDefault()}
                      className="text-white text-xs hover:underline"
                    >
                      @drink.som
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <span className="text-white text-[0.6rem] tracking-widest uppercase font-light">
              ©SOM. 2026
            </span>
            <span className="text-white text-[0.6rem] tracking-widest uppercase font-light">
              Website by .RAW
            </span>
          </div>
        </div>

        {/* Bottom gradient section (mobile) */}
        <div
          className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-end pb-8 z-10"
          style={{
            height: "20rem",
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(160,20,7,1) 100%)",
          }}
        >
          {/* Badges (mobile) */}
          <div className="flex items-center gap-3 mb-4">
            {badges.map((n) => (
              <img
                key={n}
                src={`/badges/badge-${n}.svg`}
                alt={`Badge ${n}`}
                className="h-[26px] w-[32px] object-contain"
              />
            ))}
          </div>

          {/* Tagline (mobile) */}
          <p className="text-white text-center text-[0.65rem] tracking-widest uppercase font-light leading-relaxed">
            Consistency is the ritual.
            <br />
            Ritual is SŌM.
          </p>
        </div>
      </div>
    </footer>
  );
}
