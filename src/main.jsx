import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  BedDouble,
  Instagram,
  Menu,
  MessageCircle,
  MessageSquare,
  Search,
  ShoppingCart,
  User,
  Youtube,
} from "lucide-react";
import "./styles.css";

const navItems = ["Overview", "User Research", "Persona", "Design Kit", "Design Process", "Deliverables"];

const overviewFrames = [
  {
    no: "01",
    label: "Overview",
    title: "시몬스가 말하는 ‘숙면’, 실제로 느껴보신 적 있으신가요?",
    body: "시몬스는 프리미엄 매트리스 기술력을 기반으로 최적의 수면 환경을 제안하는 수면 전문 브랜드입니다. 단순한 침대를 넘어 감각적인 브랜딩과 체험을 통해 ‘좋은 잠’이라는 라이프스타일 가치를 전달합니다.",
    points: ["흔들리지 않는 숙면 경험 제공", "안심하고 잠들 수 있는 안전성 제공", "감각적이고 차별화된 라이프스타일 제공"],
  },
  {
    no: "02",
    label: "Problem",
    title: "뛰어난 안정성과 프리미엄 가치에도 불구하고, 현재 시몬스는 소비자가 선택할 명확한 근거를 충분히 제공하지 못하고 있다.",
    body: "다양한 브랜드 가치에 비해 사이트에서는 제대로 드러나지 않아 전통 침대 브랜드로만 인식될 위험이 있습니다.",
    points: ["제품 차이 인식 어려움", "프리미엄 가치 전달 부족", "브랜드 경험 단절"],
  },
  {
    no: "03",
    label: "Research",
    title: "뛰어난 헤리티지와 오프라인 브랜딩에도 불구하고, 웹사이트가 프리미엄 가치를 제대로 전달하지 못해 브랜드 경험이 단절된다.",
    body: "3C 관점에서 고객, 자사, 경쟁사를 분석해 문제의 원인을 정리했습니다.",
    points: ["Customer: 가치 소비와 신뢰도 확인 욕구", "Company: 헤리티지와 오프라인 브랜딩 보유", "Competitor: 정보와 UI 완성도로 이탈 유도"],
  },
  {
    no: "04",
    label: "Solution",
    title: "프리미엄 가치를 자연스럽게 느끼고, 사용자의 취향과 일상에 스며드는 라이프스타일 경험을 구축한다.",
    body: "제품 정보 전달을 넘어 브랜드 감성, 제품 탐색, 체험 동선을 함께 설계해 사용자가 선택의 이유를 찾을 수 있도록 합니다.",
    points: ["사용자 중심 제품 탐색 구조", "라이프스타일 콘텐츠 강화", "경험 중심 UX 설계"],
  },
];

const userResearchFrames = [
  {
    no: "05",
    variant: "brand",
    question: "시몬스라는 브랜드를 떠올렸을 때 가장 먼저 생각나는 이미지는 무엇인가요?",
    title: "시몬스는 ‘안정감’과 ‘프리미엄’ 이미지에서 압도적인 인지도를 보유하고 있다.",
    body: "국내외 2030 대상 자체 설문조사 (해외거주 10명, 외국인 4명 / 총 44명)",
    tags: ["흔들리지 않는\n편안함", "프리미엄", "편안함", "푹신함", "모던한", "매트리스", "1등\n브랜드", "정통성 있는"],
  },
  {
    no: "05",
    variant: "pain",
    question: "시몬스 사이트에서 가장 아쉬웠던 경험이 있다면 무엇인가요?",
    title: "사용자는 프리미엄 설득력과 정보 탐색의 직관성을 아쉬워했습니다.",
    body: "국내외 2030 대상 자체 설문조사 (해외거주 10명, 외국인 4명 / 총 44명)",
    tags: [
      "제품 살 거 말고는 딱히 할 게 없어서 좀 심심했어요. 구경할 거리가 좀 더 있으면 좋을 것 같아요.",
      "가격은 꽤 높은 편인데, 사이트에서는 가격 대비 프리미엄 느낌이 잘 안 느껴져서 아쉬웠어요.",
      "상세페이지를 끝까지 다 봐도 원하는 정보를 찾기 힘들어서 보다가 중간에 포기했어요.",
    ],
  },
];

