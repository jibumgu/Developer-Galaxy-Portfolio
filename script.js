const canvas = document.querySelector("#galaxyCanvas");
const selectedType = document.querySelector("#selectedType");
const selectedName = document.querySelector("#selectedName");
const selectedDescription = document.querySelector("#selectedDescription");
const selectedAction = document.querySelector("#selectedAction");
const hudTitle = document.querySelector("#hudTitle");
const hudCopy = document.querySelector("#hudCopy");
const objectCount = document.querySelector("#objectCount");
const systemList = document.querySelector("#systemList");
const focusOverviewButton = document.querySelector("#focusOverview");
const toggleHudButton = document.querySelector("#toggleHud");
const hudPanel = document.querySelector(".hud-panel");
const topbar = document.querySelector(".topbar");
const mapPanel = document.querySelector(".map-panel");
const controlStrip = document.querySelector(".control-strip");
const portfolioView = document.querySelector("#portfolioView");
const horizontalShelf = document.querySelector(".horizontal-shelf");
const backToGalaxyButton = document.querySelector("#backToGalaxy");
const bookRing = document.querySelector("#bookRing");
const shelfKicker = document.querySelector("#shelfKicker");
const shelfTitle = document.querySelector("#shelfTitle");
const shelfSummary = document.querySelector("#shelfSummary");
const shelfFocusName = document.querySelector("#shelfFocusName");
const shelfFocusMeta = document.querySelector("#shelfFocusMeta");
const shelfActivePosition = document.querySelector("#shelfActivePosition");
const shelfBookCount = document.querySelector("#shelfBookCount");
const shelfNextBook = document.querySelector("#shelfNextBook");
const shelfControlHint = document.querySelector("#shelfControlHint");
const dialPrevButton = document.querySelector("#dialPrev");
const dialNextButton = document.querySelector("#dialNext");
const dialIndex = document.querySelector("#dialIndex");
const dialTitle = document.querySelector("#dialTitle");
const dialMeta = document.querySelector("#dialMeta");
const bookDetailKicker = document.querySelector("#bookDetailKicker");
const bookDetailTitle = document.querySelector("#bookDetailTitle");
const bookDetailDescription = document.querySelector("#bookDetailDescription");
const bookDetailTags = document.querySelector("#bookDetailTags");
const bookDetailOutcome = document.querySelector("#bookDetailOutcome");
const bookDetailMission = document.querySelector("#bookDetailMission");
const bookDetailBuild = document.querySelector("#bookDetailBuild");
const bookDetailStack = document.querySelector("#bookDetailStack");
const bookDetailLevel = document.querySelector("#bookDetailLevel");
const bookDetailProof = document.querySelector("#bookDetailProof");
const shelfProgress = document.querySelector("#shelfProgress");
const portfolioShell = document.querySelector(".portfolio-shell");
const codeReaderView = document.querySelector("#codeReaderView");
const backToShelfButton = document.querySelector("#backToShelf");
const codeReaderTitle = document.querySelector("#codeReaderTitle");
const codeReaderSummary = document.querySelector("#codeReaderSummary");
const codeReaderFile = document.querySelector("#codeReaderFile");
const codeReaderCode = document.querySelector("#codeReaderCode");
const codeReaderOutput = document.querySelector("#codeReaderOutput");

const THREE = window.THREE;
const ORBIT_RADIUS_SCALE = 1.34;
const sourceCodeCache = new Map();
let sourceCodeRequestId = 0;

function setGalaxyChromeInert(inert) {
  [topbar, hudPanel, mapPanel, controlStrip].forEach((element) => {
    if (!element) return;
    element.inert = inert;
    element.toggleAttribute("inert", inert);
    element.setAttribute("aria-hidden", inert ? "true" : "false");
  });
}

function setPortfolioViewInert(inert) {
  portfolioView.inert = inert;
  portfolioView.toggleAttribute("inert", inert);
  portfolioView.setAttribute("aria-hidden", inert ? "true" : "false");
}

setPortfolioViewInert(true);

function focusActiveBook() {
  requestAnimationFrame(() => {
    bookRing.querySelector(".portfolio-book.active")?.focus({ preventScroll: true });
  });
}

