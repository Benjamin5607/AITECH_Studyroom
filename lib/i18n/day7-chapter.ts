import type { Locale } from "@/lib/locale";

export type Day7Chapter = {
  eyebrow: string;
  title: string;
  lede: string;
  cards: [string, string][];
  sdlcTitle: string;
  sdlcBody: string;
  sdlcHead: string[];
  sdlcRows: [string, string, string][];
  conceptTitle: string;
  concepts: [string, string, string][];
  cautionTitle: string;
  cautions: [string, string][];
  examTitle: string;
  exam: string;
  quizTitle: string;
  quizBody: string;
  cardsTitle: string;
};

const ko: Day7Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 7 · 12/17",
  title: "SDLC에서 AI로 기획·뼈대·테스트",
  lede:
    "Domain 5 AI for Code & Workflow Optimization(20%)의 첫 시간입니다. 레고 성을 짓는 다섯 단계와, 시제품·뼈대·가짜 데이터, 그리고 맹신하지 말 것을 정리합니다.",
  cards: [
    ["오늘 비중", "Dev & Workflow 20%"],
    ["순서", "SDLC 5단계"],
    ["주의", "실행 ≠ 안전"],
  ],
  sdlcTitle: "SDLC = 레고 성을 짓는 순서",
  sdlcBody: "무작정 코딩하지 않습니다. 시험은 각 단계에 AI가 무엇을 돕는지 짝짓습니다.",
  sdlcHead: ["단계", "레고 비유", "AI가 돕는 일"],
  sdlcRows: [
    ["1. 기획 Plan", "방 3개짜리 성, 설계도", "회의록으로 요구사항 명세서와 사용자 스토리"],
    ["2. 설계 Design", "찰흙 미니어처", "빠른 프로토타이핑으로 화면 초안과 동작 예시"],
    ["3. 구현 Build", "진짜 블록 조립", "코드 스캐폴딩, 반복 코드, 리팩토링"],
    ["4. 테스트 Test", "성이 안 무너지는지 흔들기", "단위 테스트, 개인정보 없는 합성 데이터"],
    ["5. 유지보수 Maintain", "설명서와 고장 수리", "주석·문서 초안, 에러 원인 찾기"],
  ],
  conceptTitle: "단어가 보이면 정답인 3개념",
  concepts: [
    [
      "빠른 프로토타이핑",
      "10분 시제품",
      "장애 접수 화면을 몇 분 만에 눌러보게 만들어, 잘못된 방향을 초기에 고칩니다.",
    ],
    [
      "코드 스캐폴딩",
      "철골 먼저",
      "폴더, 설정, 로그인 틀 같은 보일러플레이트를 세워 핵심 로직에 시간을 씁니다.",
    ],
    [
      "합성 테스트 데이터",
      "가짜 연습 데이터",
      "형식은 진짜와 같고 이름·주소·결제는 지어냅니다. 프라이버시를 지키며 테스트를 빠르게 합니다.",
    ],
  ],
  cautionTitle: "코드를 맡길 때 3가지",
  cautions: [
    ["보안 구멍", "실행돼도 SQL 인젝션이나 코드에 적힌 비밀번호가 숨어 있을 수 있습니다."],
    ["패키지 환각", "없는 라이브러리 이름을 import하라고 지어냅니다. 공식 패키지인지 확인합니다."],
    ["사람 리뷰", "AI는 조수입니다. 안전과 회사 규칙의 최종 승인은 개발자에게 있습니다."],
  ],
  examTitle: "오늘 시험에 남길 문장",
  exam: "기획은 스토리, 설계는 시제품, 구현은 뼈대, 테스트는 합성 데이터, 배포 전엔 사람 리뷰.",
  quizTitle: "오늘의 3학년 미니 퀴즈",
  quizBody: "Q1·Q2·Q3가 핵심입니다. 맞히면 카드로 한 번 더 복습하세요.",
  cardsTitle: "오늘 카드",
};

const en: Day7Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 7 · Dec 17",
  title: "SDLC help: plan, frame, and test with AI",
  lede:
    "First session of Domain 5 (20%). Five lego-castle stages, plus prototypes, scaffolding, synthetic data, and why a clean run is not approval.",
  cards: [
    ["Today's weight", "Dev & Workflow 20%"],
    ["Sequence", "Five SDLC stages"],
    ["Caution", "Runs ≠ safe"],
  ],
  sdlcTitle: "SDLC = the order for building the castle",
  sdlcBody: "You do not start by coding at random. The exam pairs each stage with what AI helps.",
  sdlcHead: ["Stage", "Lego metaphor", "What AI helps"],
  sdlcRows: [
    ["1. Plan", "Blueprint for a three-room castle", "Requirements and user stories from meeting notes"],
    ["2. Design", "A clay miniature", "Rapid prototyping of screens and flows"],
    ["3. Build", "Assemble the real blocks", "Scaffolding, boilerplate, refactoring"],
    ["4. Test", "Shake the castle", "Unit tests and synthetic data with no PII"],
    ["5. Maintain", "Instructions and repairs", "Docs, comments, and finding error causes"],
  ],
  conceptTitle: "Three phrases that are often the answer",
  concepts: [
    ["Rapid prototyping", "A ten-minute mock", "A tappable incident page so a wrong direction dies early."],
    ["Code scaffolding", "Steel frame first", "Folders, config, and login shell so people focus on the real logic."],
    ["Synthetic test data", "Fake practice rows", "Same shape as customers, invented names and payments. Private and fast."],
  ],
  cautionTitle: "Three cautions before you ship generated code",
  cautions: [
    ["Security holes", "It can run and still hide SQL injection or a password in the source."],
    ["Package hallucination", "It invents library names. Confirm the package exists."],
    ["Human review", "The model is a copilot. A developer approves safety and company rules."],
  ],
  examTitle: "Sentence to keep for the exam",
  exam: "Plan is stories, design is a prototype, build is a scaffold, test is synthetic data, and a person reviews before release.",
  quizTitle: "Today’s grade-3 mini quiz",
  quizBody: "Q1–Q3 are the core. Then review with cards.",
  cardsTitle: "Today’s cards",
};

export function day7Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
