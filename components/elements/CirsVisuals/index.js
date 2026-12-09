// SVG visuals for the BJB-CIRS project. Company data shown is sample data.
const C = {
  navy: "#032A3B",
  blue: "#1F4E79",
  gold: "#E4C580",
  amber: "#F5A623",
  cream: "#F4E4C1",
  beige: "#E5CDA7",
  red: "#B81D24",
  green: "#2BB673",
  black: "#000000",
  white: "#FFFFFF",
  grey: "#D9DEE5",
  page: "#F5F7FA",
};
const SANS = "Nunito, sans-serif";
const DISPLAY = "'Bebas Neue', sans-serif";

function Box({ x, y, w, h, text, sub, fill = C.cream, color = C.black, size = 14, font = SANS, rx = 10 }) {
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
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fontFamily={SANS} fontSize="10.5" fill={color} opacity="0.8">
          {sub}
        </text>
      )}
    </g>
  );
}

function Pill({ x, y, w, text, fill = C.white }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={22} rx="11" fill={fill} stroke={C.black} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + 15} textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="10.5" fill={C.black}>
        {text}
      </text>
    </g>
  );
}

function Sidebar({ active }) {
  const items = ["Dashboard", "Profiling", "Prospecting", "Master Data"];
  return (
    <g>
      <rect width="170" height="100%" fill={C.blue} />
      <circle cx="28" cy="30" r="12" fill={C.white} />
      <path d="M21 33 q0 -8 7 -8 q5 0 6 5 q5 0 5 4 z" fill={C.blue} />
      <text x={48} y={35} fontFamily={SANS} fontWeight="800" fontSize="15" fill={C.white}>
        bjb-cirs
      </text>
      {items.map((item, i) => (
        <g key={item}>
          {item === active && <rect x={0} y={68 + i * 36} width={170} height={30} fill="rgba(255,255,255,0.15)" />}
          {item === active && <rect x={0} y={68 + i * 36} width={4} height={30} fill={C.amber} />}
          <circle cx={26} cy={83 + i * 36} r="5" fill="none" stroke={C.white} strokeWidth="1.5" opacity={item === active ? 1 : 0.6} />
          <text
            x={42}
            y={88 + i * 36}
            fontFamily={SANS}
            fontWeight={item === active ? 800 : 600}
            fontSize="13"
            fill={C.white}
            opacity={item === active ? 1 : 0.7}
          >
            {item}
          </text>
        </g>
      ))}
    </g>
  );
}

function Card({ x, y, w, h, title }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={C.white} stroke={C.grey} strokeWidth="1.5" />
      {title && (
        <text x={x + 18} y={y + 28} fontFamily={SANS} fontWeight="800" fontSize="14" fill={C.navy}>
          {title}
        </text>
      )}
    </g>
  );
}

