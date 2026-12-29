import type { ToothType } from "@/content/patientTools/types";

const MOLAR_CROWN = "M20 26C26 10 40 10 48 18 56 12 64 12 72 18 80 10 94 10 100 26 106 46 98 62 96 76";
const SIDE: Record<ToothType, string> = {
  incisor: "M41 13C53 8 67 8 79 13 84 34 81 57 75 76 73 112 69 150 60 176 51 150 47 112 45 76 39 57 36 34 41 13Z",
  canine: "M60 6C73 14 84 26 84 42 83 57 79 67 76 77 75 118 71 156 61 184 51 156 45 118 44 77 41 67 37 57 36 42 36 26 47 14 60 6Z",
  premolar: "M37 23C43 10 54 12 60 20 66 12 77 10 83 23 89 42 83 61 78 76 77 110 72 146 62 170 52 148 44 112 42 76 37 61 31 42 37 23Z",
  molar: `${MOLAR_CROWN}C96 110 92 146 82 168 74 160 72 124 68 102 64 92 56 92 52 102 48 124 46 160 38 168 28 146 24 110 24 76 22 62 14 46 20 26Z`,
  wisdom: "M24 30C30 14 42 14 50 22 57 15 65 15 71 22 79 14 90 16 96 30 101 48 94 62 92 76 91 104 82 130 68 146 62 140 62 122 59 108 56 122 56 138 48 146 34 128 28 102 28 76 26 62 19 48 24 30Z",
};

/** Side view with the root in the gum. Upper teeth hang down, so they are drawn upside down. */
export function ToothSideView({ type, arch, className = "" }: { type: ToothType; arch: "upper" | "lower"; className?: string }) {
  return (
    <svg viewBox="0 0 120 190" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id="pt-side" x1="0" x2="1">
          <stop offset="0" stopColor="#FFFEFA" />
          <stop offset=".55" stopColor="#FBF4E5" />
          <stop offset="1" stopColor="#E4D3B4" />
        </linearGradient>
        <linearGradient id="pt-root" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".38" stopColor="#E9CF9F" stopOpacity="0" />
          <stop offset=".48" stopColor="#E3C792" stopOpacity=".75" />
          <stop offset="1" stopColor="#D8B87E" stopOpacity=".9" />
        </linearGradient>
      </defs>
      <g transform={arch === "upper" ? "rotate(180 60 95)" : undefined}>
        <path d="M4 88C18 76 32 76 42 82 54 86 66 86 78 82 88 76 102 76 116 88V178C116 184 112 188 106 188H14C8 188 4 184 4 178Z" fill="#EBA8A1" />
        {type === "molar" && arch === "upper" && <path d="M60 80C72 110 70 150 60 174 50 150 48 110 60 80Z" fill="#DDBE86" stroke="#B4966A" strokeWidth="1.5" />}
        <path d={SIDE[type]} fill="url(#pt-side)" />
        <path d={SIDE[type]} fill="url(#pt-root)" stroke="#B4966A" strokeWidth="1.8" strokeLinejoin="round" />
        {(type === "molar" || type === "wisdom") && <path d="M48 20C47 30 50 36 54 40M72 20C73 30 70 36 66 40" fill="none" stroke="#C9AE7E" strokeWidth="1.500" strokeLinecap="round" />}
      </g>
    </svg>
  );
}

/** Cut-away tooth. The chosen layer keeps its color while the others fade. */
export function InsideTooth({ active, className = "" }: { active: string; className?: string }) {
  const show = (id: string) => ({ opacity: active === id ? 1 : 0.42, transition: "opacity .25s" });
  const edge = (id: string) => ({ stroke: active === id ? "var(--pt-ink)" : "#A98E63", strokeWidth: active === id ? 3 : 1.5 });
  return (
    <svg viewBox="0 0 300 330" aria-hidden="true" focusable="false" className={className} strokeLinejoin="round">
      <path style={show("bone")} {...edge("bone")} fill="#EAD9BC" d="M10 190C40 178 62 182 78 196V322H10ZM290 190C260 178 238 182 222 196V322H290ZM78 322V270C96 300 112 316 118 322ZM222 322V270C204 300 188 316 182 322ZM136 322C146 296 148 262 150 246 152 262 154 296 164 322Z" />
      <g style={show("bone")} fill="#D8C09A">
        {[[28, 214], [50, 232], [30, 256], [56, 274], [34, 296], [270, 214], [248, 232], [268, 258], [244, 276], [266, 298]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />
        ))}
      </g>
      <path style={show("gum")} {...edge("gum")} fill="#EBA09A" d="M10 192V166C34 150 60 144 80 128 84 150 82 172 80 198 62 182 40 180 10 192ZM290 192V166C266 150 240 144 220 128 216 150 218 172 220 198 238 182 260 180 290 192Z" />
      <path style={show("dentin")} {...edge("dentin")} fill="#F2DBA6" d="M84 76C96 58 118 62 132 74 144 66 156 66 168 74 182 62 204 58 216 76 222 104 216 126 214 150 216 206 206 268 186 308 176 296 176 240 162 206 156 196 144 196 138 206 124 240 124 296 114 308 94 268 84 206 86 150 84 126 78 104 84 76Z" />
      <path style={show("enamel")} {...edge("enamel")} fill="#FFFDF6" d="M80 132C64 98 62 58 82 34 100 16 124 24 134 38 144 30 156 30 166 38 176 24 200 16 218 34 238 58 236 98 220 132 220 108 222 90 210 78 196 66 182 74 168 86 156 78 144 78 132 86 118 74 104 66 90 78 78 90 80 108 80 132Z" />
      <path style={show("pulp")} {...edge("pulp")} fill="#DF6A66" d="M112 104C118 94 128 100 136 112 146 108 154 108 164 112 172 100 182 94 188 104 194 128 190 158 188 176 188 220 186 262 184 288 178 262 176 214 166 184 158 176 142 176 134 184 124 214 122 262 116 288 114 262 112 220 112 176 110 158 106 128 112 104Z" />
      <path style={show("pulp")} fill="none" stroke="#FFE3A8" strokeWidth="2.5" strokeLinecap="round" d="M118 118C124 150 118 200 117 264M182 118C176 150 182 200 183 264M128 122C136 136 164 136 172 122" />
    </svg>
  );
}
