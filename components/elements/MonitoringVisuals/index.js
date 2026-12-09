// SVG visuals for the Way4 Transaction Monitoring project.
// Numbers in the dashboard are illustrative; real bank figures stay private.
const C = {
  navy: "#032A3B",
  gold: "#E4C580",
  cream: "#F4E4C1",
  beige: "#E5CDA7",
  red: "#B81D24",
  green: "#2BB673",
  black: "#000000",
  white: "#FFFFFF",
};
const SANS = "Nunito, sans-serif";
const DISPLAY = "'Bebas Neue', sans-serif";

function Box({
  x,
  y,
  w,
  h,
  text,
  sub,
  fill = C.cream,
  color = C.black,
  size = 15,
  font = SANS,
  rx = 10,
}) {
  return (
    <g>
      <rect x={x + 5} y={y + 5} width={w} height={h} rx={rx} fill={C.black} />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={C.black} strokeWidth="2.5" />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 2 : y + h / 2 + size / 3}
        textAnchor="middle"
        fontFamily={font}
        fontWeight="800"
        fontSize={size}
        fill={color}
      >
        {text}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 15}
          textAnchor="middle"
          fontFamily={SANS}
          fontSize="11"
          fill={color}
          opacity="0.8"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Panel({ x, y, w, h, title }) {
  return (
    <g>
      <rect x={x + 6} y={y + 6} width={w} height={h} rx="14" fill={C.black} />
      <rect x={x} y={y} width={w} height={h} rx="14" fill={C.beige} stroke={C.black} strokeWidth="2.5" />
      <path
        d={`M${x} ${y + 40} V${y + 14} a14 14 0 0 1 14 -14 H${x + w - 14} a14 14 0 0 1 14 14 V${y + 40} Z`}
        fill={C.navy}
        stroke={C.black}
        strokeWidth="2.5"
      />
      <text
        x={x + w / 2}
        y={y + 29}
        textAnchor="middle"
        fontFamily={DISPLAY}
        fontSize="22"
        letterSpacing="1.5"
        fill={C.cream}
      >
        {title}
      </text>
    </g>
  );
}

export function ArchitectureDiagram() {
  const arrow = { stroke: C.black, strokeWidth: 2.5, fill: "none", markerEnd: "url(#arch-arrow)" };
  const channels = [
    "ATM / CRM",
    "EDC bjb BiSA!",
    "EDC UMKM · Cash Pick Up",
    "EDC Merchant",
    "DIGI bank bjb (M-Banking) *",
  ];
  const switchers = ["PRIMA", "LINK", "ATM BERSAMA"];

  return (
    <svg viewBox="0 0 960 560" role="img" aria-label="Way4 switching architecture with Elastic monitoring" className="h-auto w-full">
      <defs>
        <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.black} />
        </marker>
        <marker id="arch-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.red} />
        </marker>
      </defs>

      {/* E-Channel */}
      <Panel x={20} y={20} w={230} h={360} title="E-CHANNEL" />
      {channels.map((label, i) => (
        <Box key={label} x={40} y={76 + i * 56} w={190} h={42} text={label} size={label.length > 16 ? 12.5 : 14} fill={C.cream} />
      ))}
      <text x={22} y={400} fontFamily={SANS} fontSize="11" fill={C.navy}>
        * DIGI enters through middleware first
      </text>
      <line x1={250} y1={230} x2={374} y2={230} {...arrow} />

      {/* Way4 core */}
      <Box x={380} y={190} w={170} h={80} text="WAY4" sub="Switching" fill={C.gold} size={34} font={DISPLAY} rx={14} />

      {/* Transaction control -> middleware -> core banking */}
      <Box x={385} y={40} w={160} h={56} text="Transaction Control" size={14} />
      <line x1={465} y1={190} x2={465} y2={103} {...arrow} />
      <Box x={600} y={20} w={150} h={44} text="Middleware 1" size={14} />
      <Box x={600} y={76} w={150} h={44} text="Middleware 2" size={14} />
      <path d="M545 68 H572 V42 H594" {...arrow} />
      <path d="M572 68 V98 H594" {...arrow} />
      <Box x={800} y={28} w={140} h={84} text="Core Banking" sub="System" fill={C.navy} color={C.cream} size={16} />
      <path d="M750 42 H775 V70 H794" {...arrow} />
      <path d="M750 98 H775 V70" stroke={C.black} strokeWidth="2.5" fill="none" />

      {/* Switcher networks */}
      <Panel x={700} y={160} w={240} h={200} title="SWITCHER NETWORKS" />
      {switchers.map((label, i) => (
        <Box key={label} x={720} y={212 + i * 48} w={200} h={36} text={label} size={14} fill={C.cream} />
      ))}
      <text x={623} y={206} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="12" fill={C.navy}>
        ISO 8583
      </text>
      <line x1={550} y1={215} x2={694} y2={215} {...arrow} />
      <line x1={700} y1={245} x2={556} y2={245} {...arrow} />

      {/* HSM */}
      <line x1={465} y1={270} x2={465} y2={304} {...arrow} />
      <Box x={395} y={310} w={140} h={52} text="HSM" sub="PIN · MAC · Keys" fill={C.navy} color={C.cream} size={18} />

      {/* Elastic monitoring lane */}
      <rect x={20} y={430} width={920} height={115} rx="14" fill="rgba(184,29,36,0.07)" stroke={C.red} strokeWidth="2.5" strokeDasharray="8 6" />
      <rect x={40} y={416} width={280} height={28} rx="14" fill={C.red} stroke={C.black} strokeWidth="2" />
      <text x={180} y={435} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="13" fill={C.cream}>
        ELASTIC MONITORING · MY PROJECT
      </text>
      <path
        d="M380 250 H340 V455 H145 V464"
        stroke={C.red}
        strokeWidth="2.5"
        strokeDasharray="6 5"
        fill="none"
        markerEnd="url(#arch-arrow-red)"
      />
      <Box x={45} y={470} w={200} h={52} text="Way4 Transaction Logs" size={13} />
      <Box x={295} y={470} w={170} h={52} text="Elasticsearch" sub="index & search" fill={C.gold} size={15} />
      <Box x={515} y={470} w={190} h={52} text="Kibana Dashboard" sub="per channel & RC" size={15} />
      <Box x={755} y={470} w={170} h={52} text="Proactive Alerts" sub="threshold based" fill={C.red} color={C.cream} size={15} />
      <line x1={245} y1={496} x2={289} y2={496} {...arrow} />
      <line x1={465} y1={496} x2={509} y2={496} {...arrow} />
      <line x1={705} y1={496} x2={749} y2={496} {...arrow} />
    </svg>
  );
}

