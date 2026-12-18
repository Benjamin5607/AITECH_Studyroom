import type { Locale } from "@/lib/locale";

export type Day8Chapter = {
  eyebrow: string;
  title: string;
  lede: string;
  cards: [string, string][];
  apiTitle: string;
  apiBody: string;
  apiRules: [string, string][];
  debugTitle: string;
  debugBody: string;
  debugHead: string[];
  debugRows: [string, string, string][];
  leak: string;
  cicdTitle: string;
  cicdBody: string;
  gates: [string, string][];
  examTitle: string;
  exam: string;
  quizTitle: string;
  quizBody: string;
  cardsTitle: string;
};

const ko: Day8Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 8 · 12/18",
  title: "API, 디버깅 증거, CI/CD 검사대",
  lede:
    "Domain 5(20%)의 마지막 시간입니다. 웨이터에게 정확히 주문하고, 탐정에게 증거 네 가지를 주고, 출시 컨베이어의 검사대를 통과시킵니다.",
  cards: [
    ["오늘 비중", "Dev & Workflow 20%"],
    ["비용 규칙", "뽑기는 코드, 요약은 AI"],
    ["출시", "회귀 테스트 먼저"],
  ],
  apiTitle: "API = 식당 웨이터",
  apiBody: "서로 다른 프로그램이 JSON 주문서로 대화합니다. AI에게 연결 코드를 시킬 때 황금 규칙이 셋입니다.",
  apiRules: [
    ["공식 메뉴판과 스키마", "없는 필드명을 지어내 HTTP 400을 냅니다. 공식 문서와 샌드박스에서 형식을 먼저 검사합니다."],
    ["열쇠는 금고에", "코드에 API 키를 하드코딩하지 않습니다. 환경 변수나 시크릿 매니저에 둡니다."],
    ["단순 작업은 코드", "로그 10만 줄의 IP 추출은 정규식/파서, 수상한 줄의 위험 요약만 AI. 전부 넣으면 요금 폭탄입니다."],
  ],
  debugTitle: "디버깅 증거 4가지",
  debugBody: "“안 돌아가요, 고쳐 줘요”만으로는 찍기입니다. 탐정에게 증거를 줍니다.",
  debugHead: ["증거", "무엇을", "보안"],
  debugRows: [
    ["최소 재현 코드", "에러가 나는 그 부분만", "회사 기밀 로직은 빼기"],
    ["스택 트레이스", "빨간 에러 원문", "IP·계정명 가리기"],
    ["정제된 샘플", "고장 난 입력의 가짜 예시", "실제 고객 PII 금지"],
    ["환경 / 버전", "파이썬 3.11, 라이브러리 2.0", "—"],
  ],
  leak: "실수로 운영 API 키·고객 비밀번호·DB 접속 정보를 붙였다면 즉시 폐기하고 새로 발급(Rotate)합니다.",
  cicdTitle: "CI/CD 컨베이어 검사대",
  cicdBody: "코드를 올릴 때마다 조립·검사·출시하는 공장 벨트입니다. AI가 빨리 짜도 네 관문을 통과해야 합니다.",
  gates: [
    ["회귀 테스트 먼저", "레거시를 고치기 전에, 지금 기능이 그대로인지 확인하는 테스트를 만듭니다."],
    ["린트 · SAST · 시크릿 스캔", "문법, 해킹 약점, 코드에 적힌 열쇠를 X-ray처럼 자동으로 잡습니다."],
    ["스테이징 Dry-run", "방화벽·Ansible 같은 변경은 연습 무대에서 모의 실행합니다."],
    ["사람 리뷰와 롤백", "동료가 확인하고, 문제면 예전 상태로 되돌릴 수 있게 한 뒤 배포합니다."],
  ],
  examTitle: "오늘 시험에 남길 문장",
  exam: "추출은 코드, 요약은 AI, 키는 금고, 디버깅은 네 증거, 리팩토링 전에 회귀 테스트.",
  quizTitle: "오늘의 3학년 미니 퀴즈",
  quizBody: "Q1·Q2·Q3가 핵심입니다. 맞히면 카드로 한 번 더 복습하세요.",
  cardsTitle: "오늘 카드",
};

const en: Day8Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 8 · Dec 18",
  title: "APIs, debug evidence, and the CI/CD belt",
  lede:
    "Last session of Domain 5 (20%). Order precisely from the waiter, hand the detective four clues, and pass the release gates.",
  cards: [
    ["Today's weight", "Dev & Workflow 20%"],
    ["Cost rule", "Parse in code, summarize with AI"],
    ["Release", "Regression tests first"],
  ],
  apiTitle: "An API is the restaurant waiter",
  apiBody: "Two programs talk with a JSON order. Three rules when you ask AI to wire the call.",
  apiRules: [
    ["Official menu and schema", "Invented fields cause HTTP 400. Check the docs and a sandbox first."],
    ["Keys live in a vault", "Do not hardcode API keys. Use environment variables or a secrets manager."],
    ["Cheap work stays in code", "Regex extracts IPs from 100,000 lines. The model only summarizes the suspicious ones."],
  ],
  debugTitle: "Four clues for debugging",
  debugBody: "“It doesn’t run, fix it” makes the model guess. Bring evidence.",
  debugHead: ["Clue", "What to give", "Security"],
  debugRows: [
    ["Minimal repro", "Only the failing slice", "Leave secret logic out"],
    ["Stack trace", "The red error text", "Mask IPs and account names"],
    ["Clean sample", "A fake example of the bad input", "No real customer PII"],
    ["Runtime version", "Python 3.11, library 2.0", "—"],
  ],
  leak: "If a production key, customer password, or database string was pasted, revoke it and rotate a new one immediately.",
  cicdTitle: "CI/CD inspection belt",
  cicdBody: "Every push is assembled, checked, and shipped. Fast AI code still passes four gates.",
  gates: [
    ["Regression tests first", "Before refactoring legacy code, prove today’s behavior still works."],
    ["Lint, SAST, secret scan", "Catch syntax slips, security holes, and keys left in source."],
    ["Staging dry-run", "Firewall and Ansible changes rehearse before they touch real gear."],
    ["Peer review and rollback", "A teammate looks, and you can rewind if the release misbehaves."],
  ],
  examTitle: "Sentence to keep for the exam",
  exam: "Parse in code, summarize with AI, keys in a vault, four debug clues, regression tests before a refactor.",
  quizTitle: "Today’s grade-3 mini quiz",
  quizBody: "Q1–Q3 are the core. Then review with cards.",
  cardsTitle: "Today’s cards",
};

export function day8Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
