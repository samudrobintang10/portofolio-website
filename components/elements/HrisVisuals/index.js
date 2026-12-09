// SVG visuals for the HRIS Mini Clinics project.
// Client brand is anonymized ("CARE HR") and all records are sample data.
// Teal + coral palette, deliberately different from the client's real
// navy + gold branding.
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
  page: "#EEF1F5",
  line: "#DDE2E8",
  text: "#1A2B3C",
  muted: "#7A8594",
};
const SANS = "Nunito, sans-serif";
const DISPLAY = "'Bebas Neue', sans-serif";

const menu = [
  "Dashboard",
  "Documents",
  "Users",
  "Divisions",
  "Clinics",
  "Holidays",
  "Leave",
  "Overtime",
  "My Account",
];

function Shell({ active, title, children, height = 560 }) {
  return (
    <svg viewBox={`0 0 960 ${height}`} role="img" aria-label={`HRIS ${title} screen (sample data)`} className="h-auto w-full">
      <rect width="960" height={height} fill={C.page} />
      {/* Sidebar */}
      <rect width="170" height={height} fill={C.side} />
      <text x={16} y={32} fontFamily={DISPLAY} fontSize="26" letterSpacing="1" fill={C.gold}>
        CARE HR
      </text>
      <text x={16} y={46} fontFamily={SANS} fontWeight="700" fontSize="9.5" fill={C.gold}>
        Clinic HRIS
      </text>
      <circle cx={85} cy={86} r="20" fill={C.gold} />
      <text x={85} y={92} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="16" fill={C.white}>
        A
      </text>
      <text x={85} y={124} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="12" fill={C.white}>
        Administrator
      </text>
      <text x={85} y={138} textAnchor="middle" fontFamily={SANS} fontSize="9" fill={C.white} opacity="0.7">
        SUPER ADMIN
      </text>
      <line x1={14} x2={156} y1={150} y2={150} stroke={C.white} opacity="0.15" />
      {menu.map((item, i) => {
        const y = 162 + i * 34;
        const isActive = item === active;
        return (
          <g key={item}>
            {isActive && <rect x={10} y={y} width={150} height={26} rx="6" fill={C.gold} />}
            <rect x={22} y={y + 8} width={10} height={10} rx="2" fill={isActive ? C.white : C.gold} opacity={isActive ? 1 : 0.7} />
            <text x={40} y={y + 17} fontFamily={SANS} fontWeight={isActive ? 800 : 600} fontSize="11.5" fill={C.white} opacity={isActive ? 1 : 0.85}>
              {item}
            </text>
          </g>
        );
      })}
      <rect x={14} y={height - 42} width={142} height={26} rx="6" fill={C.red} />
      <text x={85} y={height - 25} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="11.5" fill={C.white}>
        Log out
      </text>

      {/* Top bar */}
      <rect x={170} width={790} height={44} fill={C.white} />
      <line x1={170} x2={960} y1={44} y2={44} stroke={C.line} />
      <text x={190} y={27} fontFamily={SANS} fontWeight="700" fontSize="12" fill={C.text}>
        {title}
      </text>
      <text x={940} y={20} textAnchor="end" fontFamily={SANS} fontSize="9" fill={C.muted}>
        Friday, 4 Dec 2026
      </text>
      <text x={940} y={35} textAnchor="end" fontFamily={SANS} fontWeight="900" fontSize="13" fill={C.text}>
        21:02 WIB
      </text>
      {children}
    </svg>
  );
}

function Card({ x, y, w, h, title }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={C.white} stroke={C.line} />
      {title && (
        <text x={x + 16} y={y + 26} fontFamily={SANS} fontWeight="800" fontSize="13" fill={C.text}>
          {title}
        </text>
      )}
    </g>
  );
}

function Kpi({ x, y, w, h = 66, value, label, fill }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} />
      <text x={x + 14} y={y + 32} fontFamily={SANS} fontWeight="900" fontSize="22" fill={C.white}>
        {value}
      </text>
      <text x={x + 14} y={y + 52} fontFamily={SANS} fontWeight="600" fontSize="11" fill={C.white}>
        {label}
      </text>
    </g>
  );
}

