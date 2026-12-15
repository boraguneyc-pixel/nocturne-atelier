"use client";

interface DemoGiroCodeSvgProps {
  caption: string;
  warnLabel: string;
}

// Intentionally non-scannable decorative matrix preview (broken finder rings + center band)
const DEMO_CELLS: Array<[number, number]> = [
  [8, 1], [10, 1], [11, 2], [9, 3], [12, 3], [8, 5], [10, 5], [12, 5],
  [1, 8], [3, 8], [5, 8], [7, 8], [13, 8], [15, 8], [17, 8], [19, 8],
  [2, 10], [4, 10], [6, 10], [14, 10], [16, 10], [18, 10],
  [1, 12], [5, 12], [15, 12], [19, 12],
  [8, 14], [10, 14], [12, 14], [14, 14], [16, 14], [18, 14],
  [9, 16], [11, 16], [13, 16], [15, 16], [17, 16], [19, 16],
  [8, 18], [10, 18], [12, 18], [16, 18], [18, 18],
  [9, 19], [13, 19], [15, 19], [19, 19],
];

export function DemoGiroCodeSvg({ caption, warnLabel }: DemoGiroCodeSvgProps) {
  return (
    <div className="flex flex-col items-center border border-[#2A2438] bg-[#F4EFE6] p-2.5 text-[#07060A]">
      <svg
        viewBox="0 0 210 210"
        className="h-28 w-28"
        role="img"
        aria-label={`${caption} — ${warnLabel}`}
      >
        <rect x="0" y="0" width="210" height="210" fill="#F4EFE6" />

        {/* Decorative non-standard broken corner markers (deliberately non-scannable) */}
        <g fill="none" stroke="#07060A" strokeWidth="7" strokeDasharray="18 6">
          <rect x="12" y="12" width="54" height="54" />
          <rect x="144" y="12" width="54" height="54" />
          <rect x="12" y="144" width="54" height="54" />
        </g>
        <rect x="28" y="28" width="22" height="22" fill="#FF5C1A" />
        <rect x="160" y="28" width="22" height="22" fill="#07060A" />
        <rect x="28" y="160" width="22" height="22" fill="#07060A" />

        {/* Stylized pixel pattern */}
        {DEMO_CELLS.map(([cx, cy]) => (
          <rect
            key={`${cx}-${cy}`}
            x={cx * 10}
            y={cy * 10}
            width="8"
            height="8"
            fill="#07060A"
          />
        ))}

        {/* High-contrast central DEMO seal obstructing scan decoding */}
        <rect x="18" y="84" width="174" height="42" fill="#07060A" />
        <rect
          x="21"
          y="87"
          width="168"
          height="36"
          fill="none"
          stroke="#FF5C1A"
          strokeWidth="2"
        />
        <text
          x="105"
          y="104"
          textAnchor="middle"
          fill="#FF5C1A"
          fontSize="11"
          fontFamily="monospace"
          fontWeight="700"
          letterSpacing="1.6"
        >
          DEMO GIROCODE
        </text>
        <text
          x="105"
          y="117"
          textAnchor="middle"
          fill="#F4EFE6"
          fontSize="8.5"
          fontFamily="monospace"
          letterSpacing="1.1"
        >
          NON-SCANNABLE
        </text>
      </svg>
      <p className="mt-1.5 text-center font-mono text-[9px] font-semibold tracking-[0.1em] text-[#07060A]">
        {caption}
      </p>
      <p className="text-center font-mono text-[8px] tracking-[0.08em] text-[#DC2626]">
        {warnLabel}
      </p>
    </div>
  );
}