const projectPresets = {
  Nexus: {
    title: "Developer Galaxy Case Study",
    outcome: "기술 스택을 항성계와 책장으로 탐색하는 인터랙티브 포트폴리오",
    mission: "보유 기술을 목록이 아니라 경험 가능한 시스템으로 전달하기",
    build: "Three.js 갤럭시, 선택 패널, 수평 책장, 반응형 탐색 UI",
    stack: "HTML, CSS, JavaScript, Three.js",
    level: "Presentation Ready",
    proof: "Galaxy navigation, keyboard shelf controls, mobile rail",
    tags: ["Interactive", "Portfolio", "Three.js"],
  },
  "C Family": {
    title: "Systems Language Archive",
    outcome: "C 계열 언어를 시스템 감각 중심으로 묶은 프로젝트 라이브러리",
    mission: "언어별 강점을 성능, 구조, 응용 맥락으로 정리하기",
    build: "계열 인덱스, 언어별 책장, 포트폴리오 서사",
    stack: "C, C++, C#, Java, Python",
    level: "Portfolio Index",
    proof: "Orbit grouping, language cards, focused shelves",
    tags: ["Language", "System", "Archive"],
  },
  "JS Ecosystem": {
    title: "Frontend Orbit System",
    outcome: "프론트엔드 생태계를 컴포넌트와 인터랙션 중심으로 정리한 책장",
    mission: "JavaScript 주변 기술을 실제 UI 제작 흐름으로 연결하기",
    build: "상태 기반 UI, 3D 상호작용, 책장형 프로젝트 탐색",
    stack: "JavaScript, React, TypeScript, Three.js",
    level: "Primary Stack",
    proof: "Dynamic rendering, shelf navigation, UI state handling",
    tags: ["Frontend", "UI", "Runtime"],
  },
  "Web Platform": {
    title: "Browser Craft System",
    outcome: "A portfolio shelf for browser-native structure, style, graphics, and accessibility.",
    mission: "Show that strong frontend work starts from the platform itself.",
    build: "Semantic HTML, responsive CSS, Canvas/WebGL graphics, SVG, accessibility, and PWA notes.",
    stack: "HTML, CSS, Canvas, WebGL",
    level: "Primary Stack",
    proof: "Platform-first UI foundation for interactive web experiences",
    tags: ["Browser", "Layout", "A11y"],
  },
  "Data Systems": {
    title: "Data Flow Architecture",
    outcome: "A portfolio shelf for storing, querying, and delivering project data with intent.",
    mission: "Connect database choices, API contracts, and product screens into one data story.",
    build: "Schema planning, SQL/document models, REST/GraphQL contracts, caching, and typed access.",
    stack: "SQL, PostgreSQL, MongoDB, REST API",
    level: "Applied Stack",
    proof: "Data modeling and API design narrative for real products",
    tags: ["Data", "API", "Model"],
  },
  "Backend Services": {
    title: "Service Layer Portfolio",
    outcome: "A backend-focused shelf for APIs, authentication, realtime features, and domain logic.",
    mission: "Show how user-facing products are supported by clean server-side boundaries.",
    build: "Routes, controllers, auth flow, service modules, realtime channels, and framework choices.",
    stack: "Node.js, Express, NestJS, Spring, Django",
    level: "Applied Stack",
    proof: "Backend architecture thinking beyond isolated endpoints",
    tags: ["Backend", "Auth", "Service"],
  },
  "DevOps Pipeline": {
    title: "Release Operations Track",
    outcome: "A portfolio shelf for turning local work into repeatable builds and deployments.",
    mission: "Make delivery confidence visible through tooling, automation, and runtime planning.",
    build: "Git workflow, CI/CD jobs, Docker runtime notes, hosting targets, and cloud architecture.",
    stack: "Git, GitHub Actions, Docker, Vercel, AWS",
    level: "Applied Stack",
    proof: "Build, deploy, and operate story for portfolio projects",
    tags: ["Deploy", "CI/CD", "Ops"],
  },
  "Mobile Experience": {
    title: "Device Interaction Shelf",
    outcome: "A portfolio shelf for responsive screens, touch gestures, and mobile app thinking.",
    mission: "Show how interfaces adapt when the user's hand becomes the primary input device.",
    build: "Mobile layouts, touch zones, React Native concepts, Android/iOS notes, and gesture states.",
    stack: "Responsive UI, React Native, Android, Swift",
    level: "Explored Stack",
    proof: "Mobile-aware UX decisions across web and app surfaces",
    tags: ["Mobile", "Touch", "Responsive"],
  },
  "AI / ML": {
    title: "Intelligent Feature Lab",
    outcome: "A portfolio shelf for AI-assisted workflows, data analysis, and model-powered products.",
    mission: "Use AI as a focused product capability connected to real user tasks.",
    build: "Data tooling, model APIs, retrieval plans, prompt flow, and source-aware response UI.",
    stack: "Python, OpenAI API, RAG, Pandas",
    level: "Explored Stack",
    proof: "AI feature architecture with product UX framing",
    tags: ["AI", "Data", "Product"],
  },
  JavaScript: {
    title: "Interaction Engine",
    outcome: "클릭, 드래그, 키보드, 스와이프를 연결한 인터랙션 엔진",
    mission: "정적인 포트폴리오를 직접 조작하는 경험으로 바꾸기",
    build: "이벤트 처리, 상태 갱신, 데이터 기반 렌더링",
    stack: "Vanilla JS, DOM, Pointer Events",
    level: "Primary",
    proof: "Selection flow, carousel logic, keyboard shortcuts",
    tags: ["Events", "State", "UI Logic"],
  },
  "React.js": {
    title: "Component Dashboard Prototype",
    outcome: "재사용 가능한 컴포넌트 구조를 전제로 한 대시보드형 UI",
    mission: "반복되는 화면 요소를 컴포넌트 단위로 정리하기",
    build: "카드, 패널, 상태별 화면, 데이터 기반 리스트",
    stack: "React, TypeScript, Vite",
    level: "Primary",
    proof: "Component thinking, reusable UI patterns",
    tags: ["Component", "Dashboard", "State"],
  },
  TypeScript: {
    title: "Typed Portfolio Data Model",
    outcome: "프로젝트 데이터를 안정적으로 확장할 수 있는 타입 중심 설계",
    mission: "기술/프로젝트/표시 상태를 안전한 구조로 다루기",
    build: "데이터 모델, 타입 가드, UI 상태 계약",
    stack: "TypeScript, Data Models, UI Contracts",
    level: "Primary",
    proof: "Typed stack narrative and structured rendering plan",
    tags: ["Types", "Model", "Safety"],
  },
  "Three.js": {
    title: "3D Galaxy Navigation",
    outcome: "항성과 행성을 클릭해 기술 스택을 탐색하는 3D 인터페이스",
    mission: "포트폴리오 첫 화면을 기억에 남는 공간 경험으로 만들기",
    build: "Scene, camera focus, raycasting, orbit animation",
    stack: "Three.js, Canvas, WebGL",
    level: "Primary",
    proof: "Rotating systems, pickable planets, animated labels",
    tags: ["3D", "Raycast", "Motion"],
  },
  CSS: {
    title: "Responsive Glass UI System",
    outcome: "데스크톱과 모바일에서 깨지지 않는 글래스 UI 레이아웃",
    mission: "화려한 3D 배경 위에서도 읽히는 정보 구조 만들기",
    build: "패널, 스크롤바, 포커스 링, 모바일 레일",
    stack: "CSS Grid, Custom Properties, Responsive UI",
    level: "Primary",
    proof: "No overlap mobile QA, styled scrollbars, reduced motion",
    tags: ["Layout", "Responsive", "A11y"],
  },
  Python: {
    title: "Automation Toolkit Concept",
    outcome: "반복 작업과 데이터 처리를 자동화하는 도구형 프로젝트",
    mission: "작업 시간을 줄이는 스크립트 흐름 설계하기",
    build: "파일 처리, 데이터 정리, 반복 작업 자동화",
    stack: "Python, Scripts, Data Flow",
    level: "Applied",
    proof: "Automation-ready project narrative",
    tags: ["Automation", "Data", "Tooling"],
  },
  Docker: {
    title: "Deployable Runtime Setup",
    outcome: "개발 환경을 재현 가능한 실행 단위로 묶는 배포 준비",
    mission: "로컬과 배포 환경의 차이를 줄이기",
    build: "컨테이너 설정, 실행 명령, 환경 분리",
    stack: "Docker, Runtime, Deployment",
    level: "Applied",
    proof: "Deploy pipeline story and runtime structure",
    tags: ["Runtime", "Deploy", "Ops"],
  },
  C: {
    title: "Memory Fundamentals Lab",
    outcome: "A low-level programming book focused on pointers, memory, and predictable control flow.",
    mission: "Show that system fundamentals can be explained through small, precise examples.",
    build: "Pointer exercises, array handling, modular functions, and command-line program structure.",
    stack: "C, GCC, CLI",
    level: "Primary",
    proof: "Language foundation for systems thinking and performance awareness",
    tags: ["Memory", "System", "CLI"],
    sourceFile: "portfolio-lab/c/main.c",
    sourceLanguage: "c",
  },
  "C++": {
    title: "Object and Performance Workshop",
    outcome: "A project book for combining object modeling with performance-conscious implementation.",
    mission: "Connect C-level control with higher-level abstractions and reusable program design.",
    build: "Classes, templates, containers, ownership patterns, and simulation-style examples.",
    stack: "C++, STL, OOP",
    level: "Applied",
    proof: "Structured systems programming and algorithmic problem solving",
    tags: ["OOP", "Performance", "STL"],
  },
  "C#": {
    title: ".NET Application Sketchbook",
    outcome: "A practical application layer for tooling, Unity-style interaction, and service logic.",
    mission: "Show how typed application code can support games, tools, and backend workflows.",
    build: "Classes, collections, events, async flow, and UI/game-ready architecture notes.",
    stack: "C#, .NET, Unity Concepts",
    level: "Applied",
    proof: "Typed application design with interactive product potential",
    tags: ["Typed", "App", "Unity"],
  },
  Java: {
    title: "Enterprise OOP Casebook",
    outcome: "A stable object-oriented project book for service logic and maintainable backend patterns.",
    mission: "Demonstrate clear responsibility boundaries through classes, interfaces, and layered design.",
    build: "Domain classes, interface contracts, collections, exception handling, and service structure.",
    stack: "Java, OOP, JVM",
    level: "Applied",
    proof: "Backend-oriented architecture and object modeling discipline",
    tags: ["OOP", "JVM", "Backend"],
  },
  Rust: {
    title: "Safety and Ownership Study",
    outcome: "A systems language book centered on safe memory handling and confident refactoring.",
    mission: "Explain ownership and borrowing as tools for writing reliable low-level software.",
    build: "Ownership examples, result handling, structs, enums, and concurrency-aware notes.",
    stack: "Rust, Cargo, Systems",
    level: "Explored",
    proof: "Safety-first systems programming narrative",
    tags: ["Safety", "Ownership", "Systems"],
  },
  Go: {
    title: "Concurrent Service Notebook",
    outcome: "A compact backend/service book for simple APIs and concurrency-friendly workflows.",
    mission: "Show how small language features can produce clear server-side programs.",
    build: "Handlers, structs, goroutines, channels, and deployment-minded command structure.",
    stack: "Go, HTTP, Concurrency",
    level: "Explored",
    proof: "Service-oriented programming with simple operational boundaries",
    tags: ["Service", "Concurrency", "HTTP"],
  },
  Kotlin: {
    title: "Modern JVM App Notes",
    outcome: "A concise app-development book for expressive JVM and Android-adjacent code.",
    mission: "Connect Java ecosystem knowledge with more concise, product-friendly syntax.",
    build: "Data classes, null safety, collections, and mobile-ready architecture sketches.",
    stack: "Kotlin, JVM, Android Concepts",
    level: "Explored",
    proof: "Modern typed development and mobile ecosystem awareness",
    tags: ["JVM", "Mobile", "Typed"],
  },
  HTML: {
    title: "Semantic Interface Structure",
    outcome: "A clean document structure that keeps the portfolio readable, navigable, and accessible.",
    mission: "Turn visual sections into meaningful content landmarks that work beyond the canvas.",
    build: "Landmarks, accessible buttons, structured panels, and portfolio content hierarchy.",
    stack: "HTML, ARIA, Semantic Layout",
    level: "Primary",
    proof: "Keyboard-friendly controls and screen-readable portfolio sections",
    tags: ["Structure", "A11y", "Content"],
  },
  "Node.js": {
    title: "JavaScript Service Runtime",
    outcome: "A backend-ready runtime story for APIs, build tools, and automation scripts.",
    mission: "Connect frontend interaction skills with server-side project architecture.",
    build: "Routing concepts, package scripts, runtime boundaries, and service composition.",
    stack: "Node.js, npm, Browser APIs",
    level: "Applied",
    proof: "Full-stack stack narrative from UI to service layer",
    tags: ["Runtime", "Server", "Tooling"],
  },
  "Next.js": {
    title: "Product Route Blueprint",
    outcome: "A portfolio-ready app structure for pages, metadata, and deployable UI flows.",
    mission: "Package interactive frontend work into routes that can become real product surfaces.",
    build: "Route planning, component composition, static content, and deployment paths.",
    stack: "Next.js, React, Vercel",
    level: "Applied",
    proof: "Clear bridge from prototype UI to production app shell",
    tags: ["Routing", "React", "Deploy"],
  },
  SQL: {
    title: "Relational Query Notebook",
    outcome: "A data portfolio book focused on schema thinking, joins, and reliable queries.",
    mission: "Show how project data can be modeled, filtered, and explained with intent.",
    build: "Entity relationships, query examples, indexes, and reporting-ready records.",
    stack: "SQL, PostgreSQL, Data Modeling",
    level: "Applied",
    proof: "Schema-first portfolio explanation and query-centered project framing",
    tags: ["Query", "Schema", "Data"],
  },
  MongoDB: {
    title: "Document Data Prototype",
    outcome: "A flexible data model for fast iteration and content-heavy portfolio features.",
    mission: "Represent projects, tags, and activity records as adaptable documents.",
    build: "Collections, document shapes, indexes, and API-ready data contracts.",
    stack: "MongoDB, JSON, REST API",
    level: "Applied",
    proof: "Document model narrative for portfolio content systems",
    tags: ["Document", "Model", "API"],
  },
  Express: {
    title: "API Route Workshop",
    outcome: "A compact service layer for portfolio data, auth flows, and interactive features.",
    mission: "Show backend fundamentals through readable routes and clear request handling.",
    build: "REST routes, middleware, validation boundaries, and response shaping.",
    stack: "Express, Node.js, REST",
    level: "Applied",
    proof: "Service architecture story with practical API boundaries",
    tags: ["API", "Routes", "Backend"],
  },
  "GitHub Actions": {
    title: "Continuous Delivery Track",
    outcome: "A repeatable automation path for checks, builds, and deployment confidence.",
    mission: "Make project updates feel reliable instead of manually fragile.",
    build: "Workflow files, build checks, deployment jobs, and versioned release steps.",
    stack: "GitHub Actions, CI/CD, npm",
    level: "Applied",
    proof: "Automation narrative for test/build/deploy lifecycle",
    tags: ["CI/CD", "Automation", "Release"],
  },
  Figma: {
    title: "Interface Planning Board",
    outcome: "A design process book for screens, components, spacing, and interaction intent.",
    mission: "Connect visual decisions to user workflows before implementation starts.",
    build: "Wireframes, component variants, design tokens, and prototype flows.",
    stack: "Figma, UX, Design Tokens",
    level: "Primary",
    proof: "Design-to-implementation story for polished interface work",
    tags: ["Design", "Prototype", "UX"],
  },
  Vite: {
    title: "Fast Prototype Workbench",
    outcome: "A quick iteration setup for trying UI ideas without slowing down the creative loop.",
    mission: "Keep portfolio experiments easy to run, inspect, and refine.",
    build: "Local dev server, module loading, lightweight build flow, and static deployment output.",
    stack: "Vite, JavaScript, npm",
    level: "Applied",
    proof: "Fast local feedback loop for interactive portfolio scenes",
    tags: ["Build", "Dev Server", "Prototype"],
  },
  Canvas: {
    title: "2D Interaction Sketchpad",
    outcome: "A lightweight drawing surface for visual experiments, mini games, and motion studies.",
    mission: "Use browser-native graphics when a full 3D scene would be too heavy.",
    build: "Pointer input, frame updates, drawing loops, and responsive canvas sizing.",
    stack: "Canvas, JavaScript, Pointer Events",
    level: "Primary",
    proof: "Graphics-oriented portfolio path alongside Three.js",
    tags: ["2D", "Motion", "Graphics"],
  },
  "REST API": {
    title: "Service Contract Notebook",
    outcome: "A clear request/response model for connecting portfolio UI to real data.",
    mission: "Make backend communication understandable through endpoints and data shapes.",
    build: "Routes, payload formats, status handling, and client integration examples.",
    stack: "REST, JSON, HTTP",
    level: "Applied",
    proof: "API-first explanation for backend and frontend collaboration",
    tags: ["HTTP", "Contract", "Service"],
  },
  PostgreSQL: {
    title: "Reliable Data Store Plan",
    outcome: "A stronger relational storage story for projects that need consistency and queries.",
    mission: "Show how structured data can support dashboards, accounts, and portfolio records.",
    build: "Tables, relations, indexes, constraints, and reporting queries.",
    stack: "PostgreSQL, SQL, Prisma",
    level: "Applied",
    proof: "Production-style data modeling narrative",
    tags: ["Database", "Relations", "Query"],
  },
  Git: {
    title: "Version History Logbook",
    outcome: "A readable collaboration trail that shows how projects evolve over time.",
    mission: "Treat commits and branches as part of the engineering story, not just storage.",
    build: "Branch workflow, commit hygiene, review checkpoints, and rollback awareness.",
    stack: "Git, GitHub, CLI",
    level: "Primary",
    proof: "Project history and change management discipline",
    tags: ["Versioning", "Workflow", "Review"],
  },
  Vercel: {
    title: "Frontend Launch Pad",
    outcome: "A simple deployment lane for turning UI prototypes into shareable portfolio links.",
    mission: "Reduce the distance between finished interface work and public presentation.",
    build: "Static output, preview deployments, environment variables, and production release.",
    stack: "Vercel, Vite, Next.js",
    level: "Applied",
    proof: "Deployment-ready frontend story",
    tags: ["Deploy", "Preview", "Frontend"],
  },
  AWS: {
    title: "Cloud Infrastructure Map",
    outcome: "A scalable infrastructure vocabulary for hosting, storage, and service planning.",
    mission: "Explain how portfolio projects could grow beyond a single static page.",
    build: "Compute, storage, networking, permissions, and deployment boundaries.",
    stack: "AWS, Cloud, DevOps",
    level: "Explored",
    proof: "Cloud architecture awareness for larger systems",
    tags: ["Cloud", "Infra", "Scale"],
  },
  "React Native": {
    title: "Cross-Platform App Shelf",
    outcome: "A mobile-focused portfolio book for shared UI logic across devices.",
    mission: "Translate component thinking from web screens to phone-sized interactions.",
    build: "Screens, navigation, native controls, gestures, and responsive component states.",
    stack: "React Native, JavaScript, Mobile UX",
    level: "Explored",
    proof: "Mobile-aware component and interaction planning",
    tags: ["Mobile", "Components", "Touch"],
  },
  "OpenAI API": {
    title: "AI Feature Integration Case",
    outcome: "A practical path for adding language-driven assistance to product workflows.",
    mission: "Use AI as a feature layer that supports users instead of distracting from the task.",
    build: "Prompt flow, API call boundaries, result rendering, and safety-aware UX states.",
    stack: "OpenAI API, JavaScript, Product UX",
    level: "Applied",
    proof: "AI integration story with interface and workflow framing",
    tags: ["AI", "API", "UX"],
  },
  RAG: {
    title: "Knowledge Retrieval Prototype",
    outcome: "A search-grounded answer flow for projects that need context-aware responses.",
    mission: "Connect documents, retrieval, and generated answers into a usable product pattern.",
    build: "Chunking plan, search step, answer synthesis, and source-aware UI.",
    stack: "RAG, Embeddings, Search",
    level: "Explored",
    proof: "Architecture narrative for document-aware AI features",
    tags: ["Retrieval", "AI", "Search"],
  },
  "Design System": {
    title: "Reusable Interface Kit",
    outcome: "A consistent component language for buttons, panels, books, and navigation states.",
    mission: "Keep the portfolio expressive while making every interaction feel intentional.",
    build: "Tokens, spacing rules, component states, interaction motion, and responsive variants.",
    stack: "CSS, Figma, UX Patterns",
    level: "Primary",
    proof: "Shared visual system across galaxy and bookshelf modes",
    tags: ["System", "Tokens", "Components"],
  },
};

