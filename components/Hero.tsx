"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

/* ─── animation variants (from original: m & p) ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};
const ease = [0.25, 0.1, 0.25, 1] as const;

interface HeroProps {
  holdAnimation?: boolean;
}

/* ─── Inner hero content (original function f) ─── */
function HeroContent({ holdAnimation = false }: HeroProps) {
  const animState = holdAnimation ? "hidden" : "visible";

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      data-section="hero"
    >
      {/* Union watermark — original uses CSS mask, NOT <img> */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[300px] -translate-x-1/2 -translate-y-1/2 sm:top-[170px] sm:translate-y-0 sm:w-[420px] lg:top-[170px] lg:w-[42.8125rem]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, rgba(255,230,220,0.35) 0%, rgba(255,230,220,0) 75%)",
          WebkitMaskImage: "url('/branding/Union.svg')",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          WebkitMaskSize: "contain",
          maskImage: "url('/branding/Union.svg')",
          maskRepeat: "no-repeat",
          maskPosition: "center",
          maskSize: "contain",
          aspectRatio: "685 / 848",
        }}
      />

      {/* Text annotations */}
      <div className="relative z-10 h-full">
        {/* Left text */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={animState}
          transition={{ duration: 0.8, delay: 0.6, ease }}
          className="absolute left-[8%] top-[26%] max-w-[260px] text-left font-diatype-mono text-[12px] uppercase leading-[1.14] text-white sm:max-w-[320px] lg:left-[25%] lg:top-[418px] lg:max-w-[228px] lg:text-[14px] lg:font-medium [@media(min-width:1024px)_and_(max-height:900px)]:top-[360px] [@media(min-width:1024px)_and_(max-height:800px)]:top-[330px]"
        >
          <span className="block lg:hidden">FUNCTIONAL DAILY ELIXIR</span>
          <span className="block lg:hidden">FOR PEAK MENTAL FOCUS AND</span>
          <span className="block lg:hidden">PHYSICAL STAMINA</span>
          <span className="hidden lg:block">PURE FUNCTIONAL ELIXIR</span>
          <span className="hidden lg:block">FOR PEAK MENTAL FOCUS AND</span>
          <span className="hidden lg:block">PHYSICAL STAMINA</span>
        </motion.p>

        {/* Right text */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={animState}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="absolute right-[8%] top-1/2 max-w-[260px] -translate-y-1/2 text-right font-diatype-mono text-[12px] uppercase leading-[1.14] text-white sm:max-w-[320px] lg:left-[62%] lg:top-[653px] lg:right-auto lg:translate-y-0 lg:max-w-[228px] lg:text-[14px] lg:font-medium [@media(min-width:1024px)_and_(max-height:900px)]:top-[560px] [@media(min-width:1024px)_and_(max-height:800px)]:top-[520px]"
        >
          <span className="block lg:hidden">DAILY RITUAL TO</span>
          <span className="block lg:hidden">UNLOCK VITALITY AND</span>
          <span className="block lg:hidden">YOUR INNER DRIVE</span>
          <span className="hidden lg:block">A DAILY RITUAL DESIGNED TO</span>
          <span className="hidden lg:block">UNLOCK VITALITY AND SUSTAIN</span>
          <span className="hidden lg:block">YOUR INNER DRIVE</span>
        </motion.p>

        {/* Bottom center text */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={animState}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="absolute bottom-[22%] left-1/2 -translate-x-1/2 text-center lg:bottom-[70px]"
        >
          <p className="max-w-[360px] font-diatype-mono text-[12px] uppercase leading-[1.14] text-[var(--color-som-orange-light)] lg:text-[14px] lg:font-medium">
            CRAFTED FROM NATURAL ORIGINS TO DELIVER HIGH-LEVEL COGNITIVE
            PERFORMANCE
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Hero section (exact from original) ─── */
export function Hero({ holdAnimation = false }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative h-[160vh] sm:h-[200vh] lg:h-auto"
    >
      {/* Background image */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[180vh] overflow-hidden sm:h-[200vh] lg:inset-0 lg:h-full">
        <img
          src="/images/heroRed.webp"
          alt=""
          className="absolute top-0 h-full max-w-none object-cover lg:hidden"
          style={{ width: "100%", left: "0%" }}
        />
        <img
          src="/images/heroRed.webp"
          alt=""
          className="hidden h-full w-full scale-100 object-cover lg:block"
          style={{ objectPosition: "50% 15%" }}
        />
      </div>

      {/* Top gradient (mobile only) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 lg:hidden"
        style={{
          height: "6rem",
          background:
            "linear-gradient(to bottom, rgb(160, 20, 7) 0%, rgba(160, 20, 7, 0.6) 40%, rgba(160, 20, 7, 0) 100%)",
        }}
      />

      {/* Bottom gradient (mobile) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[35vh] bg-gradient-to-b from-transparent via-[#ff3a1f]/55 to-[#ff3a1f] md:h-[45vh] md:via-[#ff3a1f]/65 lg:hidden" />

      {/* Bottom gradient (desktop) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden h-[40vh] bg-gradient-to-b from-transparent via-[#ff3a1f]/50 to-[#ff3a1f] lg:block" />

      {/* Main content (h-screen viewport) */}
      <div className="relative h-screen">
        <HeroContent holdAnimation={holdAnimation} />
      </div>

      {/* Mobile: blur text + "Reclaiming..." paragraph (below fold) */}
      <div className="lg:hidden" style={{ paddingBottom: "3rem" }}>
        <div className="flex justify-center">
          <img
            src="/images/2-blur-text-no-bg.webp"
            alt=""
            aria-hidden="true"
            className="block w-[120vw] max-w-none shrink-0"
          />
        </div>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="max-w-[25rem] px-4 text-center font-diatype text-[1rem] font-medium leading-[1.14] tracking-[-0.4px] text-[#FFE6DC] sm:max-w-[28rem] sm:text-[1.25rem]"
          style={{ margin: "96px auto 0" }}
        >
          {["Reclaiming the sacred elixir. Ancient SOMA,", "recoded for human performance."].map((line) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                variants={{
                  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                }}
                transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.p>
      </div>

      {/* Desktop: blur text + "Reclaiming..." paragraph (below fold) */}
      <div className="hidden lg:flex lg:flex-col lg:items-center" style={{ paddingBottom: "3rem" }}>
        <img
          src="/images/2-blur-text-no-bg.webp"
          alt=""
          aria-hidden="true"
          className="block w-[85%] xl:w-[75%] 2xl:w-[65%]"
        />
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="max-w-[25rem] px-4 text-center font-diatype text-[1rem] font-medium leading-[1.14] tracking-[-0.4px] text-white sm:max-w-[28rem] sm:text-[1.25rem] lg:text-[1.25rem]"
          style={{ margin: "96px auto 0" }}
        >
          {["Reclaiming the sacred elixir. Ancient SOMA,", "recoded for human performance."].map((line) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                variants={{
                  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                }}
                transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.p>
      </div>
    </section>
  );
}
