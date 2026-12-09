// SVG visuals for the HRIS Mini Clinics project.
// The layout is intentionally original (top navigation, donut and ring charts,
// tile grids) and the brand is anonymized ("CARE HR"). All records are sample data.
const C = {
  side: "#0F4C4A",
  navy: "#1F7A73",
  dark: "#123B3A",
  gold: "#E9825B",
  green: "#3FA36B",
  red: "#C8463D",
  cream: "#F4E4C1",
  beige: "#E5CDA7",
  black: "#000000",
  white: "#FFFFFF",
  page: "#F2F4F3",
  line: "#DCE3E1",
  text: "#14302E",
  muted: "#73827F",
  mint: "#DDF0EC",
};
const SANS = "Nunito, sans-serif";
const DISPLAY = "'Bebas Neue', sans-serif";

const menu = ["Overview", "People", "Documents", "Time Off", "Overtime", "Settings"];

function Shell({ active, title, subtitle, children }) {
  return (
    <svg viewBox="0 0 960 560" role="img" aria-label={`HRIS ${title} screen (sample data)`} className="h-auto w-full">
      <rect width="960" height="560" fill={C.page} />

      {/* Top navigation */}
      <rect width="960" height="56" fill={C.side} />
      <text x={24} y={37} fontFamily={DISPLAY} fontSize="26" letterSpacing="1" fill={C.gold}>
        CARE HR
      </text>
      {menu.map((item, i) => {
        const x = 150 + i * 104;
        const isActive = item === active;
        return (
          <g key={item}>
            {isActive && <rect x={x - 12} y={15} width={96} height={26} rx="13" fill={C.gold} />}
            <text
              x={x + 36}
              y={33}
              textAnchor="middle"
              fontFamily={SANS}
              fontWeight={isActive ? 900 : 700}
              fontSize="12"
              fill={C.white}
              opacity={isActive ? 1 : 0.75}
            >
              {item}
            </text>
          </g>
        );
      })}
      <circle cx={880} cy={28} r="13" fill="none" stroke={C.white} strokeWidth="1.5" opacity="0.7" />
      <circle cx={887} cy={20} r="4" fill={C.gold} />
      <circle cx={922} cy={28} r="15" fill={C.gold} />
      <text x={922} y={33} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="13" fill={C.white}>
        A
      </text>

      {/* Page heading */}
      <text x={24} y={94} fontFamily={SANS} fontWeight="900" fontSize="20" fill={C.text}>
        {title}
      </text>
      <text x={24} y={110} fontFamily={SANS} fontSize="11" fill={C.muted}>
        {subtitle}
      </text>
      {children}
    </svg>
  );
}

function Card({ x, y, w, h, title, right }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="14" fill={C.white} stroke={C.line} />
      {title && (
        <text x={x + 18} y={y + 28} fontFamily={SANS} fontWeight="900" fontSize="13" fill={C.text}>
          {title}
        </text>
      )}
      {right && (
        <text x={x + w - 18} y={y + 28} textAnchor="end" fontFamily={SANS} fontWeight="700" fontSize="11" fill={C.muted}>
          {right}
        </text>
      )}
    </g>
  );
}

function Pill({ x, y, text, fill, color = C.white, w = 64 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={18} rx="9" fill={fill} />
      <text x={x + w / 2} y={y + 12.5} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="9.5" fill={color}>
        {text}
      </text>
    </g>
  );
}