const systems = [
  {
    id: "nexus",
    name: "Nexus",
    type: "Origin Star",
    color: 0xffd166,
    position: [0, 0.45, -1],
    radius: 1.24,
    solar: true,
    description: "언어, 웹, 데이터, 인프라, 디자인을 하나의 포트폴리오 우주로 묶는 중심 항성입니다.",
    satellites: [],
  },
  {
    id: "c",
    name: "C Family",
    type: "Language Star",
    color: 0x8fb6ff,
    position: [-22, 0, -8],
    radius: 0.82,
    description: "C 계열 언어의 중력 중심입니다. 시스템과 성능 감각을 보여주는 영역입니다.",
    satellites: [
      ["C", 0x8fb6ff, 1.35, 0.18, "포인터, 메모리, 시스템 감각의 기본이 되는 C 언어 행성입니다."],
      ["C++", 0x62e6a4, 1.9, 0.22, "객체 지향과 성능 중심의 확장 행성입니다."],
      ["C#", 0xb67cff, 2.55, 0.18, "Unity, .NET 생태계와 연결되는 응용 개발 행성입니다."],
      ["Java", 0xffb86b, 3.2, 0.2, "백엔드와 OOP 설계를 상징하는 안정적인 궤도입니다."],
      ["Python", 0xf7df1e, 4.05, 0.21, "자동화, 데이터, AI 작업을 담당하는 유연한 행성입니다."],
      ["Rust", 0xff7f50, 4.85, 0.17, "메모리 안정성과 성능을 함께 보여주는 외곽 행성입니다."],
      ["Go", 0x5df1ff, 5.55, 0.17, "네트워크 서버와 동시성 설계에 어울리는 행성입니다."],
      ["Kotlin", 0xbd8bff, 6.25, 0.16, "JVM과 Android 생태계를 잇는 현대적인 궤도입니다."],
    ],
  },
  {
    id: "js",
    name: "JS Ecosystem",
    type: "Script Star",
    color: 0xf7df1e,
    position: [0, 0.25, 15],
    radius: 0.9,
    description: "React, TypeScript, Node.js가 공전하는 프론트엔드 항성입니다.",
    satellites: [
      ["JavaScript", 0xf7df1e, 1.45, 0.18, "브라우저와 런타임을 연결하는 스크립트 언어 행성입니다."],
      ["React.js", 0x61dafb, 2.0, 0.2, "컴포넌트 기반 UI를 만드는 대표 라이브러리 행성입니다."],
      ["TypeScript", 0x3178c6, 2.75, 0.18, "정적 타입으로 프로젝트 안정성을 높이는 궤도입니다."],
      ["Node.js", 0x76e4a5, 3.45, 0.23, "서버와 도구 체인을 이어주는 런타임 행성입니다."],
      ["Three.js", 0xffffff, 4.2, 0.17, "3D 인터랙션과 시각적 포트폴리오를 담당하는 위성입니다."],
      ["Vite", 0xbd8bff, 4.9, 0.15, "빠른 개발 경험을 상징하는 소형 행성입니다."],
      ["Next.js", 0xdfe7ff, 5.6, 0.18, "라우팅, SSR, 풀스택 UI를 담당하는 프레임워크 행성입니다."],
      ["Redux", 0x9d7cff, 6.25, 0.15, "복잡한 상태 흐름을 정리하는 상태 관리 궤도입니다."],
      ["Zustand", 0xffd166, 6.85, 0.14, "가벼운 상태 관리를 위한 작은 행성입니다."],
    ],
  },
  {
    id: "web",
    name: "Web Platform",
    type: "Platform Star",
    color: 0xff6f91,
    position: [22, -0.3, -7],
    radius: 0.74,
    description: "HTML, CSS, Canvas 같은 브라우저 기본기를 묶은 웹 항성계입니다.",
    satellites: [
      ["HTML", 0xff7f50, 1.7, 0.19, "콘텐츠 구조와 접근성의 기본 행성입니다."],
      ["CSS", 0x5df1ff, 2.35, 0.18, "레이아웃, 반응형, 모션 감각을 보여주는 행성입니다."],
      ["Canvas", 0x76e4a5, 3.0, 0.17, "픽셀 기반 드로잉과 게임 UI를 담는 궤도입니다."],
      ["WebGL", 0xffd166, 3.65, 0.16, "GPU 기반 그래픽을 담당하는 외곽 행성입니다."],
      ["SVG", 0xffb86b, 4.35, 0.15, "벡터 그래픽과 인터랙티브 아이콘을 표현합니다."],
      ["Accessibility", 0xdfe7ff, 5.05, 0.15, "키보드, 스크린 리더, 의미 구조를 책임지는 궤도입니다."],
      ["PWA", 0x62e6a4, 5.75, 0.16, "오프라인과 설치형 웹 경험을 연결하는 행성입니다."],
    ],
  },
  {
    id: "data",
    name: "Data Systems",
    type: "Distant Star",
    color: 0x76e4a5,
    position: [0, -0.15, -23],
    radius: 0.65,
    description: "데이터베이스와 API를 묶는 후방 시스템입니다.",
    satellites: [
      ["Data Modeling", 0x76e4a5, 1.15, 0.16, "데이터 구조와 관계를 설계하는 기본 행성입니다."],
      ["SQL", 0x8fb6ff, 1.55, 0.16, "관계형 데이터 모델링과 쿼리 역량을 나타냅니다."],
      ["MongoDB", 0x62e6a4, 2.15, 0.16, "문서형 데이터와 빠른 프로토타이핑 궤도입니다."],
      ["REST API", 0xffb86b, 2.78, 0.18, "서비스 간 통신과 백엔드 설계를 표현합니다."],
      ["PostgreSQL", 0x5c8dff, 3.45, 0.17, "정교한 쿼리와 안정적인 데이터 저장소 행성입니다."],
      ["Redis", 0xff6f91, 4.15, 0.15, "캐시와 빠른 상태 저장을 맡는 고속 행성입니다."],
      ["GraphQL", 0xff8bd1, 4.82, 0.15, "필요한 데이터를 정교하게 요청하는 API 궤도입니다."],
      ["Prisma", 0xdfe7ff, 5.45, 0.14, "타입 안전한 DB 접근을 돕는 작은 행성입니다."],
    ],
  },
  {
    id: "backend",
    name: "Backend Services",
    type: "Service Star",
    color: 0xffb86b,
    position: [-22, 0.1, 14],
    radius: 0.72,
    description: "서버 구조, 인증, 비즈니스 로직을 묶는 서비스 항성계입니다.",
    satellites: [
      ["Backend Architecture", 0xffb86b, 1.25, 0.16, "서비스 구조와 책임 분리를 설계하는 기본 행성입니다."],
      ["Express", 0xdfe7ff, 1.75, 0.17, "Node 기반 API 서버를 빠르게 구성하는 행성입니다."],
      ["NestJS", 0xff6f91, 2.45, 0.17, "구조화된 백엔드 아키텍처를 보여주는 궤도입니다."],
      ["Spring", 0x76e4a5, 3.15, 0.19, "엔터프라이즈 백엔드와 DI 패턴을 상징합니다."],
      ["Django", 0x62e6a4, 3.85, 0.17, "빠른 웹 서버 구축과 관리자 경험을 담당합니다."],
      ["Auth", 0x8fb6ff, 4.55, 0.15, "로그인, 권한, 세션 흐름을 표현하는 보안 행성입니다."],
      ["WebSocket", 0x5df1ff, 5.25, 0.15, "실시간 통신 경험을 만드는 궤도입니다."],
    ],
  },
  {
    id: "devops",
    name: "DevOps Pipeline",
    type: "Infra Star",
    color: 0xbd8bff,
    position: [22, 0.1, 15],
    radius: 0.7,
    description: "배포, 자동화, 운영 환경을 묶는 인프라 항성계입니다.",
    satellites: [
      ["Linux", 0xdfe7ff, 1.2, 0.16, "서버 운영과 개발 환경의 기반이 되는 행성입니다."],
      ["Git", 0xff7f50, 1.75, 0.16, "버전 관리와 협업 흐름의 기본 행성입니다."],
      ["GitHub", 0xdfe7ff, 2.35, 0.16, "코드 리뷰와 프로젝트 기록을 보여주는 궤도입니다."],
      ["Docker", 0x5c8dff, 3.05, 0.18, "실행 환경을 컨테이너로 고정하는 행성입니다."],
      ["CI/CD", 0x76e4a5, 3.75, 0.15, "빌드, 테스트, 배포 자동화의 궤도입니다."],
      ["Vercel", 0xffffff, 4.45, 0.15, "프론트엔드 배포 경험을 상징합니다."],
      ["AWS", 0xffd166, 5.15, 0.17, "클라우드 인프라와 운영 지식을 담는 외곽 행성입니다."],
    ],
  },
  {
    id: "mobile",
    name: "Mobile Experience",
    type: "Device Star",
    color: 0x5df1ff,
    position: [-12, 0, 28],
    radius: 0.66,
    description: "모바일 앱, 반응형 경험, 기기 인터랙션을 표현하는 항성계입니다.",
    satellites: [
      ["Mobile UX", 0x5df1ff, 1.15, 0.16, "작은 화면과 터치 흐름을 설계하는 기본 행성입니다."],
      ["React Native", 0x61dafb, 1.65, 0.17, "크로스 플랫폼 앱 UI를 만드는 행성입니다."],
      ["Android", 0x76e4a5, 2.35, 0.17, "모바일 네이티브 환경을 상징하는 궤도입니다."],
      ["Swift", 0xff8a65, 3.05, 0.16, "iOS 앱 개발 감각을 담는 행성입니다."],
      ["Responsive UI", 0xdfe7ff, 3.75, 0.15, "화면 크기 변화에 적응하는 설계 궤도입니다."],
      ["Touch UX", 0xffd166, 4.45, 0.15, "터치, 제스처, 작은 화면 사용성을 표현합니다."],
    ],
  },
  {
    id: "ai",
    name: "AI / ML",
    type: "Research Star",
    color: 0xff8bd1,
    position: [12, 0, 28],
    radius: 0.68,
    description: "AI 기능, 데이터 분석, 지능형 도구 제작을 묶는 연구 항성계입니다.",
    satellites: [
      ["Machine Learning", 0xff8bd1, 1.15, 0.16, "모델과 데이터 흐름을 연결하는 기본 행성입니다."],
      ["NumPy", 0x8fb6ff, 1.65, 0.15, "수치 연산과 데이터 처리의 기본 행성입니다."],
      ["Pandas", 0xbd8bff, 2.25, 0.16, "테이블 데이터 분석을 담당하는 궤도입니다."],
      ["TensorFlow", 0xffb86b, 2.9, 0.17, "모델 학습과 추론을 표현하는 행성입니다."],
      ["PyTorch", 0xff7f50, 3.6, 0.17, "실험적인 모델 개발을 상징하는 궤도입니다."],
      ["OpenAI API", 0x76e4a5, 4.35, 0.16, "생성형 AI 기능을 제품에 연결하는 행성입니다."],
      ["RAG", 0x5df1ff, 5.05, 0.14, "검색 기반 답변과 지식 연결을 표현합니다."],
    ],
  },
  {
    id: "design",
    name: "Design System",
    type: "UX Star",
    color: 0xffd166,
    position: [0, 0, 35],
    radius: 0.62,
    description: "UI 감각, 프로토타이핑, 사용성 판단을 보여주는 디자인 항성계입니다.",
    satellites: [
      ["UX Research", 0xffd166, 1.1, 0.15, "사용자 문제와 화면 판단을 연결하는 기본 행성입니다."],
      ["Figma", 0xff6f91, 1.55, 0.16, "프로토타입과 화면 설계를 담당하는 행성입니다."],
      ["Design System", 0x5df1ff, 2.25, 0.16, "일관된 컴포넌트와 규칙을 표현합니다."],
      ["Motion", 0xbd8bff, 2.95, 0.15, "전환과 피드백의 리듬을 만드는 궤도입니다."],
      ["Typography", 0xdfe7ff, 3.65, 0.14, "읽기 경험과 정보 위계를 담당합니다."],
      ["Usability", 0x76e4a5, 4.35, 0.15, "사용자가 길을 잃지 않게 하는 판단의 행성입니다."],
    ],
  },
];