export function CirsAppMockup() {
  const tabs = ["General", "Information", "Financial", "Others"];
  const summary = [
    ["Company", "PT Nusantara Farma (sample)"],
    ["Address", "Jl. Merdeka 10, Bandung"],
    ["Sector", "Industry"],
    ["Distance from branch", "1,256 m"],
  ];
  return (
    <svg viewBox="0 0 960 600" role="img" aria-label="BJB-CIRS profiling screen with geomapping and AI company analysis (sample data)" className="h-auto w-full">
      <rect width="960" height="600" fill={C.page} />
      <Sidebar active="Profiling" />
      <text x={196} y={48} fontFamily={SANS} fontWeight="900" fontSize="22" fill={C.navy}>
        Profiling
      </text>
      <rect x={760} y={28} width={176} height={28} rx="6" fill={C.white} stroke={C.grey} />
      <text x={772} y={47} fontFamily={SANS} fontSize="11.5" fill={C.navy}>
        Branch: Bandung Main Office ▾
      </text>

      {/* Search */}
      <Card x={196} y={70} w={740} h={64} />
      <rect x={214} y={88} width={360} height={30} rx="6" fill={C.page} stroke={C.grey} />
      <text x={226} y={108} fontFamily={SANS} fontSize="12" fill="#8A94A6">
        Keyword: pharma
      </text>
      <rect x={590} y={88} width={240} height={30} rx="6" fill={C.page} stroke={C.grey} />
      <text x={602} y={108} fontFamily={SANS} fontSize="12" fill="#8A94A6">
        Radius: 5 km
      </text>
      <rect x={846} y={88} width={72} height={30} rx="6" fill={C.amber} />
      <text x={882} y={108} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="12" fill={C.white}>
        Search
      </text>

      {/* Geomapping */}
      <Card x={196} y={146} w={740} h={250} title="Geomapping" />
      <rect x={214} y={186} width={440} height={194} rx="8" fill="#EDE8DC" />
      <g stroke={C.white} strokeLinecap="round">
        <line x1={214} y1={240} x2={654} y2={210} strokeWidth="10" />
        <line x1={214} y1={320} x2={654} y2={340} strokeWidth="8" />
        <line x1={300} y1={186} x2={340} y2={380} strokeWidth="9" />
        <line x1={480} y1={186} x2={450} y2={380} strokeWidth="7" />
        <line x1={580} y1={186} x2={620} y2={380} strokeWidth="6" />
        <line x1={214} y1={280} x2={654} y2={276} strokeWidth="4" />
      </g>
      <path d="M226 186 q20 60 0 120 q-8 40 6 74 h-18 v-194 z" fill="#9FD3E6" opacity="0.8" />
      <rect x={510} y={300} width={60} height={30} rx="6" fill="#CFE6C5" />
      {[
        [270, 210, "#E36FA8"],
        [390, 300, "#F28C38"],
        [560, 240, "#A36FD1"],
        [610, 320, "#E36FA8"],
        [350, 250, "#F28C38"],
      ].map(([cx, cy, fill]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill={fill} stroke={C.white} strokeWidth="2" />
      ))}
      <circle cx={434} cy={262} r="46" fill={C.blue} opacity="0.08" stroke={C.blue} strokeDasharray="4 4" />
      <circle cx={434} cy={262} r="14" fill={C.red} opacity="0.25" className="animate-pulse" />
      <path d="M434 270 C424 256 422 250 422 246 A12 12 0 0 1 446 246 C446 250 444 256 434 270 Z" fill={C.red} />
      <circle cx={434} cy={246} r="4" fill={C.white} />

      <text x={676} y={198} fontFamily={SANS} fontWeight="800" fontSize="13" fill={C.navy}>
        Detail Summary
      </text>
      {summary.map(([label, value], i) => (
        <g key={label}>
          <text x={676} y={224 + i * 34} fontFamily={SANS} fontWeight="800" fontSize="11" fill={C.navy}>
            {label}
          </text>
          <text x={676} y={240 + i * 34} fontFamily={SANS} fontSize="11" fill="#4A5568">
            {value}
          </text>
        </g>
      ))}
      <rect x={756} y={350} width={162} height={28} rx="6" fill={C.amber} />
      <text x={837} y={368} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="11.5" fill={C.white}>
        Analyze this company ✦
      </text>

      {/* AI analysis */}
      <Card x={196} y={408} w={740} h={176} title="AI Company Analysis" />
      {tabs.map((tab, i) => (
        <g key={tab}>
          <rect
            x={214 + i * 112}
            y={448}
            width={100}
            height={26}
            rx="5"
            fill={tab === "Information" ? C.blue : C.white}
            stroke={C.blue}
            strokeWidth="1.5"
          />
          <text
            x={264 + i * 112}
            y={465}
            textAnchor="middle"
            fontFamily={SANS}
            fontWeight="800"
            fontSize="11.5"
            fill={tab === "Information" ? C.white : C.blue}
          >
            {tab}
          </text>
        </g>
      ))}
      <rect x={214} y={486} width={704} height={82} rx="8" fill={C.page} stroke={C.grey} />
      <text x={228} y={506} fontFamily={SANS} fontWeight="700" fontSize="11.5" fill={C.navy}>
        Estimated workforce: ~500-600 employees · Departments · Demographics
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={228} y={516 + i * 14} width={[560, 640, 420][i]} height="7" rx="3.5" fill="#CBD3DF" />
      ))}
      <rect x={822} y={545} width={86} height={18} rx="9" fill={C.gold} stroke={C.black} strokeWidth="1" />
      <text x={865} y={558} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10" fill={C.black}>
        AI generated
      </text>
    </svg>
  );
}

const recommendations = [
  ["Payroll", "Over 200 active employees. Opens payroll accounts and cross-selling.", "200 accounts"],
  ["Bank Guarantee", "Joins large project tenders without a bjb bank guarantee yet.", "Rp 10 B"],
  ["Education Virtual Account", "Collects tuition manually. VA automates student payments.", "1,000 VAs"],
  ["DPLK Pension", "No pension program yet for its employees.", "100 members"],
];

