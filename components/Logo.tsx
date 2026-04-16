"use client";

/* ─── Logo — matches original module 95749 ─── */

interface LogoProps {
  className?: string;
  symbolSrc?: string;
  altSymbolSrc?: string;
  symbolOpacity?: number;
}

export function Logo({
  className = "",
  symbolSrc = "/branding/logo-symbol.svg",
  altSymbolSrc,
  symbolOpacity = 1,
}: LogoProps) {
  return (
    <div className={`relative flex h-[56px] items-center gap-[8px] ${className}`}>
      {/* Symbol */}
      {altSymbolSrc ? (
        <div className="relative h-[2.5625rem] w-[3.3125rem]">
          <img
            src={symbolSrc}
            alt=""
            className="absolute inset-0 h-full w-full transition-opacity duration-300"
            style={{ opacity: symbolOpacity }}
          />
          <img
            src={altSymbolSrc}
            alt=""
            className="absolute inset-0 h-full w-full transition-opacity duration-300"
            style={{ opacity: 1 - symbolOpacity }}
          />
        </div>
      ) : (
        <img
          src={symbolSrc}
          alt=""
          className="h-[2.5625rem] w-[3.3125rem]"
        />
      )}
{/* Wordmark removed */}
    </div>
  );
}