function StatusPill({ x, y, text, fill, color = C.white, w = 64 }) {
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
  const logs = [
    ["EDIT", "Clinic B updated"],
    ["EDIT", "Clinic A updated"],
    ["LOGIN", "User signed in"],
    ["REJECT", "Overtime #13 rejected at HR Manager"],
    ["LOGIN", "User signed in"],
  ];
  const bars = [
    ["Medical", 92],
    ["General", 65],
    ["Finance", 70],
    ["Marketing", 80],
  ];
  return (
    <Shell active="Dashboard" title="Dashboard">
      <text x={190} y={76} fontFamily={SANS} fontWeight="900" fontSize="20" fill={C.text}>
        Dashboard
      </text>
      <Kpi x={190} y={90} w={178} value="128" label="Total archives" fill={C.navy} />
      <Kpi x={380} y={90} w={178} value="112" label="Active" fill={C.green} />
      <Kpi x={570} y={90} w={178} value="9" label="Expiring soon" fill={C.gold} />
      <Kpi x={760} y={90} w={178} value="7" label="Expired" fill={C.red} />

      <text x={190} y={180} fontFamily={SANS} fontWeight="800" fontSize="12.5" fill={C.text}>
        Employees by clinic
      </text>
      {[
        ["CLINIC A", "24 employees"],
        ["CLINIC B", "18 employees"],
      ].map(([name, count], i) => (
        <g key={name}>
          <rect x={190 + i * 380} y={190} width={368} height={48} rx="8" fill={C.dark} />
          <rect x={204 + i * 380} y={202} width={16} height={22} rx="2" fill={C.gold} opacity="0.8" />
          <text x={230 + i * 380} y={211} fontFamily={SANS} fontWeight="900" fontSize="12" fill={C.white}>
            {name}
          </text>
          <text x={230 + i * 380} y={227} fontFamily={SANS} fontSize="10" fill={C.white} opacity="0.7">
            {count}
          </text>
        </g>
      ))}

      <Card x={190} y={252} w={360} h={290} title="Recent access log" />
      {logs.map(([action, detail], i) => {
        const y = 290 + i * 48;
        return (
          <g key={`${action}-${i}`}>
            <text x={206} y={y} fontFamily={SANS} fontWeight="800" fontSize="11" fill={C.gold}>
              {`Administrator — ${action}`}
            </text>
            <text x={206} y={y + 16} fontFamily={SANS} fontSize="10.5" fill={C.muted}>
              {`4 Dec 2026 · ${detail}`}
            </text>
            {i < logs.length - 1 && <line x1={206} x2={534} y1={y + 28} y2={y + 28} stroke={C.line} />}
          </g>
        );
      })}

      <Card x={562} y={252} w={378} h={290} title="Employee data completeness" />
      <rect x={578} y={288} width={346} height={238} rx="6" fill={C.white} stroke={C.line} />
      <rect x={578} y={288} width={346} height={26} rx="6" fill={C.dark} />
      <text x={590} y={305} fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={C.white}>
        CLINIC A
      </text>
      <text x={912} y={305} textAnchor="end" fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={C.gold}>
        avg 77%
      </text>
      {[0, 25, 50, 75, 100].map((p) => (
        <g key={p}>
          <line x1={618} x2={912} y1={500 - p * 1.6} y2={500 - p * 1.6} stroke={C.line} />
          <text x={612} y={503 - p * 1.6} textAnchor="end" fontFamily={SANS} fontSize="8.5" fill={C.muted}>
            {`${p}%`}
          </text>
        </g>
      ))}
      {bars.map(([label, value], i) => {
        const x = 636 + i * 70;
        return (
          <g key={label}>
            <rect x={x} y={500 - value * 1.6} width={44} height={value * 1.6} rx="3" fill={value >= 80 ? C.green : C.gold} />
            <text x={x + 22} y={494 - value * 1.6} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10" fill={C.text}>
              {`${value}%`}
            </text>
            <text x={x + 22} y={515} textAnchor="middle" fontFamily={SANS} fontSize="9" fill={C.muted}>
              {label}
            </text>
          </g>
        );
      })}
    </Shell>
  );
}

