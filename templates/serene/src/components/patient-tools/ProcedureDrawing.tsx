import type { ReactNode } from "react";
import { PROCEDURES, procedureFor, type ProcedureName } from "@/lib/patient-tools/procedures.mjs";

/**
 * Simplified drawings of how treatments work. Each one is a single picture whose parts move
 * or fade as the scene changes (.pt-part in patient-tools.css), so any scene can follow any
 * other. Keep them calm: no instruments, needles or blood, and no "after" smile. Parts that
 * are added to the mouth are tinted, so they read as parts and not as a promised result.
 */
const INK = "var(--pt-ink)";
const ACCENT = "var(--pt-accent)";
const WASH = "var(--pt-wash)";
const GUM = "var(--pt-gum)";
const ADDED = "var(--pt-added)";
const TOOTH = "#FFFDF7";
const BONE = "#F1E4CB";
const NEW_BONE = "#D8BF8E";
const DAMAGE = "#C9AE84";

// Back tooth, centered on 0 with the gum line at 0. Roots point down.
const MOLAR =
  "M-20-2C-26-14-27-28-22-36-16-42-8-38 0-36 8-38 16-42 22-36 27-28 26-14 20-2 19 14 17 34 12 46 10 52 5 52 4 46 3 34 3 22 0 16-3 22-3 34-4 46-5 52-10 52-12 46-17 34-19 14-20-2Z";
const ROOTS = "C16 14 15 34 12 46 10 52 5 52 4 46 3 34 3 22 0 16-3 22-3 34-4 46-5 52-10 52-12 46-15 34-16 14";
const SHAPED = `M-14-3C-15-12-13-24-11-26-6-29 6-29 11-26 13-24 15-12 14-3 18-3 18 2 17 4${ROOTS}-17 4-18 2-18-3-14-3Z`;
const BROKEN =
  "M-20-2C-26-14-27-28-22-36-16-42-8-38 0-36L4-25 11-22 14-11 23-10C22-7 21-4 20-2 19 14 17 34 12 46 10 52 5 52 4 46 3 34 3 22 0 16-3 22-3 34-4 46-5 52-10 52-12 46-17 34-19 14-20-2Z";
const LOST = "M0-36C8-38 16-42 22-36 26-29 26-19 23-10";
const PULP = "M-9-19C-4-14 4-14 9-19 11-10 11 0 11 8 11 20 10 32 8 43 6 32 5 14 0 7-5 14-6 32-8 43-10 32-11 20-11 8-11 0-11-10-9-19Z";
const CAP = "M-20-2C-26-14-27-28-22-36-16-42-8-38 0-36 8-38 16-42 22-36 27-28 26-14 20-2 12 2-12 2-20-2Z";
const HOLE = "M-9-38C-12-30-11-21-6-19-2-17 4-18 7-20 11-24 10-31 9-38 5-37 3-36 0-36-3-36-6-37-9-38Z";
const POST = "M-9-4H9L8 8 6 34C5 42 3 46 0 46-3 46-5 42-6 34L-8 8Z";
// Front tooth from the side, front surface on the left.
const FRONT = "M-15 0C-18-22-12-52 0-66 4-70 9-68 9-63 9-44 17-22 15 0 14 24 7 48 0 56-7 48-14 24-15 0Z";
const FRONT_SHAPED = "M-15 0L-10-4C-12-24-6-46 5-62L9-63C9-44 17-22 15 0 14 24 7 48 0 56-7 48-14 24-15 0Z";
const FRONT_CHIPPED = "M-15 0C-18-18-14-36-8-50L-1-46 9-53C10-37 16-19 15 0 14 24 7 48 0 56-7 48-14 24-15 0Z";
const SHELL = "M-15-3C-18-24-12-52 0-66 4-70 9-68 9-63L5-62C-6-46-12-24-10-4Z";
const TIP = "M-8-50C-6-56-3-62 0-66 4-70 9-68 9-63V-53L-1-46Z";

/** Slides in from `from` when shown, and back out when not. */
function Part({ show, from = [0, 0], children }: { show: boolean; from?: [number, number]; children: ReactNode }) {
  const [x, y] = show ? [0, 0] : from;
  return (
    <g className="pt-part" style={{ opacity: show ? 1 : 0, transform: `translate(${x}px, ${y}px)` }}>
      {children}
    </g>
  );
}