const kpis = [
  { label: "Total Transaction", value: "12,480", fill: C.white, color: C.navy },
  { label: "Success Rate", value: "94.2%", fill: C.green, color: C.white },
  { label: "Customer Decline", value: "4.6%", fill: C.gold, color: C.black },
  { label: "System Error", value: "1.2%", fill: "#E5534B", color: C.white },
];

const series = [
  { color: "#2EC4B6", values: [6, 9, 14, 8, 12, 18, 10, 7, 15, 11, 9, 13, 8, 12, 10, 16, 9, 11, 7, 10] },
  { color: "#4D96FF", values: [3, 5, 4, 7, 5, 6, 8, 4, 6, 5, 7, 4, 6, 8, 5, 4, 6, 5, 7, 4] },
  { color: C.red, values: [1, 2, 1, 3, 2, 1, 4, 2, 1, 2, 3, 1, 2, 1, 5, 2, 1, 2, 1, 2] },
];

const rows = [
  ["ATM", "4,120", "3,911", "94.9%", "3", "normal"],
  ["E-Channel IBFT", "3,560", "3,466", "97.4%", "1", "normal"],
  ["Jalin", "1,680", "1,588", "94.5%", "0", "normal"],
  ["Artajasa", "1,490", "1,325", "88.9%", "9", "warning"],
  ["EDC", "980", "872", "89.0%", "4", "normal"],
];
const cols = [36, 330, 440, 560, 680, 800];
const headers = ["Service Channel", "Total", "RC 00", "Success", "RC 68", "Status"];