const userFaces = [
  "/assets/user-face-01.png",
  "/assets/user-face-02.png",
  "/assets/user-face-03.png",
];

const painQuoteLines = [
  ["제품 살 거 말고는 딱히 할 게 없어서", "좀 심심했어요.", "구경할 거리가 좀 더 있으면 좋을 것 같아요."],
  ["가격은 꽤 높은 편인데,", "사이트에서는 가격 대비 프리미엄 느낌이", "잘 안 느껴져서 아쉬웠어요."],
  ["상세페이지를 끝까지 다 봐도", "원하는 정보를 찾기 힘들어서", "보다가 중간에 포기했어요"],
];

const deskResearchItems = [
  {
    key: "company",
    label: "COMPANY",
    body: "시몬스는 프리미엄 매트리스 기술력과 오프라인 브랜딩 자산을 가진 수면 전문 브랜드입니다.",
    insight: "브랜드의 신뢰도와 가치관을 쉽고 명확하게 보여주는 콘텐츠가 필요합니다.",
  },
  {
    key: "customer",
    label: "CUSTOMER",
    body: "소비자는 단순 구매를 넘어 건강 관리와 가치 소비를 중시하며 브랜드의 신뢰도와 가치관을 쉽게 확인하길 원합니다.",
    insight: "오프라인에서 느끼는 브랜드의 고급스러운 경험을 전달할 수 있는 설계가 필요합니다.",
  },
  {
    key: "competitor",
    label: "COMPETITOR",
    body: "에이스·템퍼 등 경쟁사는 신뢰도 높은 정보와 완성도 높은 UI로 브랜드 전환을 고민하는 사용자에게 브랜드 이탈을 유도한다.",
    insight: "사용자 이해를 막는 시각적 허들과 설득력 있는 정보 전달력이 필요합니다.",
  },
];

const deskResearchFigmaItems = [
  {
    key: "company",
    label: "COMPANY",
    body: "소비자는 단순 구매를 넘어, 건강 관리와 가치 소비를 중시하며 브랜드의 신뢰도와 가치관을 쉽게 확인하길 원한다.",
    insight: "브랜드의 신뢰도와 가치관을\n쉽고 명확하게 보여주는 콘텐츠",
  },
  {
    key: "customer",
    label: "CUSTOMER",
    body: "뛰어난 헤리티지와 오프라인 브랜딩에도 불구하고, 웹사이트가 프리미엄 가치를 제대로 전달하지 못해 브랜드 경험이 단절된다.",
    insight: "오프라인에서 느끼는 브랜드의 고급스러움과\n철학을 전달할 수 있는 설계의 필요성",
  },
  {
    key: "competitor",
    label: "COMPETITOR",
    body: "에이스·템퍼 등 경쟁사는 신뢰도 높은 정보와 완성도 높은 UI로 브랜드 전환을 고민하는 사용자에게 브랜드 이탈을 유도합니다.",
    insight: "사용자 이탈을 막는 신뢰감 있고\n설득력 있는 정보 전달과 UI",
  },
];

const problemSolutionItems = [
  {
    no: "01",
    problem: "브랜드 가치 전달 부족",
    problemBody: "브랜드의 헤리티지와 기술력이 브랜드만의 가치와 연결되어 이해되기 어려움",
    solution: "제품 비교 및 정보 구조 개선",
    solutionBody: "주요 제품 성격과 기술 요소를 한눈에 비교할 수 있는 시각화 UI 제공",
  },
  {
    no: "02",
    problem: "제품 차이 인식 어려움",
    problemBody: "제품 간 스펙과 기술 차이가 명확히 드러나지 않아 사용자가 비교 및 선택에 어려움을 느낌",
    solution: "브랜드 스토리 콘텐츠 구축",
    solutionBody: "헤리티지, 기술력, 철학을 하나의 흐름으로 연결한 스토리 중심 페이지를 설계",
  },
  {
    no: "03",
    problem: "제품 탐색 흐름 비효율",
    problemBody: "제품이 단순 나열되어 있어 사용자가 원하는 기준으로 탐색하기 어려움",
    solution: "사용자 중심 제품 탐색 구조 설계",
    solutionBody: "취향, 수면 스타일 등 다양한 기준으로 제품을 탐색할 수 있는 구조 도입",
  },
  {
    no: "04",
    problem: "감성 및 공간 경험 부족",
    problemBody: "제품 사용 환경이나 라이프스타일 경험이 웹에서 충분히 전달되지 않아 브랜드 감성 경험이 약함",
    solution: "라이프스타일 콘텐츠 강화",
    solutionBody: "침실 스타일링과 공간 연출 콘텐츠로 실제 사용 모습을 상상할 수 있도록 감성적 경험 강화",
  },
  {
    no: "05",
    problem: "온라인-오프라인 연결 부족",
    problemBody: "체험 프로그램 및 매장 방문으로 이어지는 흐름이 약해 실제 경험으로 확장되지 않음",
    solution: "경험 중심 UX 설계",
    solutionBody: "체험·예약까지 이어지는 사용자 흐름 설계로 브랜드 경험 확장",
  },
];