export function HrisEmployeeMockup() {
  const fields = [
    ["EMPLOYEE ID", "EMP-DEMO-005"],
    ["NAME", "Budi Santoso"],
    ["DIVISION", "Marketing"],
    ["CLINIC", "Clinic B"],
    ["CONTRACT START", "1 Nov 2026"],
    ["CONTRACT END", "31 Oct 2027"],
    ["POSITION", "Staff"],
    ["BIRTH DATE", "16 Jun 1985"],
  ];
  const docs = [
    ["CV", true],
    ["ID Card (KTP)", false],
    ["Work Contract", true],
  ];
  return (
    <Shell active="Users" title="Employee Detail">
      <text x={190} y={76} fontFamily={SANS} fontWeight="900" fontSize="20" fill={C.text}>
        Employee Detail
      </text>

      <Card x={190} y={90} w={750} h={104} />
      <circle cx={240} cy={142} r="32" fill={C.gold} />
      <text x={240} y={150} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="20" fill={C.white}>
        BS
      </text>
      <text x={290} y={124} fontFamily={SANS} fontWeight="900" fontSize="15" fill={C.text}>
        Budi Santoso
      </text>
      <StatusPill x={290} y={132} text="EMPLOYEE" fill={C.muted} w={70} />
      {[
        ["USERNAME", "demo_budi"],
        ["DIVISION", "Marketing"],
        ["CLINIC", "Clinic B"],
      ].map(([label, value], i) => (
        <g key={label}>
          <text x={290 + i * 200} y={168} fontFamily={SANS} fontSize="8.5" fill={C.muted}>
            {label}
          </text>
          <text x={290 + i * 200} y={182} fontFamily={SANS} fontWeight="700" fontSize="11" fill={C.text}>
            {value}
          </text>
        </g>
      ))}
      <rect x={846} y={104} width={80} height={22} rx="5" fill={C.gold} />
      <text x={886} y={119} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10" fill={C.white}>
        Edit account
      </text>

      {["Employment", "Leave", "Overtime"].map((tab, i) => (
        <g key={tab}>
          <text x={200 + i * 100} y={220} fontFamily={SANS} fontWeight={i === 0 ? 800 : 600} fontSize="11.5" fill={i === 0 ? C.text : C.muted}>
            {tab}
          </text>
          {i === 0 && <rect x={190} y={228} width={92} height={3} fill={C.gold} />}
        </g>
      ))}

      <Card x={190} y={240} w={750} h={124} title="Employment data" />
      {fields.map(([label, value], i) => {
        const x = 206 + (i % 4) * 184;
        const y = 284 + Math.floor(i / 4) * 42;
        return (
          <g key={label}>
            <text x={x} y={y} fontFamily={SANS} fontSize="8.5" fill={C.muted}>
              {label}
            </text>
            <text x={x} y={y + 15} fontFamily={SANS} fontWeight="800" fontSize="11" fill={C.text}>
              {value}
            </text>
            <line x1={x} x2={x + 166} y1={y + 22} y2={y + 22} stroke={C.line} />
          </g>
        );
      })}

      <Card x={190} y={376} w={750} h={166} title="Required documents (2/3)" />
      {docs.map(([name, done], i) => {
        const y = 414 + i * 32;
        return (
          <g key={name}>
            <rect x={206} y={y} width={718} height={26} rx="5" fill={done ? "#EAF5EF" : "#FBECEA"} />
            <circle cx={222} cy={y + 13} r="5" fill="none" stroke={done ? C.green : C.red} strokeWidth="1.8" />
            {done && <path d={`M219 ${y + 13} l2.5 2.5 l4 -5`} stroke={C.green} strokeWidth="1.8" fill="none" />}
            <text x={236} y={y + 17} fontFamily={SANS} fontWeight="700" fontSize="11" fill={C.text}>
              {name}
            </text>
            <StatusPill
              x={852}
              y={y + 4}
              text={done ? "Uploaded" : "Missing"}
              fill={done ? C.green : "#F3C6BF"}
              color={done ? C.white : C.red}
              w={64}
            />
          </g>
        );
      })}
      <rect x={826} y={512} width={98} height={22} rx="5" fill={C.dark} />
      <text x={875} y={527} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={C.white}>
        + Upload file
      </text>
    </Shell>
  );
}

