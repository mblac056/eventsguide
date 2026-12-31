/** Line-drawn fairground that stands on the footer. Purely decorative. */

const WHEEL = { x: 640, y: 118, r: 84 };
const CARS = ['#ffc94d', '#fa5a01', '#f49ab0', '#5bb5b0', '#ffc94d', '#fa5a01', '#f49ab0', '#5bb5b0'];

function Wheel() {
  const { x, y, r } = WHEEL;
  const spokes = CARS.map((fill, i) => {
    const a = (i / CARS.length) * Math.PI * 2;
    return { fill, x: Math.cos(a) * r, y: Math.sin(a) * r };
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0-46 122M0 0 46 122M-31 82h62" />
      <g className="wheel">
        <circle r={r} />
        <circle r={r - 10} />
        {spokes.map((s, i) => (
          <path key={i} d={`M0 0 ${s.x} ${s.y}`} />
        ))}
        {spokes.map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y})`}>
            <g className="wheel__car">
              <path d="M-9 6h18c0 8-4 12-9 12s-9-4-9-12Z" fill={s.fill} />
              <path d="M-9 6 0-1 9 6" />
            </g>
          </g>
        ))}
      </g>
      <circle r="6" fill="#fff" />
    </g>
  );
}

function Tree({ x, h }: { x: number; h: number }) {
  return (
    <g transform={`translate(${x} 240)`}>
      <path d={`M0 0v${-h}`} />
      <ellipse cy={-h} rx={h * 0.36} ry={h * 0.5} fill="#cfe8d8" />
      <path d={`M0 ${-h * 0.55}v${-h * 0.7}M0 ${-h * 0.85}l${h * 0.14} ${-h * 0.16}`} />
    </g>
  );
}

function Bunting({ x1, x2, y, y2 = y, sag }: { x1: number; x2: number; y: number; y2?: number; sag: number }) {
  const colors = ['#fa5a01', '#ffc94d', '#5bb5b0', '#f49ab0'];
  const n = Math.round((x2 - x1) / 22);
  const flags = Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    return { x: x1 + (x2 - x1) * t, y: y + (y2 - y) * t + 4 * sag * t * (1 - t), fill: colors[i % colors.length] };
  });
  return (
    <g>
      <path d={`M${x1} ${y}Q${(x1 + x2) / 2} ${(y + y2) / 2 + sag * 2} ${x2} ${y2}`} />
      {flags.map((f) => (
        <path key={f.x} d={`M${f.x - 6} ${f.y}h12l-6 12Z`} fill={f.fill} stroke="none" />
      ))}
    </g>
  );
}

export function Fairground() {
  return (
    <svg className="fairground" viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <g fill="none" stroke="#12324a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Tree x={60} h={62} />
        <Tree x={104} h={44} />

        {/* Stage */}
        <path d="M170 226V140h150v86" fill="#fff" />
        <path d="M158 140 245 106l87 34Z" fill="#ffc94d" />
        <path d="M154 226h182v14H154Z" fill="#fff" />
        <path d="M170 140c4 30 20 40 34 44-14 6-20 20-20 42h-14ZM320 140c-4 30-20 40-34 44 14 6 20 20 20 42h14Z" fill="#f49ab0" />
        <path d="M245 226v-38m-9 38 9-9 9 9" />
        <circle cx="245" cy="184" r="4" fill="#12324a" />

        <Bunting x1={332} x2={441} y={140} y2={159} sag={14} />

        {/* Big top */}
        <path d="M424 240v-72h116v72" fill="#fff" />
        <path d="M414 168c40-10 58-34 68-62 10 28 28 52 68 62Z" fill="#fff" />
        <path d="M441 160c22-14 34-34 41-54-1 24-6 44-14 62h-27ZM523 160c-22-14-34-34-41-54 1 24 6 44 14 62h27Z" fill="#fa5a01" stroke="none" />
        <path d="M414 168c40-10 58-34 68-62 10 28 28 52 68 62Z" />
        <path d="M414 168q8.5 12 17 0 8.5 12 17 0 8.5 12 17 0 8.5 12 17 0 8.5 12 17 0 8.5 12 17 0 8.5 12 17 0 8.5 12 17 0" fill="#fff" />
        <path d="M482 106V84" />
        <path d="M482 84c8-5 12 5 22 0v11c-10 5-14-5-22 0Z" fill="#ffc94d" />
        <path d="M466 240c0-26 6-42 16-48 10 6 16 22 16 48Z" fill="#12324a" />

        <Wheel />

        <Bunting x1={744} x2={832} y={158} sag={12} />
        <path d="M744 240v-82" />

        {/* Snack stand */}
        <path d="M832 240v-82h96v82" fill="#fff" />
        <path d="M842 178h76v28h-76Z" fill="#dff0f7" />
        <path d="M824 158h112l-8-22h-96Z" fill="#5bb5b0" />
        <path d="M836 212h88" />
        <path d="M873 136c-6-16 0-26 7-26s13 10 7 26" fill="#f49ab0" />
        <path d="M874 126h12M880 110v-6" />

        <Tree x={984} h={54} />

        {/* Tractor */}
        <path d="M1040 214v-26h34l8-28h30v54Z" fill="#fa5a01" />
        <path d="M1088 186l5-18h13v18Z" fill="#dff0f7" />
        <path d="M1052 188v-20" />
        <circle cx="1104" cy="216" r="23" fill="#fff" />
        <circle cx="1104" cy="216" r="9" fill="#ffc94d" />
        <circle cx="1050" cy="226" r="13" fill="#fff" />
        <circle cx="1050" cy="226" r="4" fill="#ffc94d" />

        <Tree x={1160} h={70} />
      </g>
    </svg>
  );
}