const personas = [
  {
    no: "06",
    name: "Alex",
    type: "PERSONA 1",
    profile: "해외 거주 30대 직장인",
    quote: "브랜드는 믿음직하지만, 제품 차이를 한눈에 이해하기 어려워요.",
    pain: ["제품 간 스펙 차이를 알기 어려움", "가격 대비 선택 근거 부족", "상세 정보 탐색 피로"],
    goal: ["나에게 맞는 매트리스를 빠르게 비교", "신뢰할 수 있는 정보 확인", "구매 결정까지 자연스럽게 이동"],
  },
  {
    no: "06",
    name: "임이솔",
    type: "PERSONA 2",
    profile: "28세 프리랜서",
    quote: "내 공간에 놓였을 때 어떤 분위기일지 상상하고 싶어요.",
    pain: ["공간 분위기 상상 어려움", "브랜드 감성 체험 부족", "스타일 콘텐츠 부족"],
    goal: ["취향에 맞는 분위기 탐색", "공간에 놓인 모습 확인", "오프라인 경험과 연결"],
  },
];

const journeySteps = ["인지", "탐색", "비교", "선택", "방문/구매"];

function Header() {
  return (
    <header className="site-header">
      <a href="#top" className="logo-text">
        SIMMONS
      </a>
      <nav aria-label="Sections">
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}>
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-section">
      <img className="hero-figma-frame" src="/assets/hero-figma-frame.png" alt="SIMMONS project cover" />
    </section>
  );
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-title">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {description && <span>{description}</span>}
    </div>
  );
}