let scene;
let renderer;
let camera;
let galaxyRoot;
let starField;
let raycaster;
let pointer;
let selectedBody = null;
let hoveredBody = null;
let isDragging = false;
let didDrag = false;
let pointerDownBody = null;
let lastPointer = { x: 0, y: 0 };
let targetRotation = { x: 0, y: 0 };
let currentRotation = { x: 0, y: 0 };
let targetZoom = 78;
let currentZoom = 78;
let targetCenter = new THREE.Vector3(0, 0, 5);
let currentCenter = targetCenter.clone();
let activeCoreId = null;
let shelfBooks = [];
let activeBookIndex = 0;
let activeBookStep = 0;
let shelfSwipe = null;
let shelfGlideTimer = null;
let suppressShelfClick = false;
const bodies = [];

const CLICK_DRAG_THRESHOLD = 6;
const bookPalette = ["#5df1ff", "#ffd166", "#76e4a5", "#ff6f91", "#bd8bff", "#dfe7ff"];

function makePlanetTexture(colorA, colorB, name) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 256;
  textureCanvas.height = 128;
  const ctx = textureCanvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 256, 128);
  gradient.addColorStop(0, colorA);
  gradient.addColorStop(1, colorB);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 128);

  for (let i = 0; i < 18; i += 1) {
    ctx.globalAlpha = 0.08 + Math.random() * 0.1;
    ctx.fillStyle = i % 2 ? "#ffffff" : "#000000";
    const y = Math.random() * 128;
    ctx.fillRect(0, y, 256, 3 + Math.random() * 10);
  }

  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText(name.slice(0, 10), 16, 68);
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeLabel(text, color = "#ffffff") {
  const labelCanvas = document.createElement("canvas");
  labelCanvas.width = 512;
  labelCanvas.height = 128;
  const ctx = labelCanvas.getContext("2d");
  ctx.clearRect(0, 0, 512, 128);
  ctx.fillStyle = "rgba(3, 5, 10, 0.52)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.lineWidth = 2;
  roundRect(ctx, 28, 28, 456, 64, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = "800 34px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 61);

  const texture = new THREE.CanvasTexture(labelCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(2.4, 0.6, 1);
  return sprite;
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function createOrbit(radius, color) {
  const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2);
  const points = curve.getPoints(160).map((point) => new THREE.Vector3(point.x, 0, point.y));
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 0.26,
  });
  return new THREE.LineLoop(geometry, material);
}

