import type { ReactNode } from "react";

/**
 * Line illustrations for the patient tools. Colors and line weight come from the --pt-*
 * variables in each template's globals.css, so the same drawings suit every design.
 */
const INK = "var(--pt-ink)";
const ACCENT = "var(--pt-accent)";
const SOFT = "var(--pt-accent-soft)";
const WASH = "var(--pt-wash)";
const POP = "var(--pt-pop)";
const GUM = "var(--pt-gum)";
const TOOTH = "#FFFDF7";
const SHADE = "#EADFC8";
// Blood and stains look the same in every design.
const BLOOD = "#C4423C";
const STAIN = "#F0CF86";

const MOLAR =
  "M-26-24C-26-36-14-38 0-32 14-38 26-36 26-24 27-10 22-2 19 8 17 18 15 32 9 32 3 32 5 12 0 12-5 12-3 32-9 32-15 32-17 18-19 8-22-2-27-10-26-24Z";
const CROWN = "M-13-14C-13-20-6-20 0-18 6-20 13-20 13-14 13-4 11 6 9 12H-9C-11 6-13-4-13-14Z";

function Tooth({ x = 60, y = 50, s = 1, r = 0, fill = TOOTH, children }: { x?: number; y?: number; s?: number; r?: number; fill?: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={MOLAR} fill={fill} />
      <path d="M18-30C25-26 25-14 20-3 17 8 15 28 9 32 15 32 17 18 19 8 22-2 27-10 26-24 26-27 24-30 18-30Z" fill={SHADE} stroke="none" />
      <path d="M-18-24C-17-28-13-29-9-28" fill="none" stroke={SHADE} />
      <path d={MOLAR} fill="none" />
      {children}
    </g>
  );
}

function Crown({ x, y = 44, r = 0, s = 1, dashed = false }: { x: number; y?: number; r?: number; s?: number; dashed?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={CROWN} fill={dashed ? "none" : TOOTH} strokeDasharray={dashed ? "4 4" : undefined} stroke={dashed ? ACCENT : undefined} />
      {!dashed && <path d="M7-15C9-6 7 4 5 11H9C11 6 13-4 13-14 13-17 10-18 7-18Z" fill={SHADE} stroke="none" />}
      {!dashed && <path d={CROWN} fill="none" />}
    </g>
  );
}

/** Gum ridge along the bottom, for rows of teeth. */
const Gum = ({ y = 54 }: { y?: number }) => (
  <path d={`M10 ${y + 4}C20 ${y - 3} 28 ${y - 3} 36 ${y + 2} 44 ${y - 3} 52 ${y - 3} 60 ${y + 2} 68 ${y - 3} 76 ${y - 3} 84 ${y + 2} 92 ${y - 3} 102 ${y - 3} 110 ${y + 4}V${y + 20}C110 ${y + 26} 106 ${y + 28} 100 ${y + 28}H20C14 ${y + 28} 10 ${y + 26} 10 ${y + 20}Z`} fill={GUM} />
);

const Bolt = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <path transform={`translate(${x} ${y}) rotate(${r})`} d="M2-9-5 2H0L-2 9 5-2H0Z" fill={ACCENT} />
);
const Drop = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-9C4-3 7 0 7 4A7 7 0 0 1-7 4C-7 0-4-3 0-9Z" fill={BLOOD} />
);
const Sparkle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-9C1-3 3-1 9 0 3 1 1 3 0 9-1 3-3 1-9 0-3-1-1-3 0-9Z" fill={POP} />
);
const Blob = () => <path d="M22 14C40 0 78 2 98 16 118 30 114 66 98 80 80 94 38 94 20 80 4 66 4 28 22 14Z" fill={WASH} stroke="none" />;