const At = ({ x, y = 84, s = 1, children }: { x: number; y?: number; s?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
);
const Tooth = ({ d = MOLAR, dashed = false, fill = TOOTH }: { d?: string; dashed?: boolean; fill?: string }) => (
  <path d={d} fill={dashed ? "none" : fill} stroke={dashed ? ACCENT : undefined} strokeDasharray={dashed ? "5 5" : undefined} />
);

/** Gum over bone, cut away so the roots show. */
const Jaw = () => (
  <>
    <path d="M12 92H228V152C228 159 223 164 216 164H24C17 164 12 159 12 152Z" fill={BONE} />
    <path d="M34 122H38M72 146H76M92 116H96M150 148H154M204 124H208M206 150H210M30 148H34M146 118H150" stroke={INK} opacity=".25" />
    <path d="M12 92V88C12 82 16 79 22 79H218C224 79 228 82 228 88V92C228 95 226 96 223 96H17C14 96 12 95 12 92Z" fill={GUM} />
  </>
);

/** The corners of a scan or X-ray. */
const Scan = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <path
    d={`M${x} ${y + 12}V${y}H${x + 12}M${x + w - 12} ${y}H${x + w}V${y + 12}M${x + w} ${y + h - 12}V${y + h}H${x + w - 12}M${x + 12} ${y + h}H${x}V${y + h - 12}`}
    stroke={ACCENT}
    fill="none"
  />
);
/** The light that sets resin. */
const Light = ({ x, y }: { x: number; y: number }) => (
  <path transform={`translate(${x} ${y})`} d="M0 0V-12M-13 4-20-6M13 4 20-6" stroke={ACCENT} fill="none" />
);

const SMALL = "M-13 0C-17-14-16-28-12-32-6-35 6-35 12-32 16-28 17-14 13 0Z";
const TEMPORARY = { fill: ADDED, fillOpacity: 0.45, stroke: ACCENT, strokeDasharray: "5 5" };
const Bridge = ({ temporary = false }: { temporary?: boolean }) => {
  const look = temporary ? TEMPORARY : { fill: ADDED };
  return (
    <>
      <path d="M84 56H98V66H84ZM142 56H156V66H142Z" {...look} />
      {[62, 120, 178].map((x) => (
        <At key={x} x={x} y={x === 120 ? 78 : 83}>
          <path d={CAP} {...look} />
        </At>
      ))}
    </>
  );
};

const DENTURE_BASE = "M22 62C40 70 52 58 66 64 84 70 92 58 106 64 116 68 124 68 134 64 148 58 156 70 174 64 188 58 200 70 218 62V73C218 77 215 79 211 79H29C25 79 22 77 22 73Z";

type Draw = (at: (scene: string) => boolean, from: (scene: string) => boolean) => ReactNode;