function createBody({
  id,
  name,
  type,
  radius,
  color,
  description,
  parentGroup,
  position = [0, 0, 0],
  orbitRadius = 0,
  orbitSpeed = 0,
  spinSpeed = 0.01,
  isCore = false,
  solar = false,
}) {
  const group = new THREE.Group();
  group.position.set(position[0], position[1], position[2]);

  const colorValue = new THREE.Color(color);
  const material = new THREE.MeshStandardMaterial({
    map: makePlanetTexture(`#${colorValue.getHexString()}`, "#09111f", name),
    color,
    emissive: color,
    emissiveIntensity: solar ? 1.35 : isCore ? 0.55 : 0.16,
    roughness: solar ? 0.32 : 0.58,
    metalness: 0.08,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), material);
  mesh.userData.pickable = true;
  group.add(mesh);

  const hitRadius = isCore ? radius * 1.22 : Math.max(radius * 2.35, 0.42);
  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(hitRadius, 24, 16),
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
  );
  hitMesh.userData.pickable = true;
  group.add(hitMesh);

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(radius * (solar ? 1.65 : 1.16), 32, 18),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: solar ? 0.34 : isCore ? 0.18 : 0.09,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  group.add(glow);

  let corona = null;
  if (solar) {
    corona = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 2.45, 40, 22),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    group.add(corona);
  }

  const label = makeLabel(name, solar || isCore ? "#ffd166" : "#f7f8ff");
  label.position.y = radius + 0.58;
  group.add(label);

  const body = {
    id,
    name,
    type,
    radius,
    color,
    description,
    group,
    mesh,
    hitMesh,
    label,
    corona,
    parentGroup,
    orbitRadius,
    orbitSpeed,
    spinSpeed,
    isCore,
    solar,
    angle: Math.random() * Math.PI * 2,
    originalScale: group.scale.clone(),
  };
  mesh.userData.body = body;
  hitMesh.userData.body = body;

  parentGroup.add(group);
  bodies.push(body);
  return body;
}

function createSystem(system) {
  const systemGroup = new THREE.Group();
  systemGroup.position.set(...system.position);
  galaxyRoot.add(systemGroup);

  const coreBody = createBody({
    id: system.id,
    name: system.name,
    type: system.type,
    radius: system.radius,
    color: system.color,
    description: system.description,
    parentGroup: systemGroup,
    isCore: true,
    solar: Boolean(system.solar),
    spinSpeed: 0.007,
  });

  const pointLight = new THREE.PointLight(system.color, system.solar ? 42 : 18, system.solar ? 22 : 11);
  systemGroup.add(pointLight);

  system.satellites.forEach(([name, color, orbitRadius, radius, description], index) => {
    const expandedOrbitRadius = orbitRadius * ORBIT_RADIUS_SCALE;
    const orbit = createOrbit(expandedOrbitRadius, color);
    systemGroup.add(orbit);

    createBody({
      id: `${system.id}-${index}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "planet"}`,
      name,
      type: `${system.name} Orbit`,
      radius,
      color,
      description,
      parentGroup: systemGroup,
      orbitRadius: expandedOrbitRadius,
      orbitSpeed: 0.00082 + index * 0.00018,
      spinSpeed: 0.014 + index * 0.002,
    });
  });

  return coreBody;
}

function createStarField() {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const colors = [];
  for (let i = 0; i < 1200; i += 1) {
    const radius = 40 + Math.random() * 60;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions.push(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi)
    );
    const color = new THREE.Color().setHSL(0.55 + Math.random() * 0.14, 0.55, 0.65 + Math.random() * 0.3);
    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
  });
  starField = new THREE.Points(geometry, material);
  scene.add(starField);
}

function initScene() {
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x03050a, 0.018);

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  camera = new THREE.PerspectiveCamera(48, 1, 0.1, 220);
  camera.position.set(0, currentZoom, currentZoom * 0.08);

  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2();
  galaxyRoot = new THREE.Group();
  scene.add(galaxyRoot);

  scene.add(new THREE.AmbientLight(0x9fb6ff, 0.46));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
  keyLight.position.set(-4, 8, 8);
  scene.add(keyLight);

  createStarField();
  systems.forEach(createSystem);

  showOverview();
  resize();
  animate();
}