export function HrisLeaveMockup() {
  const steps = [
    ["Employee", "submits request", C.navy],
    ["Supervisor", "approves", C.gold],
    ["HR Manager", "final approval", C.gold],
    ["Approved", "balance updated", C.green],
  ];
  return (
    <Shell active="Leave" title="Leave & Overtime">
      <text x={190} y={76} fontFamily={SANS} fontWeight="900" fontSize="20" fill={C.text}>
        Leave Request
      </text>

      <Card x={190} y={90} w={750} h={150} title="Annual leave 2026" />
      <text x={206} y={132} fontFamily={SANS} fontSize="10" fill={C.muted}>
        Entitlement resets every 1 January.
      </text>
      <rect x={838} y={102} width={86} height={24} rx="5" fill={C.dark} />
      <text x={881} y={118} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={C.white}>
        + Request leave
      </text>
      <Kpi x={206} y={146} w={170} h={78} value="12" label="Entitlement (days)" fill={C.navy} />
      <Kpi x={386} y={146} w={170} h={78} value="3" label="Used / requested" fill={C.gold} />
      <Kpi x={566} y={146} w={170} h={78} value="9" label="Remaining (days)" fill={C.green} />
      <Kpi x={746} y={146} w={178} h={78} value="1 month" label="Tenure" fill={C.dark} />

      <Card x={190} y={252} w={750} h={124} title="Leave history" />
      <rect x={206} y={290} width={718} height={26} fill={C.page} />
      {["No.", "Leave type", "Requested", "Dates", "Days", "Status"].map((h, i) => (
        <text key={h} x={[214, 260, 400, 520, 720, 800][i]} y={307} fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={C.text}>
          {h}
        </text>
      ))}
      {["1.", "Annual leave", "19 Nov 2026", "23 - 25 Nov 2026", "3 days"].map((cell, i) => (
        <text key={cell} x={[214, 260, 400, 520, 720][i]} y={342} fontFamily={SANS} fontSize="11" fill={C.text}>
          {cell}
        </text>
      ))}
      <StatusPill x={800} y={330} text="Approved" fill={C.green} w={70} />

      <Card x={190} y={388} w={750} h={154} title="Multi-stage approval (leave & overtime)" />
      {steps.map(([title, sub, fill], i) => {
        const x = 214 + i * 182;
        return (
          <g key={title}>
            <rect x={x + 4} y={432} width={150} height={56} rx="10" fill={C.black} />
            <rect x={x} y={428} width={150} height={56} rx="10" fill={fill} stroke={C.black} strokeWidth="2" />
            <text x={x + 75} y={452} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="13" fill={C.white}>
              {title}
            </text>
            <text x={x + 75} y={470} textAnchor="middle" fontFamily={SANS} fontSize="10" fill={C.white} opacity="0.9">
              {sub}
            </text>
            {i < steps.length - 1 && (
              <path d={`M${x + 154} 456 h22 m-7 -6 l7 6 l-7 6`} stroke={C.black} strokeWidth="2.2" fill="none" />
            )}
          </g>
        );
      })}
      <text x={206} y={518} fontFamily={SANS} fontSize="10.5" fill={C.muted}>
        Overtime follows the same flow, with workday and holiday rules and an option to swap overtime for time off.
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