/** `at` is true during a scene; `from` is true during a scene and every one after it. */
const DRAWINGS: Record<ProcedureName, Draw> = {
  implant: (at, from) => (
    <>
      <Jaw />
      <At x={62}><Tooth /></At><At x={178}><Tooth /></At>
      <Part show={at("implant-plan")}><Scan x={94} y={84} w={52} h={70} /><At x={120} y={98}><Tooth d={POST} dashed /></At></Part>
      <Part show={at("implant-heal")}><path d="M103 98H137L133 134C131 148 126 154 120 154 114 154 109 148 107 134Z" fill={NEW_BONE} stroke="none" /></Part>
      <Part show={from("implant-post")} from={[0, -46]}>
        <At x={120} y={98}><path d={POST} fill={ADDED} /><path d="M-8 8H8M-7 17H7M-6.500 26H6.500M-6 35H6" /></At>
      </Part>
      
      <Part show={from("implant-crown")} from={[0, -30]}><path d="M113 80H127L126 94H114Z" fill={ADDED} /><At x={120} y={82}><path d={CAP} fill={ADDED} /></At></Part>
    </>
  ),
  bridge: (at, from) => (
    <>
      <Jaw />
      {[62, 178].map((x) => (
        <At key={x} x={x}>
          <Tooth d={SHAPED} />
          <Part show={at("bridge-gap")}><Tooth /></Part>
          <Part show={at("bridge-shape")}><Tooth d={CAP} dashed /></Part>
        </At>
      ))}
      <Part show={at("bridge-gap")}><At x={120} y={80}><Tooth d={CAP} dashed /></At></Part>
      <Part show={at("bridge-temporary")} from={[0, -20]}><Bridge temporary /></Part>
      <Part show={from("bridge-final")} from={[0, -34]}><Bridge /></Part>
    </>
  ),
  partial: (at, from) => {
    const lifted = at("partial-remove");
    return (
      <>
        <Jaw />
        <At x={40} s={0.92}><Tooth /></At><At x={200} s={0.92}><Tooth /></At>
        <Part show={at("partial-gap")}><At x={95} y={80} s={0.92}><Tooth d={CAP} dashed /></At><At x={145} y={80} s={0.92}><Tooth d={CAP} dashed /></At></Part>
        <Part show={at("partial-impression")} from={[0, -10]}><path d="M12 60V46C12 32 20 26 32 26H208C220 26 228 32 228 46V60" fill="none" stroke={ACCENT} strokeDasharray="5 5" /></Part>
        <Part show={from("partial-fit")} from={[0, -34]}>
          <g className="pt-part" style={{ transform: `translate(0px, ${lifted ? -34 : 0}px)` }}>
            <path d="M66 62C58 54 60 46 50 44M174 62C182 54 180 46 190 44" fill="none" />
            <At x={95} y={72} s={0.92}><path d={CAP} fill={ADDED} /></At><At x={145} y={72} s={0.92}><path d={CAP} fill={ADDED} /></At>
            <path d="M66 62C74 72 84 66 95 72 104 66 112 66 120 72 128 66 136 66 145 72 156 66 166 72 174 62V74C174 78 171 80 167 80H73C69 80 66 78 66 74Z" fill={ADDED} />
          </g>
        </Part>
        <Part show={lifted}><path d="M120 74V55M113 62 120 55 127 62" fill="none" stroke={ACCENT} /></Part>
      </>
    );
  },
  denture: (at, from) => {
    const raised = at("denture-preview") || at("denture-remove");
    return (
      <>
        <Jaw />
        <Part show={at("denture-impression")} from={[0, -10]}><path d="M14 74V54C14 42 22 36 34 36H206C218 36 226 42 226 54V74" fill="none" stroke={ACCENT} strokeDasharray="5 5" /></Part>
        <Part show={from("denture-preview")} from={[0, -50]}>
          <g className="pt-part" style={{ transform: `translate(0px, ${raised ? -24 : 0}px)` }}>
            {[42, 81, 120, 159, 198].map((x) => (
              <At key={x} x={x} y={68}><path d={SMALL} fill={ADDED} /></At>
            ))}
            <path d={DENTURE_BASE} fill={ADDED} />
            <Part show={at("denture-preview")}><path d={DENTURE_BASE} fill={WASH} stroke={ACCENT} strokeDasharray="5 5" /></Part>
          </g>
        </Part>
        <Part show={at("denture-remove")}><path d="M120 76V63M114 69 120 63 126 69" fill="none" stroke={ACCENT} /></Part>
      </>
    );
  },
  rootCanal: (at, from) => (
    <>
      <Jaw />
      <At x={120} y={86} s={1.4}>
        <Tooth />
        <path d={PULP} fill={WASH} />
        <Part show={at("root-canal-start")}><path d={PULP} fill={GUM} /></Part>
        <Part show={from("root-canal-clean")}><path d="M-6-37V-17C-3-15 3-15 6-17V-37C3-36-3-36-6-37Z" fill={WASH} /><path d="M-5-17C-2-15 2-15 5-17" stroke={WASH} strokeWidth="5" strokeLinecap="butt" /></Part>
        <Part show={from("root-canal-seal")} from={[0, -14]}><path d={PULP} fill={ADDED} /><path d="M-6-37V-17C-3-15 3-15 6-17V-37C3-36-3-36-6-37Z" fill={ADDED} /></Part>
        <Part show={from("root-canal-crown")} from={[0, -14]}>
          <path fillRule="evenodd" d="M-20-2C-26-14-27-28-22-36-16-42-8-38 0-36 8-38 16-42 22-36 27-28 26-14 20-2H15C19-13 19-24 16-29 10-32-10-32-16-29-19-24-19-13-15-2Z" fill={ADDED} />
        </Part>
      </At>
    </>
  ),
  extraction: (at, from) => (
    <>
      <Jaw />
      <At x={62}><Tooth /></At><At x={178}><Tooth /></At>
      <Part show={at("extraction-remove")}><At x={120}><path d="M-20-5C-19 14-17 34-12 46-10 52-5 52-4 46-3 34-3 22 0 16 3 22 3 34 4 46 5 52 10 52 12 46 17 34 19 14 20-5Z" fill={GUM} /></At></Part>
      <Part show={from("extraction-gap")}><path d="M97 79C106 79 108 87 120 87 132 87 134 79 143 79V74H97Z" fill={WASH} stroke="none" /><path d="M95 79H97C106 79 108 87 120 87 132 87 134 79 143 79H145" /></Part>
      <g className="pt-part" style={{ opacity: at("extraction-scan") || at("extraction-remove") ? 1 : 0, transform: `translate(0px, ${from("extraction-gap") ? -60 : at("extraction-remove") ? -38 : 0}px)` }}>
        <At x={120}><Tooth /></At>
      </g>
      <Part show={at("extraction-scan")}><Scan x={88} y={36} w={64} h={108} /></Part>
      <Part show={from("extraction-replace")}><At x={120} y={80}><Tooth d={CAP} dashed /></At></Part>
    </>
  ),
  crown: (at, from) => (
    <>
      <Jaw />
      <At x={120} y={86} s={1.4}>
        <Part show={from("crown-shape")}><Tooth d={SHAPED} /></Part>
        <Part show={at("crown-damage")}><Tooth d={BROKEN} /><path d="M-8-38-5-28-9-20-5-13" /><Tooth d={LOST} dashed /></Part>
        <Part show={at("crown-shape")}><Tooth d={CAP} dashed /></Part>
        <Part show={at("crown-temporary")} from={[0, -14]}><path d={CAP} {...TEMPORARY} /></Part>
        <Part show={from("crown-final")} from={[0, -26]}><path d={CAP} fill={ADDED} /></Part>
      </At>
    </>
  ),
  filling: (at, from) => (
    <>
      <Jaw />
      <At x={120} y={86} s={1.4}>
        <Tooth />
        <path d={HOLE} fill={WASH} />
        <Part show={at("filling-decay")}><path d={HOLE} fill={DAMAGE} /></Part>
        <Part show={from("filling-layers")} from={[0, -8]}><path d="M-11-27C-10-22-8-20-6-19-2-17 4-18 7-20 9-22 10-24 10-27 4-25-5-25-11-27Z" fill={ADDED} /></Part>
        <Part show={from("filling-done")} from={[0, -8]}><path d={HOLE} fill={ADDED} /></Part>
        <Part show={at("filling-layers")}><Light x={0} y={-44} /></Part>
      </At>
    </>
  ),
  veneer: (at, from) => (
    <>
      <Jaw />
      <At x={120} y={84} s={1.1}>
        <Tooth d={FRONT_SHAPED} />
        <Part show={at("veneer-plan")}><Tooth d={FRONT} /><path d="M-22-5C-25-28-18-56-4-72" fill="none" stroke={ACCENT} strokeDasharray="5 5" /></Part>
        <Part show={at("veneer-shape")}><Tooth d={SHELL} dashed /></Part>
        <Part show={from("veneer-bond")} from={[-30, 0]}><path d={SHELL} fill={ADDED} /></Part>
      </At>
    </>
  ),
  bonding: (at, from) => (
    <>
      <Jaw />
      <At x={120} y={84} s={1.1}>
        <Tooth d={FRONT_CHIPPED} />
        <Part show={at("bonding-match")}><Tooth d={TIP} dashed /></Part>
        <Part show={from("bonding-layers")} from={[0, -10]}><path d="M-8-50-6-55C-1-53 4-55 9-59V-53L-1-46Z" fill={ADDED} /></Part>
        <Part show={from("bonding-polish")} from={[0, -10]}><path d={TIP} fill={ADDED} /></Part>
        <Part show={at("bonding-layers")}><g transform="translate(1 -64) scale(.85)"><path d="M0 0V-10M-13 4-20-4M13 4 20-4" stroke={ACCENT} /></g></Part>
      </At>
    </>
  ),
  aligners: (at, from) => (
    <>
      <FrontTeeth turn={at("aligners-scan") || at("aligners-tray") ? 1 : 0.35} />
      <Part show={at("aligners-scan")}><Scan x={10} y={34} w={220} h={72} /></Part>
      <Part show={at("aligners-tray") || at("aligners-move")} from={[0, -30]}><path d={TRAY} fill={ADDED} fillOpacity=".55" /></Part>
      <Part show={at("aligners-move")}><Nudge /></Part>
      <Part show={from("aligners-retainer")} from={[0, -30]}><path d={TRAY} {...TEMPORARY} /></Part>
    </>
  ),
  braces: (at, from) => {
    const turn = at("braces-plan") || at("braces-fit") ? 1 : 0.35;
    return (
      <>
        <FrontTeeth turn={turn} />
        <Part show={at("braces-plan")}><Scan x={10} y={34} w={220} h={72} /></Part>
        <Part show={at("braces-fit")}><path d="M12 73C24 74 28 73 36 72 50 70 58 64 70 64 82 64 92 73 103 73 116 73 124 66 137 66 150 66 158 73 170 73 182 73 192 65 204 65 212 65 220 66 228 67" /></Part>
        <Part show={at("braces-adjust")}><path d="M12 69H228" /><Nudge /></Part>
        <Part show={at("braces-fit") || at("braces-adjust")}>
          {FRONT_TEETH.map(([x, r, y]) => (
            <rect key={x} x="-7" y="-7" width="14" height="14" rx="2.500" className="pt-part" style={{ transform: `translate(${x}px, ${69 + y * turn}px) rotate(${r * turn}deg)` }} fill={ADDED} />
          ))}
        </Part>
        <Part show={from("braces-retainer")} from={[0, -30]}><path d={TRAY} {...TEMPORARY} /></Part>
      </>
    );
  },
  // The teeth keep their color in every whitening drawing, because results vary.
  whiteningOffice: (at, from) => (
    <>
      <FrontTeeth turn={0.35} />
      <path d={GUM_EDGE} stroke={ADDED} strokeWidth="11" />
      <path d={GUM_EDGE} stroke={ACCENT} strokeDasharray="5 5" />
      <Part show={at("whitening-office-gel")} from={[0, -14]}><Gel /></Part>
      <Part show={from("whitening-office-finish")} from={[0, -14]}>
        {FRONT_TEETH.map(([x]) => (
          <path key={x} d="M0-8C5-1 7 2 7 5A7 7 0 0 1-7 5C-7 2-5-1 0-8Z" transform={`translate(${x} 66)`} fill={WASH} stroke={ACCENT} />
        ))}
      </Part>
    </>
  ),
  whiteningTrays: (at, from) => (
    <>
      <FrontTeeth turn={0.35} />
      <Part show={at("whitening-trays-scan")}><Scan x={10} y={34} w={220} h={72} /></Part>
      <Part show={at("whitening-trays-wear")} from={[0, -26]}><Gel /></Part>
      <Part show={from("whitening-trays-made")} from={[0, -20]}>
        <g className="pt-part" style={{ transform: `translate(0px, ${at("whitening-trays-made") ? -28 : 0}px)` }}><path d={TRAY} fill={ADDED} fillOpacity=".45" /></g>
      </Part>
    </>
  ),
  whiteningStrips: (at) => (
    <>
      <FrontTeeth turn={0.35} />
      <g className="pt-part" style={{ transform: at("whitening-strips-wear") ? "translate(0px, 0px)" : at("whitening-strips-place") ? "translate(0px, -40px)" : "translate(4px, -26px) rotate(-3deg)" }}>
        <path d="M30 52C90 48 150 48 210 52L212 84C150 80 90 80 28 84Z" fill={ADDED} fillOpacity=".7" />
      </g>
      <Part show={at("whitening-strips-place")}><path d="M120 60V74M113 67 120 74 127 67" stroke={ACCENT} /></Part>
      <Part show={at("whitening-strips-remove")}><path d="M120 74V60M113 67 120 60 127 67" stroke={ACCENT} /></Part>
    </>
  ),
  miniImplant: (at, from) => (
    <>
      <Jaw />
      <Part show={at("mini-implant-plan")}>
        <Scan x={34} y={84} w={172} h={70} />
        {MINI_POSTS.map((x) => <path key={x} d="M-4 0H4L2 40 0 44-2 40Z" transform={`translate(${x} 94)`} stroke={ACCENT} strokeDasharray="5 5" />)}
      </Part>
      <Part show={from("mini-implant-posts")} from={[0, -40]}>
        {MINI_POSTS.map((x) => (
          <g key={x} transform={`translate(${x} 94)`}>
            <path d="M-4-18H4V0L2 40 0 44-2 40-4 0Z" fill={ADDED} /><path d="M-4 8H4M-3.500 17H3.500M-3 26H3" /><circle cy="-21" r="5" fill={ADDED} />
          </g>
        ))}
      </Part>
      <Part show={from("mini-implant-attach")} from={[0, -40]}>
        {[42, 81, 120, 159, 198].map((x) => (
          <At key={x} x={x} y={67}><path d={SMALL} fill={ADDED} /></At>
        ))}
        <path d={DENTURE_BASE} fill={ADDED} />
      </Part>
    </>
  ),
  manualBrush: (at) => (
    <>
      <FrontTeeth turn={0.35} />
      <g className="pt-part" style={{ transform: `translate(${at("manual-brush-place") ? 0 : 68}px, 0px)` }}>
        <path d="M46 84V72M54 84V72M62 84V72M70 84V72M78 84V72M86 84V72" stroke={ACCENT} strokeWidth="4" />
        <path d="M44 60H92C100 60 108 54 118 44L128 34C132 30 138 35 134 40L122 54C112 66 102 72 92 72H44C36 72 36 60 44 60Z" fill={ADDED} />
      </g>
      <Part show={at("manual-brush-move")}><path d="M108 24H150M115 17 108 24 115 31M143 17 150 24 143 31" stroke={ACCENT} /></Part>
    </>
  ),
  electricBrush: (at) => (
    <>
      <FrontTeeth turn={0.35} />
      <g className="pt-part" style={{ transform: `translate(${at("electric-brush-place") ? 0 : 67}px, 0px)` }}>
        <path d="M78 62 104 28C108 22 120 30 116 37L90 72Z" fill={ADDED} />
        <circle cx="72" cy="74" r="17" fill={ADDED} /><circle cx="72" cy="74" r="10" stroke={ACCENT} strokeWidth="4" strokeDasharray="1 6" />
        <Part show={at("electric-brush-move")}><path d="M46 62A28 28 0 0 1 58 50M98 86A28 28 0 0 1 86 98" stroke={ACCENT} /></Part>
      </g>
    </>
  ),
};

