import React from "react";

export const PaperClip: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 100 200"
    className={`w-12 h-24 drop-shadow-md ${className}`}
    preserveAspectRatio="none"
  >
    <path
      d="M30,140 L30,50 C30,22.4 52.4,0 80,0 C107.6,0 130,22.4 130,50 L130,150 C130,188.6 98.6,220 60,220 C21.4,220 -10,188.6 -10,150 L-10,50"
      fill="none"
      stroke="#a3a3a3"
      strokeWidth="12"
      strokeLinecap="round"
      transform="scale(0.6) translate(20, 0)"
    />
    <path
      d="M30,140 L30,50 C30,22.4 52.4,0 80,0 C107.6,0 130,22.4 130,50 L130,150 C130,188.6 98.6,220 60,220 C21.4,220 -10,188.6 -10,150 L-10,50"
      fill="none"
      stroke="#e5e5e5"
      strokeWidth="4"
      strokeLinecap="round"
      transform="scale(0.6) translate(20, 0)"
    />
  </svg>
);

export const BinderClip: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg viewBox="0 0 100 120" className={`w-20 h-24 ${className}`}>
    {/* Metal handles */}
    <path
      d="M15,60 L15,10 C15,5 20,0 25,0 L75,0 C80,0 85,5 85,10 L85,60"
      fill="none"
      stroke="#666"
      strokeWidth="4"
    />
    <path
      d="M25,0 L25,30 M75,0 L75,30"
      fill="none"
      stroke="#666"
      strokeWidth="4"
    />

    {/* Black body */}
    <rect
      x="10"
      y="50"
      width="80"
      height="60"
      rx="5"
      fill="#333"
      stroke="#111"
      strokeWidth="2"
    />
    <path d="M10,80 L90,80" stroke="#444" strokeWidth="2" />
  </svg>
);

export const WashiTape: React.FC<{ className?: string; color?: string }> = ({
  className = "",
  color = "#e0e0e0",
}) => (
  <div
    className={`absolute h-8 w-24 opacity-80 ${className}`}
    style={{
      backgroundColor: color,
      maskImage:
        'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMzAiPjxzdHlsZT4uc3Rke2ZpbGw6IzAwMDt9PC9zdHlsZT48cGF0aCBjbGFzcz0ic3QwIiBkPSJNMCAwaDEwMHYzMEgwVjB6IiBmaWxsLW9wYWNpdHk9IjAuMiIvPjwvc3ZnPg==")', // Simple noise mask fallback concept
      clipPath: "polygon(5% 0, 95% 0, 100% 100%, 0% 100%)",
      transform: "rotate(-2deg)",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    }}
  />
);

export const BookmarkRibbon: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = "", color = "#99d98c" }) => (
  <div className={`absolute -top-2 left-8 w-8 h-[66px] ${className}`}>
    <div className="w-full h-full relative">
      <svg viewBox="0 0 40 80" className="w-full h-full drop-shadow-sm">
        <path d="M0,0 L40,0 L40,80 L20,60 L0,80 Z" fill={color} stroke="none" />
        <path
          d="M0,0 L40,0 L40,80 L20,60 L0,80 Z"
          fill="none"
          stroke="rgba(0,0,0,0.1)"
          strokeWidth="1"
        />
      </svg>
    </div>
  </div>
);

export const CircleSticker: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <div
    className={`rounded-full border-2 border-ink shadow-comic bg-soft-pink flex items-center justify-center ${className}`}
  >
    <span className="text-xl font-bold text-ink opacity-80">★</span>
  </div>
);

export const StarIcon: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