function SlideFrame({ frame, variant = "light" }) {
  if (frame.label === "Overview") {
    return (
      <article className="overview-intro-frame">
        <p>Overview</p>
        <h3>
          시몬스가 말하는 <mark>숙면</mark>,<br />
          실제로 느껴보신 적 있으신가요?
        </h3>
        <div>
          <p>
            시몬스는 프리미엄 매트리스 기술력을 기반으로 최적의 수면 환경을 제안하는
            수면 전문 브랜드입니다.
          </p>
          <p>
            단순한 침대를 넘어, 감각적인 브랜딩과 체험을 통해
            <strong> 좋은 잠이라는 라이프스타일 가치</strong>를 전달합니다.
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className={`content-frame content-frame--${variant}`}>
      <div className="frame-top">
        <span>{frame.no}</span>
        <strong>{frame.label}</strong>
      </div>
      <div className="frame-content">
        <div>
          <p className="frame-label">{frame.label}</p>
          <h3>{frame.title}</h3>
          <p>{frame.body}</p>
        </div>
        <div className="point-grid">
          {frame.points.map((point) => (
            <div key={point}>{point}</div>
          ))}
        </div>
      </div>
    </article>
  );
}

function Overview() {
  return (
    <section id="overview" className="section-band overview-section standalone-section">
      <div className="container">
        <SlideFrame frame={overviewFrames[0]} />
      </div>
    </section>
  );
}

function DeskResearch() {
  return (
    <section id="desk-research" className="section-band desk-research-section">
      <div className="container">
        <div className="desk-title">
          <p>Desk Research</p>
          <h2>3C 분석을 통해 브랜드 경험 단절의 원인을 정리했습니다.</h2>
        </div>

        <div className="three-c">
          <div className="three-c-ring" aria-label="3C analysis diagram">
            <span>3C</span>
          </div>

          {deskResearchFigmaItems.map((item) => (
            <article className={`three-c-item three-c-item--${item.key}`} key={item.key}>
              <h3>{item.label}</h3>
              <p>{item.body}</p>
              <strong>{item.insight}</strong>
            </article>
            ))}
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="problem" className="section-band standalone-section">
      <div className="container">
        <SlideFrame frame={overviewFrames[1]} />
      </div>
    </section>
  );
}

function ResearchSummary() {
  return (
    <section id="research-summary" className="section-band standalone-section research-summary-section">
      <div className="container">
        <SlideFrame frame={overviewFrames[2]} variant="pink" />
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section id="solution" className="section-band standalone-section">
      <div className="container">
        <SlideFrame frame={overviewFrames[3]} />
      </div>
    </section>
  );
}

function ProblemSolution() {
  return (
    <section id="problem-solution" className="section-band problem-solution-section">
      <div className="container">
        <div className="problem-solution-copy">
          <p>Problem & Solution</p>
          <h2>
            프리미엄 가치는 많지만,
            <br />
            사용자가 선택할 이유는 선명하지 않다
          </h2>
          <span>
            시몬스 리뉴얼은 제품 중심 정보 구조를 브랜드 경험, 수면 취향, 오프라인 체험까지 이어지는 탐색 흐름으로 전환합니다.
          </span>
        </div>
        <div className="problem-solution-grid">
          <div className="problem-solution-label problem-solution-label--problem">Problem</div>
          {problemSolutionItems.map((item) => (
            <article className="problem-node" key={item.no}>
              <span>{item.no}</span>
              <h3>{item.problem}</h3>
              <p>{item.problemBody}</p>
            </article>
          ))}
          <div className="problem-solution-label problem-solution-label--solution">Solution</div>
          {problemSolutionItems.map((item) => (
            <article className="solution-node" key={item.no}>
              <h3>{item.solution}</h3>
              <p>{item.solutionBody}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insight() {
  return (
    <section id="insight" className="insight-section">
      <div className="insight-inner">
        <div className="insight-mark" aria-hidden="true" />
        <p>Insight</p>
        <h2>
          <strong>시몬스의 헤리티지</strong>와 <strong>현재 경쟁력</strong>이 자연스럽게 연결되고,
          <br />
          <strong>브랜드 이해가 제품 탐색</strong>으로 이어지는 서비스를 제공하자.
        </h2>
      </div>
    </section>
  );
}

function FlowChartIA() {
  return (
    <section id="flow-ia" className="section-band flow-ia-section">
      <div className="container">
        <div className="flow-ia-stack">
          <article className="flow-ia-item">
            <div className="flow-ia-copy">
              <p>Flow Chart</p>
              <h2>
                브랜드 이해부터 제품 탐색, 체험과 예약까지 자연스럽게 이어지도록
                설계했어요
              </h2>
            </div>
            <figure className="flow-ia-figure flow-ia-figure--flow">
              <img src="/assets/flow-chart.png" alt="SIMMONS Flow Chart" />
            </figure>
          </article>
          <article className="flow-ia-item">
            <div className="flow-ia-copy">
              <p>Information Architecture</p>
              <h2>
                브랜드 가치와 수면 취향별 탐색, 리뷰와 예약까지 자연스럽게 이어지도록
                설계했어요
              </h2>
            </div>
            <figure className="flow-ia-figure flow-ia-figure--ia">
              <img src="/assets/information-architecture.png" alt="SIMMONS Information Architecture" />
            </figure>
          </article>
        </div>
      </div>
    </section>
  );
}

function Wireframe() {
  return (
    <section id="wireframe" className="section-band wireframe-section">
      <div className="container">
        <div className="wireframe-copy">
          <p>Wireframe</p>
          <h2>
            브랜드 이해부터 수면 취향 분석, 제품 탐색과 예약까지 자연스럽게 이어지는
            사용자 흐름을 설계했습니다.
          </h2>
        </div>
        <div className="wireframe-stack">
          <figure className="wireframe-frame">
            <img src="/assets/wireframe-web.png" alt="SIMMONS web wireframe" />
          </figure>
          <figure className="wireframe-frame">
            <img src="/assets/wireframe-mobile.png" alt="SIMMONS mobile wireframe" />
          </figure>
        </div>
      </div>
    </section>
  );
}

const designKitIcons = [
  ShoppingCart,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Youtube,
  BedDouble,
  Instagram,
  MessageCircle,
  MessageSquare,
  Search,
  User,
  Menu,
];

const mainColors = ["#5D3136", "#F9ECDF"];
const subColors = ["#D7C5B7", "#F6F3EE", "#B8B1A8", "#2F2324"];

function DesignKit() {
  return (
    <section id="design-kit" className="design-kit-section">
      <div className="design-kit-page">
        <header className="design-kit-header">
          <span>06</span>
          <h2>Design Kit</h2>
        </header>

        <div className="design-kit-grid design-kit-grid--type">
          <article className="kit-panel kit-panel--typography">
            <p className="kit-label">Typography</p>
            <div className="type-main">
              <strong>Aa</strong>
              <div>
                <h3>DM Serif Display <span>Regular</span></h3>
                <p>ABCDEFGHIJKLMN0PQRSTUVWYZ</p>
                <p>abcdefghijklmn0pqrstuvwyz</p>
              </div>
            </div>
            <div className="kit-note kit-note--main">
              <b>main typography</b>
              <span>클래식한 세리프 형태로, 장인정신과 브랜드의 고급스러운 정체성을 강조하기 위해 사용</span>
            </div>
            <div className="type-sub">
              {["SOURCE SERIF 4", "PRETENDARD", "ROBOTO"].map((font) => (
                <div key={font}>
                  <strong>Aa</strong>
                  <h4>{font}</h4>
                  <p>ABCDEFGHIJKLMN0PQRSTUVWYZ</p>
                  <p>abcdefghijklmn0pqrstuvwyz</p>
                </div>
              ))}
            </div>
            <div className="kit-note kit-note--sub">
              <b>Sub typography</b>
              <span>가독성과 정보 전달력을 높이기 위해 심플한 산세리프 폰트를 보조로 사용</span>
            </div>
          </article>

          <article className="kit-panel kit-panel--colors">
            <p className="kit-label">Color</p>
            <div className="color-group color-group--main">
              {mainColors.map((color) => (
                <div className="color-chip" key={color}>
                  <i style={{ background: color }} />
                  <strong>{color}</strong>
                </div>
              ))}
            </div>
            <div className="kit-note kit-note--color-main">
              <b>main color</b>
              <span>깊이 있는 버건디 톤으로, 시몬스의 헤리티지와 프리미엄 이미지를 동시에 전달하기 위해 선택</span>
            </div>
            <div className="color-group color-group--sub">
              {subColors.map((color) => (
                <div className="color-chip" key={color}>
                  <i style={{ background: color }} className={color === "#F6F3EE" ? "is-light" : ""} />
                  <strong>{color}</strong>
                </div>
              ))}
            </div>
            <div className="kit-note kit-note--color-sub">
              <b>Sub color</b>
              <span>깊이 있는 버건디 톤으로, 시몬스의 헤리티지와 프리미엄 이미지를 동시에 전달하기 위해 선택</span>
            </div>
          </article>
        </div>

        <div className="design-kit-grid design-kit-grid--components">
          <div className="kit-stack">
            <article className="kit-panel kit-panel--logo">
              <p className="kit-label">logo</p>
              <div className="simmons-logo-mark" aria-label="SIMMONS logo">
                <span />
                <strong>SIMMONS</strong>
              </div>
              <p className="logo-note logo-note--top">
                상단의 부드러운 웨이브 형태는 이불의 유연한 흐름을 모티브로, 편안한 수면 경험과 감성적인 브랜드 이미지를 상징합니다.
              </p>
              <p className="logo-note logo-note--bottom">
                시몬스 로고는 클래식한 세리프 타입페이스를 기반으로, 브랜드의 헤리티지와 프리미엄 이미지를 강조합니다.
              </p>
            </article>

            <article className="kit-panel kit-panel--icons">
              <p className="kit-label">Icon</p>
              <div className="kit-icon-grid">
                {designKitIcons.map((Icon, index) => (
                  <Icon key={index} size={30} strokeWidth={2.2} />
                ))}
              </div>
            </article>
          </div>

          <article className="kit-panel kit-panel--components">
            <p className="kit-label">Components</p>
            <div className="floating-samples">
              <button type="button" aria-label="AI chat"><MessageSquare size={28} /></button>
              <button type="button" aria-label="Top"><BedDouble size={30} /><span>TOP</span></button>
              <button type="button" aria-label="AI chat small"><MessageSquare size={22} /></button>
              <button type="button" aria-label="Top small"><BedDouble size={24} /><span>TOP</span></button>
            </div>
            <div className="product-preview">
              <img src="/assets/simmons-bed.png" alt="Beautyrest Black Black Devola mattress" />
              <span>Beautyrest Black</span>
              <strong>Black Devola</strong>
              <small>$ 10,260</small>
            </div>
            <div className="segmented-sample">
              <button type="button">Products</button>
              <button type="button">Offline</button>
            </div>
            <div className="explore-samples">
              <button type="button">Explore <ArrowUpRight size={30} /></button>
              <button type="button">Explore <ArrowUpRight size={26} /></button>
            </div>
            <div className="info-card">
              <strong>Francis CORTI</strong>
              <span>Bedding</span>
              <span>285$</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const designKitFrames = [
  {
    src: "/assets/design-kit-01.png",
    alt: "Design Kit typography and color frame",
  },
  {
    src: "/assets/design-kit-02.png",
    alt: "Design Kit logo icons and components frame",
  },
];

function FigmaDesignKit() {
  return (
    <FigmaFrameStack
      id="design-kit"
      label="Design Kit"
      eyebrow="Design Kit"
      title="일관된 무드로 이어지는 디자인 시스템"
      description="브랜드의 프리미엄 무드를 유지할 수 있도록 타이포그래피, 컬러, 로고, 컴포넌트를 하나의 시각 언어로 정리했습니다."
      frames={designKitFrames}
    />
  );
}

const designProcessFrames = [
  {
    src: "/assets/design-process-01.png",
    alt: "Design Process current website main page analysis",
  },
  {
    src: "/assets/design-process-02.png",
    alt: "Design Process redesigned main page annotations",
  },
  {
    src: "/assets/design-process-03.png",
    alt: "Design Process current website lower page analysis",
  },
  {
    src: "/assets/design-process-04.png",
    alt: "Design Process redesigned lower page annotations",
  },
];

const deliverableFrames = [
  {
    src: "/assets/deliverables-web.png",
    alt: "Deliverables web mockup",
  },
  {
    src: "/assets/deliverables-mobile.png",
    alt: "Deliverables mobile mockup",
  },
  {
    src: "/assets/deliverables-thumbnail.png",
    alt: "Deliverables page thumbnail board",
  },
];

function FigmaFrameStack({ id, label, eyebrow, title, description, frames }) {
  return (
    <section id={id} className={`figma-frame-section figma-frame-section--${id}`}>
      {(eyebrow || title || description) && (
        <div className="figma-frame-intro">
          {eyebrow && <p>{eyebrow}</p>}
          {title && <h2>{title}</h2>}
          {description && <span>{description}</span>}
        </div>
      )}
      <div className="figma-frame-stack" aria-label={label}>
        {frames.map((frame, index) => (
          <figure className="figma-frame-card" key={frame.src}>
            <img src={frame.src} alt={frame.alt} />
            <figcaption>
              {label} {String(index + 1).padStart(2, "0")}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function DesignProcess() {
  return (
    <FigmaFrameStack
      id="design-process"
      label="Design Process"
      eyebrow="Design Process"
      title="분석부터 개선안까지 이어지는 디자인 과정"
      description="기존 페이지의 정보 구조와 사용 흐름을 분석하고, 브랜드 경험이 자연스럽게 이어지도록 화면 단위의 개선 방향을 정리했습니다."
      frames={designProcessFrames}
    />
  );
}

function Deliverables() {
  return <FigmaFrameStack id="deliverables" label="Deliverables" frames={deliverableFrames} />;
}

function UserResearch() {
  return (
    <section id="user-research" className="section-band user-research-section">
      <div className="container">
        <div className="user-research-title">
          <p>User Research</p>
        </div>
        <div className="research-frame-grid">
          <article className="survey-frame survey-frame--combined">
            {userResearchFrames.map((frame) => (
              <section className={`survey-panel survey-frame--${frame.variant}`} key={frame.question}>
              <div className="survey-inner">
                <p className="survey-subtitle">{frame.body}</p>
                <h3 className="question">Q. {frame.question}</h3>

                {frame.variant === "brand" ? (
                  <div className="brand-research-layout">
                    <div className="bubble-cluster">
                      {frame.tags.map((tag, index) => (
                        <span key={tag} className={`bubble bubble--${index}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="spotlight-copy">{frame.title}</p>
                  </div>
                ) : (
                  <div className="pain-research-layout">
                    {frame.tags.map((tag, index) => (
                      <article className="pain-quote" key={tag}>
                        <p>
                          {(painQuoteLines[index] ?? [tag]).map((line, lineIndex) => (
                            <React.Fragment key={line}>
                              {lineIndex > 0 && <br />}
                              <span>{line}</span>
                            </React.Fragment>
                          ))}
                        </p>
                        <img className="face-image" src={userFaces[index]} alt="" />
                      </article>
                    ))}
                  </div>
                )}
              </div>
              <footer className="survey-footer">
                사용자가 현재 시몬스 사이트를 어떻게 인식하는지 확인하고, 글로벌 웹사이트로 확장하기 위한 개선 방향을 찾고자 설문조사를 진행하였습니다.
              </footer>
              </section>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}

function PersonaCard({ persona }) {
  return (
    <article className="persona-frame">
      <div className="frame-top">
        <span>{persona.no}</span>
        <strong>Persona</strong>
      </div>
      <div className="persona-layout">
        <aside className="profile-card">
          <span>{persona.type}</span>
          <div className="avatar">{persona.name.slice(0, 1)}</div>
          <h3>{persona.name}</h3>
          <p>{persona.profile}</p>
          <blockquote>{persona.quote}</blockquote>
        </aside>
        <div className="journey-map">
          <div className="journey-header">
            {journeySteps.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
          <div className="journey-line" aria-hidden="true">
            {journeySteps.map((step, index) => (
              <i key={step} style={{ "--index": index }} />
            ))}
          </div>
          <div className="journey-table">
            <div>
              <strong>Painpoint</strong>
              {persona.pain.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <div>
              <strong>Goal</strong>
              {persona.goal.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function PersonaJourney() {
  return (
    <section id="persona" className="section-band persona-section">
      <div className="container">
        <div className="persona-section-title">
          <p>Persona & Journey Map</p>
          <h2>리서치 내용을 바탕으로 사용자 유형을 정의했습니다.</h2>
        </div>
        <div className="persona-figma-stack">
          <figure className="persona-figma-frame">
            <img src="/assets/persona-journey-01.png" alt="Persona and journey map frame 1" />
            <div className="persona-tag-overlay" aria-hidden="true">
              <span>목표 중심형</span>
              <span>제품 정보 탐색형</span>
              <span>브랜드 스토리 관심형</span>
              <span>선택기준 브랜드 탐색형</span>
            </div>
          </figure>
          <figure className="persona-figma-frame">
            <img src="/assets/persona-journey-02.png" alt="Persona and journey map frame 2" />
            <div className="persona-tag-overlay" aria-hidden="true">
              <span>감성적 공간 탐색형</span>
              <span>브랜드 경험 중심 사용자</span>
              <span>공간 분위기 소비자</span>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <footer className="closing-section">
      <p>NEXT</p>
      <h2>Insight & IA</h2>
      <a href="#overview">
        처음으로 <ArrowUpRight size={18} />
      </a>
    </footer>
  );
}

function App() {
  return (
    <>
      <main>
        <Hero />
        <Overview />
        <DeskResearch />
        <UserResearch />
        <PersonaJourney />
        <ProblemSolution />
        <Insight />
        <FlowChartIA />
        <Wireframe />
        <FigmaDesignKit />
        <DesignProcess />
        <Deliverables />
      </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