export function CirsRecommendationMockup() {
  return (
    <svg viewBox="0 0 960 470" role="img" aria-label="BJB-CIRS rule-based product recommendation table (sample data)" className="h-auto w-full">
      <rect width="960" height="470" fill={C.page} />
      <Sidebar active="Prospecting" />
      <Card x={196} y={24} w={740} h={92} />
      <rect x={214} y={40} width={60} height={60} rx="10" fill={C.cream} stroke={C.black} strokeWidth="1.5" />
      <text x={244} y={78} textAnchor="middle" fontFamily={DISPLAY} fontSize="28" fill={C.blue}>
        PT
      </text>
      <text x={292} y={62} fontFamily={SANS} fontWeight="900" fontSize="17" fill={C.navy}>
        PT Sample Mitra Sejahtera Tbk
      </text>
      {[
        ["Sector", "Financial"],
        ["Type", "Corporate"],
        ["Listed", "Yes"],
      ].map(([label, value], i) => (
        <g key={label}>
          <text x={292 + i * 110} y={84} fontFamily={SANS} fontSize="10.5" fill="#8A94A6">
            {label}
          </text>
          <text x={292 + i * 110} y={100} fontFamily={SANS} fontWeight="700" fontSize="12" fill={C.navy}>
            {value}
          </text>
        </g>
      ))}

      <Card x={196} y={130} w={740} h={322} title="Product Recommendations" />
      <rect x={812} y={140} width={106} height={22} rx="11" fill={C.gold} stroke={C.black} strokeWidth="1.2" />
      <text x={865} y={155} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={C.black}>
        Rule-based engine
      </text>
      {["Product", "Why it fits", "Status", "Potential"].map((h, i) => (
        <text key={h} x={[214, 400, 720, 820][i]} y={190} fontFamily={SANS} fontWeight="800" fontSize="11.5" fill="#8A94A6">
          {h}
        </text>
      ))}
      {recommendations.map(([product, reason, potential], r) => {
        const y = 200 + r * 62;
        return (
          <g key={product}>
            <line x1={214} x2={918} y1={y} y2={y} stroke={C.grey} />
            <text x={214} y={y + 36} fontFamily={SANS} fontWeight="800" fontSize="13" fill={C.navy}>
              {`${r + 1}. ${product}`}
            </text>
            <foreignObject x={400} y={y + 12} width={300} height={44}>
              <p xmlns="http://www.w3.org/1999/xhtml" style={{ margin: 0, fontFamily: SANS, fontSize: 11.5, lineHeight: "16px", color: "#2D3748" }}>
                {reason}
              </p>
            </foreignObject>
            <rect x={716} y={y + 22} width={82} height={20} rx="10" fill="#FDECEC" stroke={C.red} strokeWidth="1.2" />
            <text x={757} y={y + 36} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={C.red}>
              Not active
            </text>
            <text x={820} y={y + 36} fontFamily={SANS} fontWeight="700" fontSize="12" fill={C.green}>
              {potential}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function CirsArchitecture() {
  const arrow = { stroke: C.black, strokeWidth: 2.2, fill: "none", markerEnd: "url(#cirs-arrow)" };
  const services = [
    ["Auth Service", ":5000"],
    ["Branch Service", ":5001"],
    ["Institution Service", ":5002"],
    ["Product Service", ":5003"],
    ["Geo-mapping Service", ":5004"],
  ];
  const models = [
    ["GPT-4.1", 70],
    ["GPT-4.1 mini", 86],
    ["Gemini 2.0 Flash", 104],
    ["Tavily", 60],
  ];

  return (
    <svg viewBox="0 0 1120 620" role="img" aria-label="BJB-CIRS AWS architecture" className="h-auto w-full">
      <defs>
        <marker id="cirs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.black} />
        </marker>
      </defs>

      {/* AWS cloud boundary */}
      <rect x={146} y={26} width={840} height={580} rx="16" fill={C.black} />
      <rect x={140} y={20} width={840} height={580} rx="16" fill={C.beige} stroke={C.black} strokeWidth="2.5" />
      <rect x={160} y={8} width={130} height={26} rx="13" fill="#232F3E" stroke={C.black} strokeWidth="2" />
      <text x={225} y={26} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="12.5" fill={C.white}>
        AWS CLOUD
      </text>

      <Box x={20} y={200} w={100} h={50} text="Users" size={15} fill={C.gold} />
      <line x1={120} y1={225} x2={160} y2={225} {...arrow} />

      {/* Supporting services */}
      <Box x={165} y={70} w={90} h={40} text="IAM" size={13} fill={C.white} />
      <Box x={270} y={70} w={130} h={40} text="CloudWatch" size={13} fill={C.white} />
      <Box x={560} y={70} w={110} h={40} text="EventBridge" size={13} fill={C.white} />

      {/* Request path */}
      <Box x={165} y={200} w={100} h={50} text="Route 53" sub="DNS" />
      <line x1={265} y1={225} x2={286} y2={225} {...arrow} />
      <Box x={290} y={200} w={110} h={50} text="CloudFront" sub="CDN" />
      <line x1={400} y1={225} x2={421} y2={225} {...arrow} />
      <Box x={425} y={200} w={115} h={50} text="S3 Web App" sub="React + Tailwind" fill={C.navy} color={C.cream} />
      <line x1={540} y1={225} x2={556} y2={225} {...arrow} />
      <text x={548} y={192} textAnchor="middle" fontFamily={SANS} fontSize="10" fill={C.navy}>
        API calls
      </text>
      <Box x={560} y={200} w={110} h={50} text="API Gateway" sub="REST" fill={C.gold} />

      {/* Lambda services */}
      <path d="M670 225 H685" stroke={C.black} strokeWidth="2.2" />
      <line x1={685} y1={93} x2={685} y2={402} stroke={C.black} strokeWidth="2.2" />
      {services.map(([name, port], i) => {
        const y = 70 + i * 54;
        return (
          <g key={name}>
            <line x1={685} y1={y + 23} x2={696} y2={y + 23} {...arrow} />
            <Box x={700} y={y} w={140} h={46} text={name} sub={`Lambda · Python ${port}`} size={12.5} fill={C.cream} />
          </g>
        );
      })}

      {/* Data stores */}
      <Box x={870} y={128} w={96} h={50} text="RDS" sub="PostgreSQL" fill={C.navy} color={C.cream} size={14} />
      <Box x={870} y={196} w={96} h={50} text="S3" sub="Photo profile" fill={C.navy} color={C.cream} size={14} />
      <path d="M840 147 H866" {...arrow} />
      <path d="M840 201 H852 V153 H866" {...arrow} />
      <path d="M840 255 H852 V221 H866" {...arrow} />

      {/* External map API */}
      <Box x={1004} y={286} w={100} h={46} text="HERE API" sub="Maps & places" fill={C.white} size={13} />
      <line x1={840} y1={309} x2={1000} y2={309} {...arrow} />

      {/* AI analysis service */}
      <rect x={165} y={360} width={795} height={222} rx="14" fill="rgba(184,29,36,0.06)" stroke={C.red} strokeWidth="2.5" strokeDasharray="8 6" />
      <rect x={185} y={347} width={200} height={26} rx="13" fill={C.red} stroke={C.black} strokeWidth="2" />
      <text x={285} y={365} textAnchor="middle" fontFamily={SANS} fontWeight="900" fontSize="12.5" fill={C.cream}>
        AI ANALYSIS SERVICE
      </text>
      <path d="M685 402 H584" {...arrow} />
      <Box x={420} y={380} w={160} h={44} text="Load Balancer" sub="Elastic Load Balancing" fill={C.gold} size={13} />
      <line x1={500} y1={424} x2={500} y2={438} {...arrow} />

      <rect x={185} y={442} width={755} height={126} rx="14" fill="rgba(228,197,128,0.25)" stroke={C.amber} strokeWidth="2" strokeDasharray="6 5" />
      <text x={562} y={459} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="11" fill={C.navy}>
        Auto Scaling Group · 2 Availability Zones
      </text>
      {[200, 575].map((ax, z) => (
        <g key={ax}>
          <rect x={ax} y={466} width={350} height={92} rx="10" fill={C.white} stroke={C.black} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x={ax + 10} y={480} fontFamily={SANS} fontSize="9.5" fill="#6B7280">
            {`Availability Zone ${z + 1}`}
          </text>
          <Box x={ax + 15} y={486} w={150} h={30} text="EC2 · FastAPI" size={12} fill={C.cream} rx={8} />
          <Box x={ax + 185} y={486} w={150} h={30} text="EC2 · FastAPI" size={12} fill={C.cream} rx={8} />
          {models.reduce(
            (acc, [name, w]) => {
              acc.nodes.push(<Pill key={name} x={ax + acc.x} y={527} w={w} text={name} fill={name === "Tavily" ? C.beige : C.white} />);
              acc.x += w + 6;
              return acc;
            },
            { x: 12, nodes: [] }
          ).nodes}
        </g>
      ))}
    </svg>
  );
}