export function HrisDashboardMockup() {
  const r = 66;
  const circ = 2 * Math.PI * r;
  const segments = [
    ["Active", 112, C.green],
    ["Expiring soon", 9, C.gold],
    ["Expired", 7, C.red],
  ];
  const total = segments.reduce((sum, [, v]) => sum + v, 0);
  let offset = 0;

  const completeness = [
    ["Medical", 92],
    ["Marketing", 80],
    ["Finance", 70],
    ["General", 65],
  ];
  const activity = [
    ["Leave approved", "Budi S. · 23-25 Nov", C.green],
    ["Document expiring", "STR license · Clinic A", C.gold],
    ["Overtime rejected", "Request #13 · HR Manager", C.red],
    ["Clinic updated", "Clinic B · address", C.navy],
    ["New employee", "Sari W. · Front desk", C.navy],
  ];

  return (
    <Shell active="Overview" title="Overview" subtitle="Everything across your clinics at a glance">
      {/* Document status donut */}
      <Card x={24} y={126} w={296} h={300} title="Document status" />
      <g transform="rotate(-90 172 262)">
        <circle cx={172} cy={262} r={r} fill="none" stroke={C.line} strokeWidth="22" />
        {segments.map(([label, value, color]) => {
          const len = (value / total) * circ;
          const el = (
            <circle
              key={label}
              cx={172}
              cy={262}
              r={r}
              fill="none"
              stroke={color}
              strokeWidth="22"
              strokeDasharray={`${len} ${circ - len}`}
              strokeDashoffset={-offset}
            />
          );
          offset += len;
          return el;
        })}
      </g>
      <text x={172} y={262} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="26" fill={C.text}>
        {total}
      </text>
      <text x={172} y={280} textAnchor="middle" fontFamily={SANS} fontSize="11" fill={C.muted}>
        archives
      </text>
      {segments.map(([label, value, color], i) => (
        <g key={label}>
          <circle cx={48 + i * 92} cy={372} r="5" fill={color} />
          <text x={58 + i * 92} y={376} fontFamily={SANS} fontSize="10.5" fill={C.text}>
            {label}
          </text>
          <text x={58 + i * 92} y={394} fontFamily={SANS} fontWeight="900" fontSize="13" fill={C.text}>
            {value}
          </text>
        </g>
      ))}

      {/* Completeness bars */}
      <Card x={336} y={126} w={300} h={300} title="Profile completeness" right="by division" />
      {completeness.map(([label, value], i) => {
        const y = 182 + i * 58;
        return (
          <g key={label}>
            <text x={354} y={y} fontFamily={SANS} fontWeight="700" fontSize="11.5" fill={C.text}>
              {label}
            </text>
            <text x={618} y={y} textAnchor="end" fontFamily={SANS} fontWeight="900" fontSize="11.5" fill={C.text}>
              {`${value}%`}
            </text>
            <rect x={354} y={y + 10} width={264} height={12} rx="6" fill={C.mint} />
            <rect x={354} y={y + 10} width={(264 * value) / 100} height={12} rx="6" fill={value >= 80 ? C.navy : C.gold} />
          </g>
        );
      })}

      {/* Activity timeline */}
      <Card x={652} y={126} w={284} h={300} title="Recent activity" />
      <line x1={676} x2={676} y1={168} y2={396} stroke={C.line} strokeWidth="2" />
      {activity.map(([title, detail, color], i) => {
        const y = 172 + i * 54;
        return (
          <g key={title}>
            <circle cx={676} cy={y} r="7" fill={C.white} stroke={color} strokeWidth="3" />
            <text x={694} y={y + 2} fontFamily={SANS} fontWeight="800" fontSize="11.5" fill={C.text}>
              {title}
            </text>
            <text x={694} y={y + 18} fontFamily={SANS} fontSize="10" fill={C.muted}>
              {detail}
            </text>
          </g>
        );
      })}

      {/* Bottom row */}
      {[
        ["Clinic A", "24 employees · 3 divisions", C.navy],
        ["Clinic B", "18 employees · 3 divisions", C.navy],
      ].map(([name, detail, color], i) => (
        <g key={name}>
          <Card x={24 + i * 312} y={442} w={296} h={96} />
          <rect x={42 + i * 312} y={462} width={56} height={56} rx="14" fill={C.mint} />
          <rect x={58 + i * 312} y={474} width={24} height={32} rx="3" fill={color} />
          <rect x={64 + i * 312} y={480} width={5} height={5} fill={C.white} />
          <rect x={72 + i * 312} y={480} width={5} height={5} fill={C.white} />
          <rect x={64 + i * 312} y={490} width={5} height={5} fill={C.white} />
          <rect x={72 + i * 312} y={490} width={5} height={5} fill={C.white} />
          <text x={114 + i * 312} y={486} fontFamily={SANS} fontWeight="900" fontSize="15" fill={C.text}>
            {name}
          </text>
          <text x={114 + i * 312} y={504} fontFamily={SANS} fontSize="11" fill={C.muted}>
            {detail}
          </text>
        </g>
      ))}
      <rect x={652} y={442} width={284} height={96} rx="14" fill={C.side} />
      <text x={672} y={476} fontFamily={SANS} fontWeight="700" fontSize="11.5" fill={C.white} opacity="0.8">
        Waiting for approval
      </text>
      <text x={672} y={514} fontFamily={DISPLAY} fontSize="40" fill={C.gold}>
        3
      </text>
      <text x={700} y={512} fontFamily={SANS} fontSize="11.5" fill={C.white}>
        2 leave · 1 overtime
      </text>
    </Shell>
  );
}