const MINI_POSTS = [60, 100, 140, 180];
const TRAY = "M20 88C16 66 18 46 26 40 36 34 46 40 53 42 62 34 78 34 87 41 98 34 142 34 153 41 162 34 178 34 187 42 194 40 204 34 214 40 222 46 224 66 220 88 208 94 196 86 187 92 176 97 164 90 153 95 140 101 100 101 87 95 76 90 64 97 53 92 44 86 32 94 20 88Z";
const GUM_EDGE = "M16 99C24 93 30 91 36 91 46 91 50 98 54 99 60 92 78 92 86 99 94 92 112 92 120 99 128 92 146 92 154 99 162 92 180 92 186 99 192 92 208 91 224 99";
/** Position, tilt and height of each tooth. */
const FRONT_TEETH = [[36, -9, 3], [70, 8, -5], [103, -7, 4], [137, 8, -3], [170, -9, 4], [204, 9, -4]];
/** `turn` is how crooked the teeth are, from 1 down to 0. */
function FrontTeeth({ turn = 1 }: { turn?: number }) {
  return (
    <>
      {FRONT_TEETH.map(([x, r, y]) => (
        <path key={x} d="M-15 26C-18 6-17-20-13-26-6-30 6-30 13-26 17-20 18 6 15 26Z" className="pt-part" style={{ transform: `translate(${x}px, ${72 + y * turn}px) rotate(${r * turn}deg)` }} fill={TOOTH} />
      ))}
      <path d="M12 100C22 92 30 90 36 90 46 90 50 97 54 98 60 91 78 91 86 98 94 91 112 91 120 98 128 91 146 91 154 98 162 91 180 91 186 98 192 91 210 88 228 100V126C228 133 223 138 216 138H24C17 138 12 133 12 126Z" fill={GUM} />
    </>
  );
}
/** Small arrows: the teeth are being moved. */
const Nudge = () => <path d="M36 24H58M51 17 58 24 51 31M204 24H182M189 17 182 24 189 31" stroke={ACCENT} />;
/** Whitening gel on the front of each tooth. */
const Gel = () => (
  <>
    {FRONT_TEETH.map(([x]) => (
      <path key={x} d="M-9-16C-4-19 4-19 9-16 12-8 11 6 9 13 4 16-4 16-9 13-11 6-12-8-9-16Z" transform={`translate(${x} 68)`} fill={ADDED} stroke={ACCENT} />
    ))}
  </>
);

export function ProcedureDrawing({ scene, className = "" }: { scene: string; className?: string }) {
  const name = procedureFor(scene);
  if (!name) return null;
  const { scenes } = PROCEDURES[name];
  const now = scenes.indexOf(scene);
  return (
    <svg
      viewBox="0 0 240 172"
      aria-hidden="true"
      focusable="false"
      data-scene={scene}
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="var(--pt-line)"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {DRAWINGS[name]((s) => scenes.indexOf(s) === now, (s) => now >= scenes.indexOf(s))}
    </svg>
  );
}
