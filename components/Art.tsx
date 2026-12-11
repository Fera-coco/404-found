// Flat illustrations, drawn for 404 Found. Positions are percentages of the .art box.

const stroke = "#0B0B1A";

export function IdCard({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 190 130" style={style} aria-hidden="true">
      <rect x="3" y="3" width="184" height="124" rx="10" fill="#fff" stroke={stroke} strokeWidth="5" />
      <rect x="3" y="3" width="184" height="30" rx="10" fill="var(--p)" stroke={stroke} strokeWidth="5" />
      <circle cx="48" cy="78" r="22" fill="var(--hl2)" stroke={stroke} strokeWidth="5" />
      <path d="M30 104c4-14 32-14 36 0" fill={stroke} />
      <path d="M88 66h70M88 84h56M88 102h40" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function Pin({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 96 128" style={style} aria-hidden="true">
      <path d="M48 124S6 72 6 44a42 42 0 0 1 84 0c0 28-42 80-42 80z" fill="var(--pin)" stroke={stroke} strokeWidth="5" />
      <circle cx="48" cy="44" r="17" fill={stroke} />
    </svg>
  );
}

export function HeroArt() {
  return (
    <div className="art" aria-hidden="true">
      <svg viewBox="0 0 420 360" style={{ left: "0%", top: "0%", width: "92%" }}>
        <path d="M70 300C10 270 0 190 40 140S150 60 220 70s150 20 180 90 10 170-70 190-210 10-270-30z" fill="#fff" />
      </svg>
      <IdCard style={{ left: "2%", top: "4%", width: "42%", transform: "rotate(-8deg)" }} />
      <svg viewBox="0 0 150 190" style={{ left: "46%", top: "12%", width: "32%", transform: "rotate(6deg)" }}>
        <path d="M40 82V50a35 35 0 0 1 70 0v10" fill="none" stroke={stroke} strokeWidth="16" strokeLinecap="round" />
        <path d="M40 82V50a35 35 0 0 1 70 0v10" fill="none" stroke="#F2F4FF" strokeWidth="8" strokeLinecap="round" />
        <rect x="8" y="80" width="134" height="104" rx="18" fill="#F2F4FF" stroke={stroke} strokeWidth="5" />
        <circle cx="75" cy="122" r="14" fill={stroke} />
        <rect x="68" y="128" width="14" height="30" rx="5" fill={stroke} />
      </svg>
      <Pin style={{ left: "80%", top: "-6%", width: "18%" }} />
      <svg viewBox="0 0 150 90" style={{ left: "-12%", top: "64%", width: "30%", transform: "rotate(-18deg)" }}>
        <circle cx="34" cy="45" r="26" fill="none" stroke="var(--pin)" strokeWidth="16" />
        <path d="M58 45h86M118 45v26M136 45v18" stroke="var(--pin)" strokeWidth="16" strokeLinecap="square" />
      </svg>
      <svg viewBox="0 0 140 170" style={{ left: "30%", top: "52%", width: "25%", transform: "rotate(9deg)" }}>
        <rect x="4" y="4" width="132" height="162" rx="10" fill="#fff" stroke={stroke} strokeWidth="5" />
        <path d="M22 40l8 8 14-16M22 80l8 8 14-16" stroke="var(--p)" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="22" y="112" width="22" height="22" rx="5" fill="none" stroke={stroke} strokeWidth="5" />
        <path d="M58 42h58M58 82h46M58 124h52" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 70 70" style={{ left: "88%", top: "54%", width: "13%" }}>
        <path d="M35 4v62M8 19l54 32M8 51l54-32" stroke="var(--yellow)" strokeWidth="10" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 90 90" style={{ left: "75%", top: "74%", width: "16%" }}>
        <path d="M45 2v86M2 45h86M14 14l62 62M76 14 14 76" stroke={stroke} strokeWidth="3" />
      </svg>
    </div>
  );
}