export function HrisEmployeeMockup() {
  const info = [
    ["Employee ID", "EMP-DEMO-005"],
    ["Division", "Marketing"],
    ["Clinic", "Clinic B"],
    ["Position", "Staff"],
    ["Contract", "Nov 2026 - Oct 2027"],
  ];
  const docs = [
    ["CV", "Uploaded 2 Nov 2026", "done"],
    ["ID Card (KTP)", "Required", "missing"],
    ["Work Contract", "Valid until Oct 2027", "done"],
  ];
  return (
    <Shell active="People" title="Employee profile" subtitle="People › Budi Santoso">
      {/* Profile card */}
      <Card x={24} y={126} w={280} h={412} />
      <rect x={24} y={126} width={280} height={70} rx="14" fill={C.mint} />
      <circle cx={164} cy={200} r="42" fill={C.navy} stroke={C.white} strokeWidth="5" />
      <text x={164} y={209} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="24" fill={C.white}>
        BS
      </text>
      <text x={164} y={266} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="16" fill={C.text}>
        Budi Santoso
      </text>
      <Pill x={128} y={276} w={72} text="EMPLOYEE" fill={C.mint} color={C.navy} />
      {info.map(([label, value], i) => {
        const y = 326 + i * 40;
        return (
          <g key={label}>
            <text x={44} y={y} fontFamily={SANS} fontSize="10.5" fill={C.muted}>
              {label}
            </text>
            <text x={284} y={y} textAnchor="end" fontFamily={SANS} fontWeight="800" fontSize="11.5" fill={C.text}>
              {value}
            </text>
            {i < info.length - 1 && <line x1={44} x2={284} y1={y + 16} y2={y + 16} stroke={C.line} />}
          </g>
        );
      })}

      {/* Segmented tabs */}
      <rect x={320} y={126} width={616} height={50} rx="14" fill={C.white} stroke={C.line} />
      {["Employment", "Documents", "Time Off"].map((tab, i) => (
        <g key={tab}>
          {tab === "Documents" && <rect x={330 + i * 200} y={134} width={196} height={34} rx="10" fill={C.side} />}
          <text
            x={428 + i * 200}
            y={156}
            textAnchor="middle"
            fontFamily={SANS}
            fontWeight={tab === "Documents" ? 900 : 700}
            fontSize="12"
            fill={tab === "Documents" ? C.white : C.muted}
          >
            {tab}
          </text>
        </g>
      ))}

      {/* Document tiles */}
      <Card x={320} y={192} w={616} h={346} title="Required documents" right="2 of 3 complete" />
      <rect x={338} y={232} width={580} height={8} rx="4" fill={C.mint} />
      <rect x={338} y={232} width={387} height={8} rx="4" fill={C.navy} />
      {[...docs, null].map((doc, i) => {
        const x = 338 + (i % 2) * 296;
        const y = 256 + Math.floor(i / 2) * 136;
        if (!doc) {
          return (
            <g key="upload">
              <rect x={x} y={y} width={284} height={120} rx="12" fill={C.page} stroke={C.navy} strokeWidth="1.5" strokeDasharray="6 5" />
              <circle cx={x + 142} cy={y + 46} r="16" fill={C.gold} />
              <text x={x + 142} y={y + 52} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="20" fill={C.white}>
                +
              </text>
              <text x={x + 142} y={y + 88} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="12" fill={C.navy}>
                Upload a new file
              </text>
            </g>
          );
        }
        const [name, detail, state] = doc;
        const done = state === "done";
        return (
          <g key={name}>
            <rect x={x} y={y} width={284} height={120} rx="12" fill={done ? "#F1F8F4" : "#FCEFEC"} stroke={done ? "#CBE6D6" : "#F2C9C1"} />
            <rect x={x + 18} y={y + 18} width={34} height={42} rx="5" fill={C.white} stroke={done ? C.green : C.red} strokeWidth="1.5" />
            <path d={`M${x + 40} ${y + 18} v10 h12`} fill="none" stroke={done ? C.green : C.red} strokeWidth="1.5" />
            <text x={x + 66} y={y + 36} fontFamily={SANS} fontWeight="900" fontSize="13" fill={C.text}>
              {name}
            </text>
            <text x={x + 66} y={y + 54} fontFamily={SANS} fontSize="10.5" fill={C.muted}>
              {detail}
            </text>
            <Pill
              x={x + 18}
              y={y + 84}
              w={done ? 74 : 64}
              text={done ? "✓ Uploaded" : "Missing"}
              fill={done ? C.green : C.red}
            />
          </g>
        );
      })}
    </Shell>
  );
}

