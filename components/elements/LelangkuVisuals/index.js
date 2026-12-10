// SVG visuals for the LelangKu project (Flutter Web auction app).
// Screens use the app's own navy + yellow palette; data is the demo's sample data.
const C = {
  navy: "#1E4E8C",
  deep: "#0F2F5C",
  yellow: "#F5B921",
  amber: "#D98E04",
  green: "#2BB673",
  red: "#E5534B",
  black: "#000000",
  white: "#FFFFFF",
  page: "#F3F6FB",
  line: "#DDE4EE",
  text: "#14243B",
  muted: "#7B879A",
  cream: "#F4E4C1",
  beige: "#E5CDA7",
  siteNavy: "#032A3B",
  gold: "#E4C580",
  siteRed: "#B81D24",
};
const SANS = "Nunito, sans-serif";

function Phone({ x, caption, children }) {
  const y = 24;
  return (
    <g>
      <rect x={x + 6} y={y + 6} width={250} height={470} rx="36" fill={C.black} />
      <rect x={x} y={y} width={250} height={470} rx="36" fill="#111" stroke={C.black} strokeWidth="2" />
      <svg x={x + 10} y={y + 10} width={230} height={450} viewBox="0 0 230 450">
        <clipPath id={`screen-${x}`}>
          <rect width="230" height="450" rx="28" />
        </clipPath>
        <g clipPath={`url(#screen-${x})`}>
          <rect width="230" height="450" fill={C.page} />
          {children}
        </g>
      </svg>
      <rect x={x + 90} y={y + 14} width={70} height={16} rx="8" fill="#111" />
      <text x={x + 125} y={y + 506} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="15" fill={C.siteNavy}>
        {caption}
      </text>
    </g>
  );
}

