interface FlashPlateSvgProps {
  variant: 'serpent' | 'mandala';
}

export function FlashPlateSvg({variant}: FlashPlateSvgProps) {
  if (variant === 'serpent') {
    return (
      <div className="w-full h-full bg-white flex items-center justify-center p-8 relative overflow-hidden">
        <svg
          viewBox="0 0 320 320"
          className="w-full h-full max-w-[260px] text-black"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="16" y="16" width="288" height="288" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="160" cy="160" r="108" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 4" />
          {/* Stylized Dagger */}
          <path d="M160 36 L170 205 L160 278 L150 205 Z" stroke="currentColor" strokeWidth="1.75" />
          <line x1="160" y1="36" x2="160" y2="278" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M126 196 Q160 212 194 196" stroke="currentColor" strokeWidth="1.75" />
          <rect x="154" y="205" width="12" height="28" stroke="currentColor" strokeWidth="1.5" />
          {/* Coiled Serpent Linework */}
          <path
            d="M160 88 C215 88, 224 134, 160 144 C98 154, 96 196, 160 202 C214 208, 212 244, 160 248"
            stroke="#E11D48"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M160 88 C134 88, 128 74, 140 64 C150 56, 168 62, 160 88 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="#FFFFFF"
          />
          {/* Botanical Leaves */}
          <path d="M112 126 Q86 116 78 92 Q104 98 112 126 Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M210 168 Q236 158 244 134 Q218 140 210 168 Z" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="160" cy="44" r="3" fill="#E11D48" />
        </svg>
        <span className="absolute bottom-3 right-4 text-[11px] tracking-widest uppercase text-black font-medium">
          Flash Plate 01
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white flex items-center justify-center p-8 relative overflow-hidden">
      <svg
        viewBox="0 0 320 320"
        className="w-full h-full max-w-[260px] text-black"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="16" y="16" width="288" height="288" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="160" cy="160" r="112" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
        <circle cx="160" cy="160" r="88" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="160" cy="160" r="62" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="2 4" />
        <circle cx="160" cy="160" r="32" stroke="#E11D48" strokeWidth="1.5" />
        {/* Sacred Octagram */}
        <rect x="98" y="98" width="124" height="124" stroke="currentColor" strokeWidth="1.25" />
        <rect
          x="98"
          y="98"
          width="124"
          height="124"
          transform="rotate(45 160 160)"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        {/* Cardinal Axes */}
        <line x1="160" y1="32" x2="160" y2="288" stroke="currentColor" strokeOpacity="0.35" />
        <line x1="32" y1="160" x2="288" y2="160" stroke="currentColor" strokeOpacity="0.35" />
        <polygon points="160,52 172,160 160,268 148,160" stroke="currentColor" strokeWidth="1.1" />
        <polygon points="52,160 160,148 268,160 160,172" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="160" cy="160" r="6" fill="#E11D48" />
      </svg>
      <span className="absolute bottom-3 right-4 text-[11px] tracking-widest uppercase text-black font-medium">
        Flash Plate 02
      </span>
    </div>
  );
}
