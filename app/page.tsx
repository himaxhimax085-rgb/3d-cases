"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { PowerPillars } from "@/components/PowerPillars";
import { Origin } from "@/components/Origin";
import { JoinDrop } from "@/components/JoinDrop";
import { Footer } from "@/components/Footer";
import { GrainOverlay } from "@/components/GrainOverlay";

/* Bottle3D must be dynamically imported — Three.js can't SSR */
const Bottle3D = dynamic(() => import("@/components/Bottle3D"), { ssr: false });

export default function Home() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isModelLoaded, setIsModelLoaded] = useState(false);

  const handleModelLoaded = useCallback(() => {
    setIsModelLoaded(true);
  }, []);

  const handleExitStart = useCallback(() => {
    setShowContent(true);
  }, []);

  const handleComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <>
      {/* Grain/noise texture overlay — always visible */}
      <GrainOverlay />

      {!loaderDone && (
        <Loader
          isModelLoaded={isModelLoaded}
          onExitStart={handleExitStart}
          onComplete={handleComplete}
        />
      )}

      <Nav visible={showContent} />

      {/* 3D Bottle — fixed overlay, always mounted for preloading */}
      <Bottle3D onModelLoaded={handleModelLoaded} />

      {/* Main content */}
      <main
        className="overflow-x-clip"
        style={{ opacity: showContent ? 1 : 0, transition: "opacity 0.5s ease" }}
      >
        {/* Hero + PowerPillars wrapper (original: div.relative.overflow-x-clip) */}
        <div id="power-pillars" className="relative overflow-x-clip">
          <Hero holdAnimation={!showContent} />
          <PowerPillars id="power-pillars-scroll" />
        </div>

        {/* Origin — image grid zoom */}
        <section className="relative min-h-screen">
          <Origin id="origin" />
        </section>

        {/* Join the Drop — waitlist CTA */}
        <JoinDrop />

        {/* Footer */}
        <div
          id="footer"
          className="relative"
          style={{
            background:
              "linear-gradient(to bottom, white 70%, rgb(160, 20, 7) 100%)",
          }}
        >
          <Footer />
        </div>

        {/* Infinite scroll bridge — mirrors hero visual for seamless Lenis loop */}
        <section
          id="infinite-hero"
          className="relative h-[100vh] w-full overflow-hidden"
          style={{ marginTop: "-4px", backgroundColor: "rgb(160, 20, 7)" }}
        >
          <img
            src="/images/heroRed.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "50% 15%" }}
          />
          {/* Bottom gradient matching footer→hero transition */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%]"
            style={{
              background: "linear-gradient(to top, rgb(160, 20, 7) 0%, transparent 100%)",
            }}
          />
        </section>
      </main>
    </>
  );
}