function BottomNav({ active = 0, items = ["Home", "Assets", "Saved", "Account"] }) {
  return (
    <g>
      <rect y={408} width={230} height={42} fill={C.white} />
      {items.map((item, i) => {
        const cx = 230 / items.length / 2 + (i * 230) / items.length;
        return (
          <g key={item}>
            {i === active && <rect x={cx - 18} y={414} width={36} height={14} rx="7" fill="#DCE7F7" />}
            <circle cx={cx} cy={421} r="4" fill={i === active ? C.navy : C.muted} />
            <text x={cx} y={440} textAnchor="middle" fontFamily={SANS} fontSize="7.5" fill={C.muted}>
              {item}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Car({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M10 46 Q12 30 30 26 L52 10 Q60 4 74 4 L118 4 Q132 4 140 14 L156 28 Q172 30 174 46 L174 58 L10 58 Z" fill="#2A2F36" />
      <path d="M56 14 L72 10 L100 10 L100 28 L46 28 Z" fill="#9FB4C9" />
      <path d="M106 10 L120 10 Q130 10 136 18 L144 28 L106 28 Z" fill="#9FB4C9" />
      <rect x={14} y={40} width={20} height={6} rx="3" fill={C.yellow} />
      <circle cx={46} cy={58} r="14" fill="#111" />
      <circle cx={46} cy={58} r="6" fill="#888" />
      <circle cx={140} cy={58} r="14" fill="#111" />
      <circle cx={140} cy={58} r="6" fill="#888" />
    </g>
  );
}

function Field({ x, y, w, h }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#BFE3F5" />
      <path d={`M${x} ${y + h * 0.55} Q${x + w * 0.4} ${y + h * 0.4} ${x + w} ${y + h * 0.5} V${y + h} H${x} Z`} fill="#7CB860" />
      <path d={`M${x} ${y + h * 0.75} Q${x + w * 0.5} ${y + h * 0.6} ${x + w} ${y + h * 0.72} V${y + h} H${x} Z`} fill="#5E9E45" />
    </g>
  );
}

function HomeScreen() {
  const cats = [
    ["Vehicle", C.navy],
    ["Property", C.amber],
    ["Electronic", C.green],
    ["Others", "#8E6CD9"],
  ];
  return (
    <g>
      <rect width="230" height="118" fill={C.navy} />
      <circle cx={26} cy={44} r="13" fill={C.yellow} />
      <text x={26} y={48} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="11" fill={C.deep}>
        G
      </text>
      <text x={46} y={40} fontFamily={SANS} fontSize="8" fill={C.white} opacity="0.8">
        Welcome back,
      </text>
      <text x={46} y={53} fontFamily={SANS} fontWeight="900" fontSize="12" fill={C.white}>
        Guest
      </text>
      <rect x={190} y={32} width={24} height={24} rx="7" fill="rgba(255,255,255,0.2)" />
      <rect x={14} y={72} width={202} height={28} rx="14" fill={C.white} />
      <circle cx={30} cy={86} r="5" fill="none" stroke={C.muted} strokeWidth="1.5" />
      <text x={42} y={89} fontFamily={SANS} fontSize="8.5" fill={C.muted}>
        Search houses, cars, gadgets...
      </text>

      <rect x={14} y={128} width={202} height={56} rx="10" fill={C.amber} />
      <rect x={120} y={128} width={96} height={56} rx="10" fill={C.yellow} opacity="0.55" />
      <text x={24} y={148} fontFamily={SANS} fontWeight="900" fontSize="11" fill={C.white}>
        Best Property Deals
      </text>
      <text x={24} y={161} fontFamily={SANS} fontSize="7.5" fill={C.white}>
        Bid on land and houses this week
      </text>
      <rect x={24} y={167} width={48} height={11} rx="5.5" fill={C.white} />

      <text x={14} y={204} fontFamily={SANS} fontWeight="900" fontSize="10" fill={C.text}>
        Categories
      </text>
      {cats.map(([label, color], i) => (
        <g key={label}>
          <rect x={14 + i * 52} y={212} width={44} height={40} rx="9" fill={C.white} />
          <circle cx={36 + i * 52} cy={228} r="7" fill={color} />
          <text x={36 + i * 52} y={246} textAnchor="middle" fontFamily={SANS} fontSize="6.5" fill={C.text}>
            {label}
          </text>
        </g>
      ))}

      <text x={14} y={272} fontFamily={SANS} fontWeight="900" fontSize="10" fill={C.text}>
        Upcoming Auctions
      </text>
      <rect x={14} y={280} width={124} height={122} rx="10" fill={C.white} />
      <Field x={14} y={280} w={124} h={64} />
      <rect x={20} y={286} width={36} height={11} rx="5.5" fill={C.white} />
      <text x={22} y={359} fontFamily={SANS} fontWeight="800" fontSize="8" fill={C.text}>
        Land Lot 500 m²
      </text>
      <text x={22} y={373} fontFamily={SANS} fontWeight="900" fontSize="10" fill={C.navy}>
        Rp 230.000.000
      </text>
      <text x={22} y={388} fontFamily={SANS} fontSize="7" fill={C.muted}>
        Bandung Regency
      </text>
      <rect x={146} y={280} width={124} height={122} rx="10" fill={C.white} />
      <rect x={146} y={280} width={124} height={64} fill="#D6DCE4" />
      <Car x={150} y={292} scale={0.5} />
      <BottomNav active={0} />
    </g>
  );
}

function DetailScreen() {
  const rows = [
    ["Opening bid", "Rp 120.000.000"],
    ["Category", "Vehicle"],
    ["Location", "Bandung"],
  ];
  return (
    <g>
      <rect width="230" height="160" fill="#DFE4EA" />
      <Car x={22} y={58} scale={1.03} />
      <circle cx={204} cy={36} r="11" fill={C.white} />
      <circle cx={204} cy={36} r="5" fill={C.red} />
      <circle cx={26} cy={36} r="11" fill={C.white} opacity="0.85" />
      <rect x={14} y={176} width={52} height={14} rx="7" fill="#DCE7F7" />
      <text x={40} y={186} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="7.5" fill={C.navy}>
        Vehicle
      </text>
      <text x={14} y={210} fontFamily={SANS} fontWeight="900" fontSize="14" fill={C.text}>
        Toyota Avanza 2018
      </text>
      <text x={14} y={228} fontFamily={SANS} fontWeight="900" fontSize="12" fill={C.navy}>
        Rp 120.000.000
      </text>
      <rect x={14} y={240} width={202} height={26} rx="8" fill={C.white} />
      <rect x={16} y={242} width={99} height={22} rx="7" fill={C.navy} />
      <text x={65} y={257} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="9" fill={C.white}>
        Details
      </text>
      <text x={165} y={257} textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="9" fill={C.text}>
        Schedule
      </text>
      <rect x={14} y={276} width={202} height={112} rx="10" fill={C.white} />
      {rows.map(([label, value], i) => (
        <g key={label}>
          <circle cx={32} cy={298 + i * 34} r="9" fill="#DCE7F7" />
          <circle cx={32} cy={298 + i * 34} r="3.5" fill={C.navy} />
          <text x={48} y={294 + i * 34} fontFamily={SANS} fontSize="7" fill={C.muted}>
            {label}
          </text>
          <text x={48} y={306 + i * 34} fontFamily={SANS} fontWeight="800" fontSize="9" fill={C.text}>
            {value}
          </text>
        </g>
      ))}
      <rect y={396} width={230} height={54} fill={C.white} />
      <rect x={14} y={404} width={202} height={32} rx="9" fill={C.navy} />
      <text x={115} y={424} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="10.5" fill={C.white}>
        Register for Auction
      </text>
    </g>
  );
}

function AdminScreen() {
  const stats = [
    ["7", "Total", C.navy],
    ["3", "Property", C.amber],
    ["2", "Vehicle", C.green],
  ];
  const assets = [
    ["Land Lot 500 m²", "Rp 230.000.000", "field"],
    ["Toyota Avanza 2018", "Rp 120.000.000", "car"],
    ["Honda Vario 150", "Rp 14.500.000", "bike"],
    ["Subsidized House 36", "Rp 300.000.000", "house"],
  ];
  return (
    <g>
      <rect width="230" height="66" fill={C.navy} />
      <text x={14} y={44} fontFamily={SANS} fontWeight="900" fontSize="13" fill={C.white}>
        Lelang
        <tspan fill={C.yellow}>Ku</tspan>
      </text>
      <text x={72} y={44} fontFamily={SANS} fontSize="8" fill={C.white} opacity="0.8">
        Admin
      </text>
      {stats.map(([value, label, color], i) => (
        <g key={label}>
          <rect x={14 + i * 70} y={78} width={62} height={46} rx="9" fill={color} />
          <text x={22 + i * 70} y={100} fontFamily={SANS} fontWeight="900" fontSize="15" fill={C.white}>
            {value}
          </text>
          <text x={22 + i * 70} y={115} fontFamily={SANS} fontSize="7.5" fill={C.white}>
            {label}
          </text>
        </g>
      ))}
      <rect x={14} y={134} width={202} height={24} rx="12" fill={C.white} />
      <text x={30} y={149} fontFamily={SANS} fontSize="8" fill={C.muted}>
        Search assets...
      </text>
      {["All", "Property", "Vehicle"].map((chip, i) => (
        <g key={chip}>
          <rect x={14 + i * 54} y={166} width={48} height={16} rx="8" fill={i === 0 ? C.navy : C.white} />
          <text x={38 + i * 54} y={177} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="7.5" fill={i === 0 ? C.white : C.text}>
            {chip}
          </text>
        </g>
      ))}
      <text x={14} y={200} fontFamily={SANS} fontWeight="900" fontSize="9.5" fill={C.text}>
        Assets (7)
      </text>
      {assets.map(([name, price, kind], i) => {
        const y = 208 + i * 44;
        return (
          <g key={name}>
            <rect x={14} y={y} width={202} height={38} rx="8" fill={C.white} />
            <svg x={20} y={y + 5} width={40} height={28} viewBox="0 0 40 28">
              <rect width="40" height="28" rx="5" fill={kind === "field" ? "#BFE3F5" : "#DFE4EA"} />
              {kind === "field" && <path d="M0 16 Q20 10 40 15 V28 H0 Z" fill="#7CB860" />}
              {kind === "car" && <rect x={6} y={12} width={28} height={9} rx="4" fill="#2A2F36" />}
              {kind === "bike" && <circle cx={20} cy={17} r="7" fill="none" stroke={C.red} strokeWidth="3" />}
              {kind === "house" && <path d="M8 26 V14 L20 6 L32 14 V26 Z" fill={C.amber} />}
            </svg>
            <text x={68} y={y + 16} fontFamily={SANS} fontWeight="800" fontSize="8" fill={C.text}>
              {name}
            </text>
            <text x={68} y={y + 29} fontFamily={SANS} fontWeight="900" fontSize="8.5" fill={C.navy}>
              {price}
            </text>
            <rect x={194} y={y + 8} width={14} height={9} rx="3" fill={C.line} />
            <rect x={194} y={y + 21} width={14} height={9} rx="3" fill={C.line} />
          </g>
        );
      })}
      <rect x={130} y={386} width={86} height={22} rx="11" fill={C.navy} />
      <text x={173} y={401} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="8.5" fill={C.white}>
        + Add Asset
      </text>
      <BottomNav active={0} items={["Home", "Account"]} />
    </g>
  );
}

export function LelangkuScreens() {
  return (
    <svg viewBox="0 0 960 560" role="img" aria-label="LelangKu home, asset detail, and admin dashboard screens (demo data)" className="h-auto w-full">
      <rect width="960" height="560" fill="#FBF6EA" />
      <circle cx={140} cy={120} r="110" fill={C.yellow} opacity="0.18" />
      <circle cx={840} cy={430} r="130" fill={C.navy} opacity="0.1" />
      <Phone x={45} caption="Home">
        <HomeScreen />
      </Phone>
      <Phone x={355} caption="Asset Detail">
        <DetailScreen />
      </Phone>
      <Phone x={665} caption="Admin Dashboard">
        <AdminScreen />
      </Phone>
    </svg>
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

export function LelangkuArchitecture() {
  const arrow = { stroke: C.black, strokeWidth: 2.4, fill: "none", markerEnd: "url(#lk-arrow)" };
  const modules = [
    "Auth · JWT & roles",
    "Assets CRUD",
    "Search & filter",
    "Favorites",
    "Auction schedule",
    "Registration",
    "Media upload",
  ];
  return (
    <svg viewBox="0 0 960 500" role="img" aria-label="LelangKu production architecture with a planned Go backend" className="h-auto w-full">
      <defs>
        <marker id="lk-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.black} />
        </marker>
      </defs>
      <rect width="960" height="500" fill="#FBF6EA" />

      <Box x={20} y={196} w={120} h={60} text="Users & Admin" sub="mobile browser" fill={C.gold} size={13} />
      <line x1={140} y1={226} x2={172} y2={226} {...arrow} />

      {/* Netlify / frontend */}
      <rect x={178} y={40} width={250} height={420} rx="16" fill="rgba(3,42,59,0.05)" stroke={C.siteNavy} strokeWidth="2.5" />
      <rect x={196} y={27} width={150} height={26} rx="13" fill={C.siteNavy} stroke={C.black} strokeWidth="2" />
      <text x={271} y={45} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="12" fill={C.cream}>
        NETLIFY · LIVE
      </text>
      <Box x={198} y={180} w={210} h={92} text="Flutter Web App" sub="Dart · Material 3" fill={C.navy} color={C.white} size={16} />
      <Box x={198} y={300} w={210} h={46} text="Session in browser" sub="shared_preferences" fill={C.white} size={12} />
      <Box x={198} y={76} w={210} h={46} text="CI/CD from GitHub" sub="auto build & deploy" fill={C.white} size={12} />
      <line x1={303} y1={126} x2={303} y2={176} {...arrow} />
      <line x1={303} y1={272} x2={303} y2={296} {...arrow} />
      <rect x={198} y={370} width={210} height={70} rx="10" fill={C.cream} stroke={C.siteNavy} strokeWidth="1.5" strokeDasharray="5 4" />
      <text x={303} y={394} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="11" fill={C.siteNavy}>
        Current demo mode
      </text>
      <text x={303} y={411} textAnchor="middle" fontFamily={SANS} fontSize="10" fill={C.siteNavy}>
        sample data + demo JWT login,
      </text>
      <text x={303} y={426} textAnchor="middle" fontFamily={SANS} fontSize="10" fill={C.siteNavy}>
        no server needed
      </text>

      <line x1={408} y1={226} x2={472} y2={226} stroke={C.siteRed} strokeWidth="2.4" strokeDasharray="7 5" markerEnd="url(#lk-arrow)" />
      <text x={440} y={216} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10" fill={C.siteNavy}>
        REST · JSON
      </text>

      {/* Planned Go backend */}
      <rect x={478} y={40} width={462} height={420} rx="16" fill="rgba(184,29,36,0.06)" stroke={C.siteRed} strokeWidth="2.5" strokeDasharray="8 6" />
      <rect x={496} y={27} width={220} height={26} rx="13" fill={C.siteRed} stroke={C.black} strokeWidth="2" />
      <text x={606} y={45} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="12" fill={C.cream}>
        PLANNED PRODUCTION BACKEND
      </text>

      <rect x={503} y={75} width={200} height={360} rx="12" fill={C.black} />
      <rect x={498} y={70} width={200} height={360} rx="12" fill={C.cream} stroke={C.black} strokeWidth="2.5" />
      <text x={598} y={98} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="16" fill={C.black}>
        Go REST API
      </text>
      {modules.map((m, i) => (
        <g key={m}>
          <rect x={514} y={112 + i * 44} width={168} height={32} rx="8" fill={C.white} stroke={C.black} strokeWidth="1.5" />
          <text x={598} y={133 + i * 44} textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="11.5" fill={C.black}>
            {m}
          </text>
        </g>
      ))}

      <path d="M698 150 H740 V140 H760" {...arrow} />
      <Box x={764} y={110} w={156} h={60} text="PostgreSQL" sub="assets, users, bids" fill={C.siteNavy} color={C.cream} size={14} />
      <path d="M698 386 H740 V330 H760" {...arrow} />
      <Box x={764} y={300} w={156} h={60} text="Object Storage" sub="asset photos" fill={C.white} size={13} />
      <path d="M698 250 H760" {...arrow} />
      <Box x={764} y={220} w={156} h={60} text="Scheduler" sub="auction open / close" fill={C.gold} size={13} />
    </svg>
  );
}