function resize() {
  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function setHudExpanded(expanded) {
  hudPanel.classList.toggle("collapsed", !expanded);
  toggleHudButton.setAttribute("aria-expanded", String(expanded));
  toggleHudButton.setAttribute("aria-label", expanded ? "스택 브리핑 접기" : "스택 브리핑 펼치기");
}

function updateHudBriefing(body) {
  if (!body) {
    hudTitle.textContent = "Stack Orbit Briefing";
    hudCopy.textContent = "Nexus를 중심으로 언어, 웹, 데이터, 인프라, 디자인 계열이 공전하는 포트폴리오 지도입니다.";
    return;
  }

  const scope = body.isCore ? "항성계" : "행성 궤도";
  hudTitle.textContent = `${body.name} ${scope}`;
  hudCopy.textContent = body.isCore
    ? `${body.name} 항성을 기준으로 연결된 기술과 포트폴리오 책장을 살펴볼 수 있습니다.`
    : `${body.name} 행성은 ${body.type} 안에서 하나의 집중 포트폴리오로 연결됩니다.`;
}

function updateSelection(body) {
  selectedBody = body;
  const isActiveCore = body.isCore && activeCoreId === body.id;
  selectedType.textContent = isActiveCore ? "Active System" : body.type;
  selectedName.textContent = body.name;
  selectedDescription.textContent = body.description;
  selectedAction.textContent = `${body.name} 다시 선택하면 포트폴리오 책장으로 이동합니다.`;
  updateHudBriefing(body);
  setHudExpanded(true);
  document.querySelector(".selected-card")?.classList.toggle("core-active", Boolean(isActiveCore));
  bodies.forEach((item) => {
    if (!item.mesh?.material) return;
    const itemIsActiveCore = item.isCore && activeCoreId === item.id;
    item.mesh.material.emissiveIntensity = itemIsActiveCore ? 1.15 : item === body ? 0.78 : item.isCore ? 0.48 : 0.16;
    item.group.scale.setScalar(itemIsActiveCore ? 1.12 : 1);
    item.label.material.opacity = item === body ? 1 : 0.74;
  });
  renderSystemList();
}

function showOverview() {
  selectedBody = null;
  selectedType.textContent = "Overview";
  selectedName.textContent = "Portfolio Galaxy";
  selectedDescription.textContent = "중앙의 Nexus를 기준으로 전체 기술 항성계를 한눈에 보는 우주 지도입니다. 항성을 선택하면 이 패널에 해당 기술 설명이 표시됩니다.";
  selectedAction.textContent = "한 번 선택하면 설명, 다시 선택하면 포트폴리오 책장으로 이동합니다.";
  updateHudBriefing(null);
  setHudExpanded(true);
  document.querySelector(".selected-card")?.classList.remove("core-active");
  bodies.forEach((item) => {
    if (!item.mesh?.material) return;
    item.mesh.material.emissiveIntensity = item.isCore ? 0.48 : 0.16;
    item.group.scale.setScalar(1);
    item.label.material.opacity = 0.74;
  });
  renderSystemList();
}

function activateCore(body) {
  if (!body?.isCore) return;
  if (selectedBody?.id === body.id && activeCoreId === body.id) {
    openPortfolioShelf(body);
    return;
  }
  activeCoreId = body.id;
  updateSelection(body);
  focusOn(body.group.getWorldPosition(new THREE.Vector3()), 22);
}

function renderSystemList() {
  const visibleBodies = bodies;
  objectCount.textContent = `${visibleBodies.length}개 스택`;
  systemList.innerHTML = "";

  systems.forEach((system) => {
    const systemBodies = visibleBodies.filter((body) => body.id === system.id || body.id.startsWith(`${system.id}-`));
    const planets = systemBodies.filter((body) => body.id !== system.id);
    const isActiveSystem = selectedBody?.id === system.id || selectedBody?.id?.startsWith(`${system.id}-`);
    const button = document.createElement("button");
    button.className = "system-button";
    button.type = "button";
    button.dataset.systemId = system.id;
    button.classList.toggle("active", Boolean(isActiveSystem));
    button.classList.toggle("core-active", Boolean(activeCoreId === system.id));
    button.setAttribute("aria-pressed", isActiveSystem ? "true" : "false");
    button.title = isActiveSystem ? `${system.name} 책장 열기` : `${system.name} 설명 보기`;
    button.innerHTML = `
      <span class="system-dot" style="color:#${new THREE.Color(system.color).getHexString()};background:currentColor"></span>
      <span><strong>${system.name}</strong><span>${system.type}</span></span>
      <em>${systemBodies.length}</em>
    `;
    button.addEventListener("click", () => {
      const body = bodies.find((item) => item.id === system.id);
      if (body) {
        activateCore(body);
      }
    });
    systemList.appendChild(button);

    if (isActiveSystem && planets.length) {
      const planetList = document.createElement("div");
      planetList.className = "planet-list";
      planets.forEach((planet) => {
        const planetButton = document.createElement("button");
        planetButton.className = "planet-button";
        planetButton.type = "button";
        planetButton.dataset.bodyId = planet.id;
        planetButton.classList.toggle("active", Boolean(selectedBody?.id === planet.id));
        planetButton.setAttribute("aria-pressed", selectedBody?.id === planet.id ? "true" : "false");
        planetButton.title = selectedBody?.id === planet.id ? `${planet.name} 책장 열기` : `${planet.name} 설명 보기`;
        planetButton.innerHTML = `
          <span class="planet-dot" style="color:#${new THREE.Color(planet.color).getHexString()};background:currentColor"></span>
          <span><strong>${planet.name}</strong><span>${planet.type}</span></span>
        `;
        planetButton.addEventListener("click", () => {
          if (selectedBody?.id === planet.id) {
            openPortfolioShelf(planet);
            return;
          }
          updateSelection(planet);
          focusOn(planet.parentGroup.getWorldPosition(new THREE.Vector3()), 22);
        });
        planetList.appendChild(planetButton);
      });
      systemList.appendChild(planetList);
    }
  });

  window.requestAnimationFrame(() => {
    if (!selectedBody) return;
    const activeItem = systemList.querySelector(".system-button.active, .planet-button.active");
    const block = selectedBody.isCore ? "start" : "nearest";
    activeItem?.scrollIntoView({ block, behavior: "auto" });
  });
}

function updatePointer(event) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

function pickBody(event) {
  updatePointer(event);
  raycaster.setFromCamera(pointer, camera);
  const meshes = bodies.flatMap((body) => [body.hitMesh, body.mesh]).filter(Boolean);
  const hits = raycaster.intersectObjects(meshes, false);
  return hits.find((hit) => hit.object.userData.pickable && hit.object.userData.body)?.object.userData.body || null;
}

function focusOn(worldPosition, zoom = 22) {
  targetCenter.set(worldPosition.x, 0, worldPosition.z);
  targetRotation.x = 0;
  targetRotation.y = 0;
  targetZoom = zoom;
}

function getBodyFamily(body) {
  if (!body) return bodies.filter((item) => item.id !== "nexus");
  if (body.id === "nexus") return bodies;
  if (body.isCore) {
    return bodies.filter((item) => item.id === body.id || item.id.startsWith(`${body.id}-`));
  }
  return [body];
}

function makeBookData(body) {
  const family = getBodyFamily(body);
  return family.map((item, index) => {
    const preset = projectPresets[item.name] || {};
    return {
      title: preset.title || (item.isCore ? `${item.name} Index` : `${item.name} Portfolio`),
      tech: item.name,
      meta: item.isCore ? item.type : item.type.replace(" Orbit", ""),
      color: `#${new THREE.Color(item.color).getHexString()}`,
      description: item.description,
      outcome: preset.outcome || getPortfolioOutcome(item),
      mission: preset.mission || getPortfolioMission(item),
      build: preset.build || getPortfolioBuild(item),
      stack: preset.stack || getPortfolioStack(item),
      level: preset.level || getPortfolioLevel(item),
      proof: preset.proof || getPortfolioProof(item),
      tags: preset.tags || getPortfolioTags(item),
      sourceFile: preset.sourceFile || "",
      sourceLanguage: preset.sourceLanguage || "",
      code: String(index + 1).padStart(2, "0"),
    };
  });
}

async function loadSourceCode(book) {
  sourceCodeRequestId += 1;
  const requestId = sourceCodeRequestId;
  if (!book?.sourceFile) return "";

  try {
    if (!sourceCodeCache.has(book.sourceFile)) {
      const response = await fetch(book.sourceFile);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      sourceCodeCache.set(book.sourceFile, await response.text());
    }
    if (requestId !== sourceCodeRequestId) return "";
    return sourceCodeCache.get(book.sourceFile);
  } catch (error) {
    if (requestId !== sourceCodeRequestId) return "";
    return `// Source file could not be loaded.\n// ${book.sourceFile}`;
  }
}

function getSourceOutput(book) {
  if (book.tech === "C") return "Hello World!";
  return "Ready";
}

async function openCodeReader(book) {
  if (!book?.sourceFile || !codeReaderView || !codeReaderCode) return;
  stopShelfGlide();
  portfolioShell.classList.add("code-reader-mode");
  codeReaderView.hidden = false;
  portfolioView.scrollTop = 0;
  codeReaderView.scrollTop = 0;
  codeReaderTitle.textContent = book.title;
  codeReaderSummary.textContent = `${book.tech} 책을 펼쳐 ${book.sourceFile.split("/").pop()} 코드를 확인합니다.`;
  codeReaderFile.textContent = book.sourceFile.split("/").pop();
  codeReaderCode.dataset.language = book.sourceLanguage || "text";
  codeReaderCode.textContent = "Loading source...";
  codeReaderOutput.textContent = getSourceOutput(book);

  const code = await loadSourceCode(book);
  codeReaderCode.textContent = code;
}

function closeCodeReader() {
  portfolioShell.classList.remove("code-reader-mode");
  if (codeReaderView) codeReaderView.hidden = true;
}

function getPortfolioOutcome(item) {
  if (item.id === "nexus") return "전체 기술 스택을 한 화면에서 탐색하는 갤럭시 포트폴리오";
  if (item.isCore) return `${item.name} 관련 프로젝트를 책장처럼 탐색하는 기술 섹션`;
  if (item.name === "React.js") return "재사용 가능한 컴포넌트와 상태 흐름이 있는 UI";
  if (item.name === "TypeScript") return "타입 기반으로 안정적인 프론트엔드 구조";
  if (item.name === "Three.js") return "3D 장면, 카메라, 포인터 선택이 결합된 인터랙션";
  if (item.name === "Canvas") return "드로잉, 모션, 가벼운 게임형 화면";
  if (item.name === "Python") return "자동화 스크립트와 데이터 처리 흐름";
  if (item.name === "Docker") return "재현 가능한 실행 환경과 배포 준비";
  if (item.name === "Figma") return "컴포넌트 중심의 화면 설계와 프로토타입";
  return `${item.name} 기반의 기능형 프로젝트 결과물`;
}

function getPortfolioMission(item) {
  if (item.id === "nexus") return "전체 프로젝트를 기술 계열별로 탐색 가능한 인터랙티브 포트폴리오로 묶기";
  if (item.isCore) return `${item.name} 계열의 프로젝트를 하나의 맥락으로 정리하기`;
  if (item.name === "React.js") return "컴포넌트 기반 UI를 빠르게 조립하고 재사용 가능한 화면으로 만들기";
  if (item.name === "Three.js") return "3D 장면과 포인터 인터랙션으로 기억에 남는 경험 만들기";
  if (item.name === "Canvas") return "픽셀 기반 드로잉과 애니메이션으로 가벼운 인터랙션 구현하기";
  if (item.name === "Python") return "자동화와 데이터 흐름을 정리해 반복 작업을 줄이기";
  return `${item.name} 역량을 실제 화면과 기능으로 증명하기`;
}

function getPortfolioBuild(item) {
  if (item.isCore) return "계열 인덱스, 관련 기술 책장, 프로젝트 탐색 흐름";
  if (item.name.includes("SQL") || item.name === "MongoDB") return "스키마 설계, 조회 흐름, 데이터 모델링";
  if (item.name.includes("CSS") || item.name === "Tailwind") return "반응형 레이아웃, 상태별 스타일, 마이크로 인터랙션";
  if (item.name === "Docker" || item.name === "GitHub Actions") return "빌드 자동화, 배포 파이프라인, 운영 기준";
  if (item.name === "Figma") return "화면 구조, 컴포넌트 규칙, 프로토타입";
  return "핵심 기능, 사용 흐름, 유지보수 가능한 구조";
}

function getPortfolioStack(item) {
  if (item.isCore) return `${item.name}, UI System, Portfolio Data`;
  if (item.type.includes("JS Ecosystem")) return `${item.name}, Vite, Browser APIs`;
  if (item.type.includes("Web Platform")) return `${item.name}, DOM, Responsive UI`;
  if (item.type.includes("Data Systems")) return `${item.name}, API, Query Design`;
  if (item.type.includes("Backend")) return `${item.name}, Auth, Service Layer`;
  if (item.type.includes("DevOps")) return `${item.name}, CI/CD, Runtime`;
  if (item.type.includes("Design")) return `${item.name}, UX, Design Tokens`;
  return `${item.name}, Project Logic, Interaction`;
}

function getPortfolioTags(item) {
  if (item.isCore) return ["Index", "System", "Portfolio Map"];
  if (item.type.includes("JS Ecosystem")) return ["UI", "Runtime", "Interaction"];
  if (item.type.includes("Web Platform")) return ["Browser", "Layout", "Motion"];
  if (item.type.includes("Data Systems")) return ["Data", "Query", "Model"];
  if (item.type.includes("Backend")) return ["API", "Auth", "Service"];
  if (item.type.includes("DevOps")) return ["Deploy", "Automation", "Ops"];
  if (item.type.includes("Mobile")) return ["Device", "Responsive", "Touch"];
  if (item.type.includes("AI")) return ["Model", "Analysis", "Tooling"];
  if (item.type.includes("Design")) return ["UX", "Prototype", "System"];
  return ["Project", "Logic", "Build"];
}

function getPortfolioLevel(item) {
  if (item.id === "nexus") return "System Design";
  if (item.isCore) return "Portfolio Index";
  if (["React.js", "JavaScript", "TypeScript", "HTML", "CSS", "Three.js"].includes(item.name)) return "Primary";
  if (["Python", "SQL", "Node.js", "Express", "Docker", "GitHub Actions"].includes(item.name)) return "Applied";
  return "Explored";
}

function getPortfolioProof(item) {
  if (item.id === "nexus") return "Galaxy navigation, bookshelf, responsive UI";
  if (item.isCore) return "System selection, orbit grouping, project shelf";
  if (item.name === "Three.js") return "3D galaxy, camera focus, raycast selection";
  if (item.name === "React.js") return "Component thinking, state-driven UI patterns";
  if (item.name === "CSS") return "Responsive layout, glass panels, motion states";
  if (item.name === "JavaScript") return "Event handling, animation loop, data rendering";
  if (item.name === "Python") return "Automation-ready data and scripting flow";
  return "Focused portfolio card and stack narrative";
}

function wrapIndex(value, total) {
  return ((value % total) + total) % total;
}

function focusBook(index) {
  const total = shelfBooks.length;
  if (!total) return;
  stopShelfGlide();
  const currentIndex = wrapIndex(activeBookStep, total);
  let delta = index - currentIndex;
  if (delta > total / 2) delta -= total;
  if (delta < total / -2) delta += total;
  activeBookStep += delta;
  updateDial();
}

function moveDial(delta) {
  if (shelfBooks.length <= 1) return;
  stopShelfGlide();
  activeBookStep += delta;
  updateDial();
}

function stopShelfGlide() {
  if (shelfGlideTimer) {
    window.clearTimeout(shelfGlideTimer);
    shelfGlideTimer = null;
  }
  bookRing.classList.remove("fast-glide");
  bookRing.style.removeProperty("--book-move-ms");
  suppressShelfClick = false;
}

function glideShelf(direction, steps, interval) {
  stopShelfGlide();
  if (shelfBooks.length <= 1 || !direction || !steps) return;
  let remaining = steps;
  const moveMs = Math.max(240, Math.min(360, interval));
  const tickGap = Math.max(220, moveMs * 0.88);
  bookRing.style.setProperty("--book-move-ms", `${moveMs}ms`);
  bookRing.classList.add("fast-glide");
  suppressShelfClick = true;

  const tick = () => {
    activeBookStep += direction;
    updateDial();
    remaining -= 1;
    if (remaining > 0) {
      shelfGlideTimer = window.setTimeout(tick, tickGap);
      return;
    }
    shelfGlideTimer = window.setTimeout(() => {
      shelfGlideTimer = null;
      bookRing.classList.remove("fast-glide");
      bookRing.style.removeProperty("--book-move-ms");
      suppressShelfClick = false;
    }, moveMs);
  };

  tick();
}

function updateDial() {
  if (!shelfBooks.length) return;
  const total = shelfBooks.length;
  activeBookIndex = wrapIndex(activeBookStep, total);
  const book = shelfBooks[activeBookIndex];
  const hasMultipleBooks = total > 1;
  dialPrevButton.disabled = !hasMultipleBooks;
  dialNextButton.disabled = !hasMultipleBooks;
  dialPrevButton.title = hasMultipleBooks ? "이전 포트폴리오 (←)" : "이전 책 없음";
  dialNextButton.title = hasMultipleBooks ? "다음 포트폴리오 (→)" : "다음 책 없음";
  dialIndex.textContent = book.code;
  dialTitle.textContent = book.title;
  dialMeta.textContent = book.meta;
  bookDetailKicker.textContent = book.meta;
  bookDetailTitle.textContent = book.title;
  bookDetailDescription.textContent = book.description;
  bookDetailTags.innerHTML = book.tags.map((tag) => `<span>${tag}</span>`).join("");
  bookDetailOutcome.textContent = book.outcome;
  bookDetailMission.textContent = book.mission;
  bookDetailBuild.textContent = book.build;
  bookDetailStack.textContent = book.stack;
  bookDetailLevel.textContent = book.level;
  bookDetailProof.textContent = book.proof;
  if (shelfFocusName) shelfFocusName.textContent = book.tech;
  if (shelfFocusMeta) {
    shelfFocusMeta.textContent = book.sourceFile
      ? `${book.title} 책을 클릭하면 코드 리더로 열립니다. ${book.meta} 포트폴리오 흐름도 오른쪽에서 확인하세요.`
      : `${book.title} 책을 보고 있습니다. ${book.meta} 포트폴리오 흐름을 오른쪽 상세 패널에서 확인하세요.`;
  }
  if (shelfActivePosition) {
    shelfActivePosition.textContent = `${book.code} / ${String(total).padStart(2, "0")}`;
  }
  if (shelfNextBook) {
    const nextBook = shelfBooks[(activeBookIndex + 1) % total];
    shelfNextBook.textContent = hasMultipleBooks ? nextBook.tech : "없음";
  }
  if (shelfControlHint) {
    shelfControlHint.textContent = book.sourceFile ? "클릭해서 열기" : "스와이프 / 다이얼";
  }
  portfolioView.style.setProperty("--shelf-progress", (activeBookIndex + 1) / total);
  bookRing.style.setProperty("--active-index", activeBookIndex);
  bookRing.style.setProperty("--dial-turn", activeBookIndex);
  portfolioView.style.setProperty("--dial-turn", activeBookIndex);
  portfolioView.style.setProperty("--active-book-color", book.color);
  bookRing.querySelectorAll(".portfolio-book").forEach((element, index) => {
    const half = Math.floor(total / 2);
    const slot = index - activeBookStep;
    const rawDisplaySlot = wrapIndex(slot, total);
    const displaySlot = rawDisplaySlot > half ? rawDisplaySlot - total : rawDisplaySlot;
    const distance = Math.abs(displaySlot);

    element.style.setProperty("--slot", displaySlot);
    element.style.setProperty("--distance", distance);
    element.style.setProperty("--z", total - Math.abs(displaySlot));
    element.classList.toggle("active", index === activeBookIndex);
    element.classList.toggle("shelf-near", distance <= 1);
    element.classList.toggle("shelf-adjacent", distance === 1);
    element.classList.toggle("shelf-peek", distance === 2);
    element.classList.toggle("shelf-hidden", distance > 2);
    element.tabIndex = distance <= 1 ? 0 : -1;
    element.setAttribute("aria-hidden", distance > 2 ? "true" : "false");
    element.setAttribute("aria-current", index === activeBookIndex ? "true" : "false");
  });
  shelfProgress.querySelectorAll("button").forEach((button, index) => {
    button.classList.toggle("active", index === activeBookIndex);
    button.setAttribute("aria-current", index === activeBookIndex ? "true" : "false");
  });
  const progressCount = shelfProgress.querySelector("[data-progress-count]");
  if (progressCount) {
    progressCount.textContent = `${book.code} / ${String(total).padStart(2, "0")}`;
    progressCount.classList.toggle("source-ready", Boolean(book.sourceFile));
    progressCount.title = book.sourceFile ? `${book.title} - 코드 책` : "";
  }
}

function renderBooks() {
  bookRing.innerHTML = "";
  const total = Math.max(shelfBooks.length, 1);
  bookRing.style.setProperty("--book-count", total);
  bookRing.classList.remove("dense", "compact");

  shelfBooks.forEach((book, index) => {
    const bookButton = document.createElement("button");
    bookButton.className = "portfolio-book";
    bookButton.type = "button";
    bookButton.dataset.tech = book.tech;
    bookButton.classList.toggle("source-ready", Boolean(book.sourceFile));
    bookButton.setAttribute("aria-label", book.sourceFile ? `${book.tech} 코드 리더 열기` : `${book.tech} 책 선택`);
    bookButton.style.setProperty("--i", index);
    bookButton.style.setProperty("--book-color", book.color);
    bookButton.innerHTML = `
      <span>${book.code}</span>
      <strong>${book.tech}</strong>
      <em>${book.meta}</em>
      ${book.sourceFile ? "<small>Open</small>" : ""}
    `;
    bookButton.addEventListener("pointerdown", (event) => {
      event.stopPropagation();
    });
    bookButton.addEventListener("click", () => {
      if (suppressShelfClick) return;
      focusBook(index);
      if (book.sourceFile) {
        openCodeReader(book);
      }
    });
    bookRing.appendChild(bookButton);
  });

  shelfProgress.innerHTML = "";
  if (shelfBookCount) shelfBookCount.textContent = String(shelfBooks.length).padStart(2, "0");
  shelfProgress.classList.toggle("compact-count", shelfBooks.length <= 1 || shelfBooks.length > 24);
  if (shelfBooks.length <= 1 || shelfBooks.length > 24) {
    const progressCount = document.createElement("span");
    progressCount.dataset.progressCount = "true";
    shelfProgress.appendChild(progressCount);
  } else {
    shelfBooks.forEach((book, index) => {
      const progressButton = document.createElement("button");
      progressButton.type = "button";
      progressButton.classList.toggle("source-ready", Boolean(book.sourceFile));
      progressButton.setAttribute("aria-label", `${book.title}로 이동`);
      progressButton.title = book.sourceFile ? `${book.title} - 코드 책` : `${book.title}로 이동`;
      progressButton.addEventListener("click", () => focusBook(index));
      shelfProgress.appendChild(progressButton);
    });
  }

  updateDial();
}

function openPortfolioShelf(body) {
  shelfBooks = makeBookData(body);
  activeBookIndex = 0;
  activeBookStep = 0;
  const isOverviewShelf = !body;
  const isNexusShelf = body?.id === "nexus";
  const isFamilyShelf = body?.isCore;
  shelfKicker.textContent = isOverviewShelf || isNexusShelf ? "전체 포트폴리오" : isFamilyShelf ? "항성계 책장" : "단일 포트폴리오";
  shelfTitle.textContent = isOverviewShelf || isNexusShelf ? "Nexus 포트폴리오 책장" : `${body.name} 포트폴리오 책장`;
  shelfSummary.textContent = isOverviewShelf || isNexusShelf
    ? "모든 기술 계열의 포트폴리오 책이 수평 책장에 정리되어 있습니다. 스와이프하거나 다이얼로 넘겨보세요."
    : isFamilyShelf
      ? `${body.name} 기술 포트폴리오를 책처럼 스와이프하며 둘러봅니다.`
      : `${body.name}에 해당하는 포트폴리오 한 권을 집중해서 보여줍니다.`;
  renderBooks();
  portfolioShell.classList.add("shelf-mode");
  setGalaxyChromeInert(true);
  setPortfolioViewInert(false);
  focusActiveBook();
  if (window.lucide) window.lucide.createIcons();
}

function closePortfolioShelf() {
  closeCodeReader();
  portfolioShell.classList.remove("shelf-mode");
  setGalaxyChromeInert(false);
  setPortfolioViewInert(true);
  requestAnimationFrame(() => {
    const activeItem = systemList.querySelector(".system-button.active, .planet-button.active");
    (activeItem || focusOverviewButton).focus({ preventScroll: true });
  });
}

function resetGalaxy() {
  targetRotation = { x: 0, y: 0 };
  targetCenter.set(0, 0, 5);
  targetZoom = 78;
  activeCoreId = null;
  showOverview();
  closePortfolioShelf();
}

function animate(time = 0) {
  requestAnimationFrame(animate);
  if (portfolioShell.classList.contains("shelf-mode")) return;
  const delta = 0.016;

  bodies.forEach((body) => {
    body.mesh.rotation.y += body.spinSpeed;
    body.mesh.rotation.x += body.spinSpeed * 0.24;
    if (body.orbitRadius) {
      body.angle += body.orbitSpeed;
      body.group.position.x = Math.cos(body.angle) * body.orbitRadius;
      body.group.position.z = Math.sin(body.angle) * body.orbitRadius;
      body.group.position.y = 0;
    }
    if (body.solar && body.corona) {
      const pulse = 1.02 + Math.sin(time * 0.0018) * 0.05;
      body.corona.scale.setScalar(pulse);
      body.corona.material.opacity = 0.13 + Math.sin(time * 0.0018) * 0.035;
    }
    body.label.lookAt(camera.position);
  });

  starField.rotation.y += 0.00035;

  currentRotation.x += (targetRotation.x - currentRotation.x) * 0.035;
  currentRotation.y += (targetRotation.y - currentRotation.y) * 0.035;
  currentZoom += (targetZoom - currentZoom) * 0.035;
  currentCenter.lerp(targetCenter, 0.035);
  galaxyRoot.rotation.x = currentRotation.x;
  galaxyRoot.rotation.y = currentRotation.y;
  camera.position.x = currentCenter.x;
  camera.position.y = currentZoom;
  camera.position.z = currentCenter.z + currentZoom * 0.08;
  camera.lookAt(currentCenter.x, 0, currentCenter.z);

  if (hoveredBody && hoveredBody !== selectedBody) {
    const pulse = 1 + Math.sin(time * 0.008) * 0.035;
    hoveredBody.group.scale.setScalar(pulse);
  }

  renderer.render(scene, camera);
}

canvas.addEventListener("pointerdown", (event) => {
  isDragging = true;
  didDrag = false;
  pointerDownBody = pickBody(event);
  lastPointer = { x: event.clientX, y: event.clientY };
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", (event) => {
  const dx = event.clientX - lastPointer.x;
  const dy = event.clientY - lastPointer.y;
  if (isDragging) {
    if (Math.abs(dx) + Math.abs(dy) > CLICK_DRAG_THRESHOLD) didDrag = true;
    targetRotation.y += dx * 0.006;
    targetRotation.x += dy * 0.004;
    targetRotation.x = Math.max(-1.05, Math.min(0.45, targetRotation.x));
    lastPointer = { x: event.clientX, y: event.clientY };
    return;
  }

  const body = pickBody(event);
  if (hoveredBody && hoveredBody !== body && hoveredBody !== selectedBody) {
    hoveredBody.group.scale.copy(hoveredBody.originalScale);
  }
  hoveredBody = body;
});

canvas.addEventListener("pointerup", (event) => {
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  isDragging = false;
  if (didDrag) {
    pointerDownBody = null;
    return;
  }
  const body = pickBody(event) || pointerDownBody;
  pointerDownBody = null;
  if (body) {
    if (body.isCore) {
      activateCore(body);
      return;
    }
    if (selectedBody?.id === body.id) {
      openPortfolioShelf(body);
      return;
    }
    updateSelection(body);
    focusOn(body.parentGroup.getWorldPosition(new THREE.Vector3()), 22);
  }
});

canvas.addEventListener("wheel", (event) => {
  event.preventDefault();
  targetZoom = Math.max(14, Math.min(122, targetZoom + event.deltaY * 0.04));
}, { passive: false });

window.addEventListener("resize", resize);
focusOverviewButton.addEventListener("click", () => {
  activeCoreId = null;
  targetRotation = { x: 0, y: 0 };
  targetCenter.set(0, 0, 5);
  targetZoom = 78;
  showOverview();
  closePortfolioShelf();
});
backToGalaxyButton.addEventListener("click", resetGalaxy);
backToShelfButton.addEventListener("click", closeCodeReader);
dialPrevButton.addEventListener("click", () => {
  moveDial(-1);
});
dialNextButton.addEventListener("click", () => {
  moveDial(1);
});

function isShelfSwipeStart(event) {
  if (!shelfBooks.length || event.target.closest(".shelf-dial, .portfolio-book")) return false;
  const rect = horizontalShelf.getBoundingClientRect();
  const y = event.clientY - rect.top;
  const minY = Math.max(82, rect.height * 0.18);
  const maxY = Math.min(rect.height - 142, rect.height * 0.72);
  return y >= minY && y <= maxY;
}

horizontalShelf.addEventListener("pointerdown", (event) => {
  if (!isShelfSwipeStart(event)) return;
  stopShelfGlide();
  const now = performance.now();
  shelfSwipe = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    lastX: event.clientX,
    lastTime: now,
    velocityX: 0,
    swiping: false,
  };
  horizontalShelf.setPointerCapture(event.pointerId);
});