export function DashboardMockup() {
  const toPoints = (values) =>
    values.map((v, i) => `${40 + i * 22},${310 - v * 5}`).join(" ");

  return (
    <svg viewBox="0 0 960 560" role="img" aria-label="Transaction monitoring dashboard (illustrative data)" className="h-auto w-full">
      <rect width="960" height="560" fill="#FBF6EA" />
      <rect width="960" height="44" fill={C.navy} />
      <circle cx="26" cy="22" r="7" fill={C.gold} />
      <text x={42} y={28} fontFamily={SANS} fontWeight="800" fontSize="15" fill={C.cream}>
        Way4 Transaction Monitoring
      </text>
      <rect x={808} y={11} width={132} height={22} rx="11" fill={C.cream} />
      <text x={874} y={26} textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="12" fill={C.navy}>
        Last 15 minutes
      </text>

      {kpis.map((kpi, i) => {
        const x = 20 + i * 230;
        return (
          <g key={kpi.label}>
            <rect x={x + 4} y={68} width={214} height={96} rx="10" fill={C.black} />
            <rect x={x} y={64} width={214} height={96} rx="10" fill={kpi.fill} stroke={C.black} strokeWidth="2" />
            <text x={x + 14} y={90} fontFamily={SANS} fontWeight="700" fontSize="13" fill={kpi.color}>
              {kpi.label}
            </text>
            <text x={x + 200} y={142} textAnchor="end" fontFamily={SANS} fontWeight="900" fontSize="34" fill={kpi.color}>
              {kpi.value}
            </text>
          </g>
        );
      })}

      {/* Response-code trend */}
      <rect x={20} y={180} width={460} height={146} rx="10" fill={C.white} stroke={C.black} strokeWidth="2" />
      <text x={36} y={202} fontFamily={SANS} fontWeight="800" fontSize="13" fill={C.navy}>
        Response codes over time
      </text>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={40} x2={460} y1={310 - i * 30} y2={310 - i * 30} stroke="#E8E1D0" strokeWidth="1" />
      ))}
      {series.map((s) => (
        <polyline key={s.color} points={toPoints(s.values)} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinejoin="round" />
      ))}

      {/* Success split bar */}
      <rect x={500} y={180} width={440} height={146} rx="10" fill={C.white} stroke={C.black} strokeWidth="2" />
      <text x={516} y={202} fontFamily={SANS} fontWeight="800" fontSize="13" fill={C.navy}>
        Transaction outcome
      </text>
      <rect x={520} y={232} width={400} height={30} rx="6" fill="#EEE" stroke={C.black} strokeWidth="2" />
      <rect x={521} y={233} width={376} height={28} fill={C.green} />
      <rect x={897} y={233} width={18} height={28} fill={C.gold} />
      <rect x={915} y={233} width={4} height={28} fill="#E5534B" />
      <text x={709} y={252} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="13" fill={C.white}>
        94.2% success
      </text>
      {[
        ["Success", C.green, 520],
        ["Customer decline", C.gold, 630],
        ["System error", "#E5534B", 790],
      ].map(([label, color, x]) => (
        <g key={label}>
          <circle cx={x + 6} cy={296} r="6" fill={color} stroke={C.black} strokeWidth="1.5" />
          <text x={x + 18} y={300} fontFamily={SANS} fontSize="12" fill={C.black}>
            {label}
          </text>
        </g>
      ))}

      {/* Channel table */}
      <rect x={20} y={342} width={920} height={182} rx="10" fill={C.white} stroke={C.black} strokeWidth="2" />
      <path d="M20 372 V352 a10 10 0 0 1 10 -10 H930 a10 10 0 0 1 10 10 V372 Z" fill={C.beige} />
      {headers.map((h, i) => (
        <text key={h} x={cols[i]} y={362} fontFamily={SANS} fontWeight="800" fontSize="12" fill={C.navy}>
          {h}
        </text>
      ))}
      {rows.map((row, r) => {
        const y = 372 + r * 30;
        return (
          <g key={row[0]}>
            {r > 0 && <line x1={20} x2={940} y1={y} y2={y} stroke="#EFE8D8" />}
            {row.slice(0, 5).map((cell, c) => (
              <text
                key={c}
                x={cols[c]}
                y={y + 20}
                fontFamily={SANS}
                fontWeight={c === 0 ? 700 : 400}
                fontSize="13"
                fill={C.black}
              >
                {cell}
              </text>
            ))}
            <rect
              x={cols[5]}
              y={y + 7}
              width={78}
              height={17}
              rx="8.5"
              fill={row[5] === "normal" ? C.green : C.gold}
            />
            <text x={cols[5] + 39} y={y + 20} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="11" fill={row[5] === "normal" ? C.white : C.black}>
              {row[5].toUpperCase()}
            </text>
          </g>
        );
      })}

      <text x={940} y={548} textAnchor="end" fontFamily={SANS} fontStyle="italic" fontSize="11" fill={C.navy}>
        Illustrative data. Real transaction figures are confidential.
      </text>
    </svg>
  );
}