export function HrisLeaveMockup() {
  const steps = [
    ["Submitted", "19 Nov", "done"],
    ["Supervisor", "20 Nov", "done"],
    ["HR Manager", "20 Nov", "done"],
    ["Approved", "Balance updated", "final"],
  ];
  const r = 62;
  const circ = 2 * Math.PI * r;
  const remaining = 9;
  const entitlement = 12;
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const leaveDays = [23, 24, 25];

  return (
    <Shell active="Time Off" title="Time off" subtitle="Leave and overtime, approved in stages">
      {/* Approval stepper */}
      <Card x={24} y={126} w={912} h={102} />
      <text x={44} y={170} fontFamily={SANS} fontWeight="900" fontSize="14" fill={C.text}>
        Annual leave
      </text>
      <text x={44} y={188} fontFamily={SANS} fontSize="11" fill={C.muted}>
        23-25 Nov 2026 · 3 days
      </text>
      <line x1={330} x2={870} y1={168} y2={168} stroke={C.navy} strokeWidth="4" />
      {steps.map(([label, detail, state], i) => {
        const x = 330 + i * 180;
        return (
          <g key={label}>
            <circle cx={x} cy={168} r="14" fill={state === "final" ? C.green : C.navy} stroke={C.white} strokeWidth="3" />
            <path d={`M${x - 5} 168 l3.5 3.5 l6.5 -7`} fill="none" stroke={C.white} strokeWidth="2.5" />
            <text x={x} y={202} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="12" fill={C.text}>
              {label}
            </text>
            <text x={x} y={216} textAnchor="middle" fontFamily={SANS} fontSize="10" fill={C.muted}>
              {detail}
            </text>
          </g>
        );
      })}

      {/* Balance ring */}
      <Card x={24} y={238} w={440} h={300} title="Leave balance 2026" right="resets every 1 January" />
      <g transform="rotate(-90 132 388)">
        <circle cx={132} cy={388} r={r} fill="none" stroke={C.mint} strokeWidth="18" />
        <circle
          cx={132}
          cy={388}
          r={r}
          fill="none"
          stroke={C.navy}
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={`${(remaining / entitlement) * circ} ${circ}`}
        />
      </g>
      <text x={132} y={392} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="28" fill={C.text}>
        {remaining}
      </text>
      <text x={132} y={410} textAnchor="middle" fontFamily={SANS} fontSize="11" fill={C.muted}>
        days left
      </text>
      {[
        ["Entitlement", "12 days"],
        ["Used / requested", "3 days"],
        ["Tenure", "1 month"],
      ].map(([label, value], i) => (
        <g key={label}>
          <text x={240} y={334 + i * 40} fontFamily={SANS} fontSize="10.5" fill={C.muted}>
            {label}
          </text>
          <text x={240} y={350 + i * 40} fontFamily={SANS} fontWeight="900" fontSize="14" fill={C.text}>
            {value}
          </text>
        </g>
      ))}
      <rect x={240} y={466} width={200} height={34} rx="10" fill={C.gold} />
      <text x={340} y={488} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="12.5" fill={C.white}>
        + New leave request
      </text>

      {/* Mini calendar + overtime */}
      <Card x={480} y={238} w={456} h={300} title="November 2026" />
      {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
        <text key={`${d}-${i}`} x={526 + i * 58} y={290} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={C.muted}>
          {d}
        </text>
      ))}
      {days.map((d) => {
        const col = (d - 1) % 7;
        const row = Math.floor((d - 1) / 7);
        const cx = 526 + col * 58;
        const cy = 312 + row * 30;
        const isLeave = leaveDays.includes(d);
        return (
          <g key={d}>
            {isLeave && <rect x={cx - 22} y={cy - 12} width={44} height={22} rx="11" fill={C.gold} />}
            <text
              x={cx}
              y={cy + 4}
              textAnchor="middle"
              fontFamily={SANS}
              fontWeight={isLeave ? 900 : 600}
              fontSize="11"
              fill={isLeave ? C.white : col === 0 ? C.red : C.text}
            >
              {d}
            </text>
          </g>
        );
      })}
      <rect x={498} y={470} width={420} height={50} rx="12" fill={C.mint} />
      <text x={514} y={490} fontFamily={SANS} fontWeight="900" fontSize="12" fill={C.text}>
        Overtime today · Workday
      </text>
      <text x={514} y={507} fontFamily={SANS} fontSize="10.5" fill={C.muted}>
        Your division swaps overtime for time off in lieu
      </text>
      <rect x={826} y={482} width={80} height={26} rx="8" fill={C.side} />
      <text x={866} y={499} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="11" fill={C.white}>
        Request
      </text>
    </Shell>
  );
}

