/** A banknote being scanned, for Fake Note Checker. */
export function BanknoteDrawing({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 400 230" className="block h-auto w-full">
      <rect x="50" y="45" width="300" height="140" rx="10" fill="#141B47" stroke="#48549A" strokeWidth="1.5" />
      <circle cx="265" cy="115" r="42" fill="none" stroke="#48549A" strokeWidth="1.5" />
      <circle cx="265" cy="115" r="30" fill="none" stroke="#48549A" strokeWidth="1.5" />
      <path d="M80 80H175M80 100H150M80 120H165M80 150H120" stroke="#48549A" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M34 65V29H70M330 29H366V65M366 165V201H330M70 201H34V165"
        fill="none"
        stroke="#FFC24D"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="animate-[scan_4s_ease-in-out_infinite] fill-amber">
        <rect x="42" y="38" width="316" height="18" opacity="0.14" />
        <rect x="42" y="55" width="316" height="2.5" />
      </g>
    </svg>
  );
}

/** Three columns with a card moving from one to the next, for Taskboard. */
export function BoardDrawing() {
  return (
    <svg aria-hidden="true" viewBox="0 0 620 190" className="block h-auto w-full">
      <g fill="#121840">
        <rect x="0" y="4" width="196" height="182" rx="14" />
        <rect x="212" y="4" width="196" height="182" rx="14" />
        <rect x="424" y="4" width="196" height="182" rx="14" />
      </g>
      <g fill="#2B3677">
        <rect x="14" y="74" width="168" height="44" rx="9" />
        <rect x="14" y="130" width="168" height="34" rx="9" />
        <rect x="226" y="74" width="168" height="62" rx="9" />
        <rect x="438" y="18" width="168" height="40" rx="9" />
        <rect x="438" y="70" width="168" height="48" rx="9" />
        <rect x="438" y="130" width="168" height="34" rx="9" />
      </g>
      <rect
        x="14"
        y="20"
        width="168"
        height="42"
        rx="9"
        className="animate-[hop_6s_ease-in-out_infinite] fill-amber"
      />
    </svg>
  );
}