horizontalShelf.addEventListener("pointermove", (event) => {
  if (!shelfSwipe || shelfSwipe.pointerId !== event.pointerId) return;
  const dx = event.clientX - shelfSwipe.startX;
  const dy = event.clientY - shelfSwipe.startY;
  const now = performance.now();
  const dt = Math.max(16, now - shelfSwipe.lastTime);
  shelfSwipe.velocityX = (event.clientX - shelfSwipe.lastX) / dt;
  shelfSwipe.lastX = event.clientX;
  shelfSwipe.lastTime = now;
  if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.15) {
    shelfSwipe.swiping = true;
    horizontalShelf.classList.add("swiping");
    event.preventDefault();
  }
});

horizontalShelf.addEventListener("pointerup", (event) => {
  if (!shelfSwipe || shelfSwipe.pointerId !== event.pointerId) return;
  if (horizontalShelf.hasPointerCapture(event.pointerId)) {
    horizontalShelf.releasePointerCapture(event.pointerId);
  }

  const dx = event.clientX - shelfSwipe.startX;
  const speed = Math.abs(shelfSwipe.velocityX);
  const didSwipe = shelfSwipe.swiping && Math.abs(dx) > 44;
  horizontalShelf.classList.remove("swiping");
  shelfSwipe = null;

  if (!didSwipe) return;
  const distanceSteps = Math.floor(Math.abs(dx) / 92);
  const speedSteps = Math.floor(speed * 2.6);
  const maxSteps = Math.max(1, Math.min(12, shelfBooks.length - 1));
  const steps = Math.max(1, Math.min(maxSteps, distanceSteps + speedSteps));
  const interval = 360 - Math.min(95, speed * 28);
  glideShelf(dx < 0 ? 1 : -1, steps, interval);
});