const ART: Record<string, ReactNode> = {
  toothache: (
    <>
      <Tooth><circle cx="1" cy="-8" r="8" fill={ACCENT} /><circle cx="1" cy="-8" r="13" fill="none" stroke={ACCENT} strokeDasharray="3 4" /></Tooth>
      <Bolt x={98} y={30} r={20} /><Bolt x={22} y={30} r={-20} /><Bolt x={100} y={60} r={50} />
    </>
  ),
  "tooth-sensitivity": (
    <>
      <Tooth />
      <g stroke={ACCENT}><path d="M20 22V44M10.500 27.500 29.500 38.500M29.500 27.500 10.500 38.500" /><path d="M16 24 20 27 24 24M16 42 20 39 24 42" fill="none" /></g>
      <path d="M96 48C90 42 102 38 96 30M106 48C100 42 112 38 106 30" fill="none" stroke={ACCENT} />
    </>
  ),
  "bleeding-gums": (
    <>
      <Crown x={36} y={42} /><Crown x={60} y={42} /><Crown x={84} y={42} />
      <Gum />
      
      <Drop x={48} y={68} /><Drop x={74} y={64} s={0.65} />
    </>
  ),
  "chipped-tooth": (
    <>
      <g transform="translate(58 50)">
        <path d="M-26-24C-26-36-14-38 0-32L5-25 11-27 13-17 22-16 26-10C25-3 21 2 19 8 17 18 15 32 9 32 3 32 5 12 0 12-5 12-3 32-9 32-15 32-17 18-19 8-22-2-27-10-26-24Z" fill={TOOTH} />
        <path d="M13-17 8-8 13-1 9 5" fill="none" stroke={ACCENT} />
      </g>
      <path d="M76 12 90 10 97 22 88 30 84 21 76 20Z" fill={SOFT} />
      <path d="M100 38 106 42M102 30H109" stroke={ACCENT} />
    </>
  ),
  "missing-tooth": (
    <>
      <Crown x={30} y={42} s={1.05} /><Crown x={60} y={42} s={1.05} dashed /><Crown x={90} y={42} s={1.05} />
      <Gum />
    </>
  ),
  "loose-tooth": (
    <>
      <Crown x={28} y={42} /><Crown x={92} y={42} /><Crown x={61} y={37} r={14} />
      <Gum />
      <path d="M42 20C46 13 52 10 58 10M80 20C78 15 75 12 71 10M37 25 42 20 47 24" fill="none" stroke={ACCENT} />
    </>
  ),
  "bad-breath": (
    <>
      <path d="M14 48C22 32 34 28 42 34 50 28 62 32 70 48 60 66 50 72 42 72 34 72 24 66 14 48Z" fill={GUM} />
      <path d="M22 48C32 42 52 42 62 48 54 58 48 61 42 61 36 61 30 58 22 48Z" fill={INK} />
      <path d="M28 46.500C36 43.500 48 43.500 56 46.500L54 51H30Z" fill={TOOTH} />
      <path d="M78 36C86 30 90 42 98 36 102 33 104 34 107 36M80 50C88 44 94 56 102 50 105 48 107 48 110 50M78 64C86 58 90 70 98 64" fill="none" stroke={ACCENT} />
    </>
  ),
  "stained-teeth": (
    <>
      <Tooth x={46} y={50}>
        <path d="M0-32C14-38 26-36 26-24 27-10 22-2 19 8 17 18 15 32 9 32 3 32 5 12 0 12Z" fill={STAIN} opacity=".8" stroke="none" />
        <path d="M0-32V12" strokeDasharray="3 4" /><path d={MOLAR} fill="none" />
      </Tooth>
      <path d="M82 46H104V60C104 67 99 70 93 70 87 70 82 67 82 60Z" fill={SOFT} />
      <path d="M104 50H109C114 50 114 61 104 61" fill="none" /><path d="M88 38C85 34 91 31 88 26M97 38C94 34 100 31 97 26" fill="none" stroke={ACCENT} />
    </>
  ),
  "jaw-pain": (
    <>
      <path d="M40 86V72C30 66 24 54 26 40 28 22 44 10 62 12 80 14 90 28 88 42L95 54 88 57 89 65C89 70 85 72 80 72L70 73V86Z" fill={TOOTH} />
      <path d="M84 60 74 61" fill="none" /><path d="M48 48C50 60 58 68 72 70" fill="none" stroke={ACCENT} />
      <circle cx="48" cy="46" r="6" fill={ACCENT} /><path d="M38 38C34 44 34 50 38 55M31 34C25 42 25 52 31 60" fill="none" stroke={ACCENT} />
    </>
  ),
  "crooked-teeth": (
    <>
      <Crown x={26} y={42} r={-10} /><Crown x={71} y={39} r={-14} /><Crown x={50} y={43} r={16} /><Crown x={95} y={43} r={8} />
      <Gum />
    </>
  ),
  "wisdom-teeth": (
    <>
      <Tooth x={28} y={42} s={0.72} /><Tooth x={62} y={42} s={0.72} />
      <path d="M8 40C16 36 22 36 28 39 38 36 50 36 60 39 70 35 78 32 88 34 98 34 106 38 112 44V78C112 84 108 86 102 86H18C12 86 8 84 8 78Z" fill={GUM} opacity=".85" />
      <g opacity=".5"><Tooth x={28} y={42} s={0.72} /><Tooth x={62} y={42} s={0.72} /></g>
      <Tooth x={91} y={60} s={0.62} r={-48} />
      <path d="M78 22 82 28M90 18V25M102 22 98 28" stroke={ACCENT} />
    </>
  ),
  "mouth-sores": (
    <>
      <path d="M14 46C28 26 46 22 60 32 74 22 92 26 106 46 92 70 78 78 60 78 42 78 28 70 14 46Z" fill={GUM} />
      <path d="M26 46C44 40 76 40 94 46 80 54 70 56 60 56 50 56 40 54 26 46Z" fill={TOOTH} />
      <circle cx="78" cy="65" r="5" fill={TOOTH} stroke={ACCENT} /><circle cx="78" cy="65" r="10" fill="none" stroke={ACCENT} strokeDasharray="3 4" />
    </>
  ),
  "dental-anxiety": (
    <>
      <circle cx="54" cy="48" r="32" fill={TOOTH} />
      <path d="M38 44C40 48 46 48 48 44M60 44C62 48 68 48 70 44M44 60C50 65 58 65 64 60" fill="none" />
      <circle cx="37" cy="54" r="4" fill={GUM} stroke="none" /><circle cx="71" cy="54" r="4" fill={GUM} stroke="none" />
      <path d="M84 62C92 58 96 66 104 62M86 72C94 68 98 76 106 72" fill="none" stroke={ACCENT} />
      <path d="M98 20C93 13 84 19 98 32 112 19 103 13 98 20Z" fill={POP} />
    </>
  ),
  "something-else": (
    <>
      <Tooth x={44} y={54} s={0.9} />
      <path d="M72 10H102C107 10 110 13 110 18V34C110 39 107 42 102 42H86L78 50V42H72C67 42 64 39 64 34V18C64 13 67 10 72 10Z" fill={SOFT} />
      <path d="M82 21C82 15 93 15 93 22 93 27 87 26 87 31" fill="none" /><circle cx="87" cy="36" r="1.500" fill={INK} stroke="none" />
    </>
  ),
  dentalConcerns: (
    <>
      <Tooth x={46} y={52} s={0.95}><circle cx="-2" cy="-8" r="7" fill={ACCENT} /></Tooth>
      <path d="M74 12H104C109 12 112 15 112 20V36C112 41 109 44 104 44H88L80 52V44H74C69 44 66 41 66 36V20C66 15 69 12 74 12Z" fill={SOFT} />
      <path d="M75 23H103M75 33H94" />
    </>
  ),
  toothExplorer: (
    <>
      <path d="M22 78C14 34 34 12 56 12 78 12 98 34 90 78" fill="none" stroke={GUM} strokeWidth="19" strokeLinecap="round" />
      {[[22, 72, -4], [22, 56, 2], [27, 40, 18], [37, 26, 38], [50, 18, 72], [63, 18, 108], [75, 26, 142], [85, 40, 162], [90, 56, 178], [90, 72, 184]].map(([x, y, r]) => (
        <rect key={`${x}-${y}`} x="-6" y="-6" width="12" height="12" rx="4.500" transform={`translate(${x} ${y}) rotate(${r})`} fill={TOOTH} />
      ))}
      <circle cx="66" cy="56" r="17" fill={SOFT} fillOpacity=".92" /><path d="M78 68 92 84" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(66 57) scale(.36)"><path d={MOLAR} fill={TOOTH} strokeWidth="5" /></g>
    </>
  ),
  treatmentComparison: (
    <>
      <path d="M8 56H52V82C52 85 50 87 47 87H13C10 87 8 85 8 82ZM68 56H112V82C112 85 110 87 107 87H73C70 87 68 85 68 82Z" fill={GUM} />
      <Crown x={30} y={34} s={1.1} /><path d="M25 48H35L34 78 30 83 26 78ZM24 56H36M25 63H35M25.500 70H34.500" fill={SOFT} />
      <Crown x={78} y={47} s={0.72} /><Crown x={102} y={47} s={0.72} /><Crown x={90} y={46} s={0.78} /><path d="M80 38H100" stroke={ACCENT} />
      <path d="M60 14V88" strokeDasharray="3 5" stroke={ACCENT} />
    </>
  ),
  aftercare: (
    <>
      <rect x="16" y="18" width="70" height="66" rx="8" fill={TOOTH} /><path d="M16 26C16 21 19 18 24 18H78C83 18 86 21 86 26V36H16Z" fill={SOFT} />
      <path d="M34 11V24M68 11V24" />
      <path d="M27 48 31 52 38 44M27 66 31 70 38 62" fill="none" stroke={ACCENT} /><path d="M47 49H74M47 67H66" />
      <Tooth x={95} y={66} s={0.52} />
    </>
  ),
  "tooth-extraction": (
    <>
      <Crown x={30} y={42} s={1.05} /><Crown x={90} y={42} s={1.05} /><Gum />
      <path d="M49 55C52 66 68 66 71 55 67 51 53 51 49 55Z" fill={BLOOD} />
      <path d="M60 12V34M52 27 60 35 68 27" fill="none" stroke={ACCENT} strokeDasharray="4 4" />
    </>
  ),
  "dental-implants": (
    <>
      <path d="M12 44H108V80C108 84 105 87 101 87H19C15 87 12 84 12 80Z" fill={GUM} />
      <Crown x={60} y={28} s={1.2} /><path d="M53 43H67L65 74 60 81 55 74ZM51.500 51H68.500M52.500 59H67.500M53.500 67H66.500" fill={SOFT} />
      <Crown x={26} y={33} s={0.95} /><Crown x={94} y={33} s={0.95} />
    </>
  ),
  "teeth-whitening": (
    <>
      <Tooth x={58} y={52} /><Sparkle x={96} y={24} s={1.2} /><Sparkle x={22} y={34} s={0.8} /><Sparkle x={102} y={54} s={0.6} />
    </>
  ),
  "root-canal-treatment": (
    <>
      <Tooth x={60} y={50} s={1.15}>
        <path d="M-12-14C-6-20 6-20 12-14 10-6 8-2 9 8L12 28 7 16 3-2H-3L-7 16-12 28-9 8C-8-2-10-6-12-14Z" fill={SOFT} />
      </Tooth>
    </>
  ),
  "dental-fillings": (
    <>
      <Tooth x={60} y={50} s={1.15}>
        <path d="M-12-30C-7-31-4-28 0-27 4-28 7-31 12-30 13-21 8-15 0-16-8-15-13-21-12-30Z" fill={ACCENT} />
      </Tooth>
      <Sparkle x={98} y={24} />
    </>
  ),
  "crowns-and-bridges": (
    <>
      <Crown x={30} y={42} s={1.05} /><Crown x={60} y={42} s={1.05} /><Crown x={90} y={42} s={1.05} />
      <Gum y={60} />
      <path d="M17 24C30 14 90 14 103 24" fill="none" stroke={ACCENT} />
    </>
  ),
  dentures: (
    <>
      <path d="M16 46C24 82 96 82 104 46 92 62 28 62 16 46Z" fill={GUM} />
      <Crown x={32} y={46} s={0.8} r={20} /><Crown x={49} y={52} s={0.8} r={7} /><Crown x={71} y={52} s={0.8} r={-7} /><Crown x={88} y={46} s={0.8} r={-20} />
    </>
  ),
  "gum-disease-treatment": (
    <>
      <Crown x={36} y={42} /><Crown x={60} y={42} /><Crown x={84} y={42} />
      <Gum />
      <Sparkle x={48} y={20} s={0.8} /><Sparkle x={98} y={26} />
    </>
  ),
  "veneers-and-bonding": (
    <>
      <Tooth x={50} y={50} />
      <path d="M82 18C96 20 100 34 96 48 94 58 90 66 82 68 88 52 88 34 82 18Z" fill={SOFT} />
      <Sparkle x={106} y={66} s={0.8} />
    </>
  ),
  tooth: <Tooth />,
};

export function Illustration({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="var(--pt-line)"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Blob />
      {ART[name] ?? ART.tooth}
    </svg>
  );
}