function Box({ x, y, w, h, text, sub, fill = C.cream, color = C.black, size = 14 }) {
  return (
    <g>
      <rect x={x + 5} y={y + 5} width={w} height={h} rx="10" fill={C.black} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={fill} stroke={C.black} strokeWidth="2.5" />
      <text x={x + w / 2} y={sub ? y + h / 2 - 2 : y + h / 2 + 5} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize={size} fill={color}>
        {text}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontFamily={SANS} fontSize="10.5" fill={color} opacity="0.8">
          {sub}
        </text>
      )}
    </g>
  );
}

export function HrisArchitecture() {
  const arrow = { stroke: C.black, strokeWidth: 2.4, fill: "none", markerEnd: "url(#hris-arrow)" };
  const modules = ["Auth & RBAC", "Documents & expiry", "Leave", "Overtime", "Master data", "Audit log"];
  return (
    <svg viewBox="0 0 960 440" role="img" aria-label="HRIS architecture" className="h-auto w-full">
      <defs>
        <marker id="hris-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.black} />
        </marker>
      </defs>
      <rect width="960" height="440" fill="#FBF6EA" />

      <Box x={24} y={170} w={130} h={60} text="Clinic staff" sub="HR, managers, staff" fill="#E4C580" />
      <line x1={154} y1={200} x2={206} y2={200} {...arrow} />

      {/* Docker boundary */}
      <rect x={214} y={30} width={520} height={380} rx="16" fill="rgba(3,42,59,0.05)" stroke="#032A3B" strokeWidth="2.5" strokeDasharray="8 6" />
      <rect x={234} y={17} width={170} height={26} rx="13" fill="#032A3B" stroke={C.black} strokeWidth="2" />
      <text x={319} y={35} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="12.5" fill={C.cream}>
        DOCKER CONTAINERS
      </text>

      <Box x={234} y={170} w={140} h={60} text="React.js" sub="Web app (SPA)" fill="#032A3B" color={C.cream} size={16} />
      <line x1={374} y1={192} x2={410} y2={192} {...arrow} />
      <line x1={414} y1={210} x2={378} y2={210} {...arrow} />
      <text x={394} y={184} textAnchor="middle" fontFamily={SANS} fontSize="10" fill="#032A3B">
        REST
      </text>

      <rect x={419} y={65} width={200} height={300} rx="12" fill={C.black} />
      <rect x={414} y={60} width={200} height={300} rx="12" fill={C.cream} stroke={C.black} strokeWidth="2.5" />
      <text x={514} y={88} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="16" fill={C.black}>
        Express.js API
      </text>
      {modules.map((m, i) => (
        <g key={m}>
          <rect x={432} y={102 + i * 40} width={164} height={30} rx="8" fill={C.white} stroke={C.black} strokeWidth="1.5" />
          <text x={514} y={122 + i * 40} textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="11.5" fill={C.black}>
            {m}
          </text>
        </g>
      ))}

      <line x1={614} y1={200} x2={640} y2={200} {...arrow} />
      <Box x={644} y={170} w={76} h={60} text="PG" sub="PostgreSQL" fill="#032A3B" color={C.cream} size={18} />

      <path d="M614 110 H760 V160 H790" {...arrow} />
      <Box x={794} y={130} w={146} h={60} text="Object Storage" sub="Employee documents" fill={C.white} size={13} />
      <path d="M614 300 H760 V260 H790" {...arrow} />
      <Box x={794} y={232} w={146} h={60} text="Expiry tracking" sub="Active · soon · expired" fill="#B81D24" color={C.cream} size={13} />
    </svg>
  );
}