horizontalShelf.addEventListener("pointercancel", (event) => {
  if (shelfSwipe && horizontalShelf.hasPointerCapture(event.pointerId)) {
    horizontalShelf.releasePointerCapture(event.pointerId);
  }
  shelfSwipe = null;
  horizontalShelf.classList.remove("swiping");
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && portfolioShell.classList.contains("code-reader-mode")) {
    closeCodeReader();
    return;
  }
  if (portfolioShell.classList.contains("code-reader-mode")) return;
  if (event.key === "Escape" && portfolioShell.classList.contains("shelf-mode")) {
    closePortfolioShelf();
  }
  if (!portfolioShell.classList.contains("shelf-mode")) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveDial(-1);
    focusActiveBook();
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    moveDial(1);
    focusActiveBook();
  }
  if (event.key === "PageUp") {
    event.preventDefault();
    moveDial(-5);
    focusActiveBook();
  }
  if (event.key === "PageDown") {
    event.preventDefault();
    moveDial(5);
    focusActiveBook();
  }
  if (event.key === "Home") {
    event.preventDefault();
    focusBook(0);
    focusActiveBook();
  }
  if (event.key === "End") {
    event.preventDefault();
    focusBook(shelfBooks.length - 1);
    focusActiveBook();
  }
});

toggleHudButton.addEventListener("click", () => {
  setHudExpanded(hudPanel.classList.contains("collapsed"));
});

if (window.lucide) {
  window.lucide.createIcons();
}

initScene();
