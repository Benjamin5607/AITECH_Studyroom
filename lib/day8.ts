import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day1";

export const questions: Question[] = [
  {
    id: "split-work",
    prompt:
      "매일 10만 줄의 고정 형식 네트워크 로그에서 날짜·IP를 뽑고, 수상한 접속만 쉬운 영어 위험 보고서로 쓰려면 비용과 속도를 어떻게 최적화할까요?",
    choices: [
      "10만 줄을 대형 LLM에 통째로 넣어 추출과 보고서를 한 번에 시킨다.",
      "날짜·IP는 일반 코드(정규식/파서)로 뽑고, 이상 징후만 AI에게 넘겨 요약하게 한다.",
    ],
    answer: 1,
    why: "규칙으로 뽑는 일은 빠르고 싸다. 똑똑한 요약만 AI에 맡겨야 토큰 폭탄을 피한다.",
  },
  {
    id: "debug-pack",
    prompt: "파이썬 자동화 스크립트 에러를 AI에게 맡길 때, 가장 정확하고 안전한 정보는?",
    choices: [
      "에러가 나는 최소 코드, 정확한 스택 트레이스, 개인정보가 제거된 샘플, 파이썬 버전",
      "회사 운영 서버의 실제 API 키와 전체 고객 데이터베이스",
    ],
    answer: 0,
    why: "최소 재현·에러 원문·정제 샘플·버전 네 가지면 된다. 실제 키와 고객 DB를 붙이면 보안 사고다.",
  },
  {
    id: "regression",
    prompt:
      "10년 된 결제 코드를 AI로 리팩토링하려 하는데 자동화 테스트가 없습니다. 기존 기능이 망가지지 않게 가장 먼저 할 일은?",
    choices: [
      "코드를 먼저 다 고친 뒤 바로 고객 서버에 배포한다.",
      "기존 동작을 검증하는 회귀 테스트를 먼저 만들고 통과를 확인한 뒤 리팩토링한다.",
    ],
    answer: 1,
    why: "고치기 전에 지금 기능이 그대로인지 보는 회귀 테스트가 먼저다. 그다음 리팩토링한다.",
  },
  {
    id: "hardcode",
    prompt: "AI가 짠 코드에 API 키가 그대로 적혀 있으면?",
    choices: [
      "환경 변수나 시크릿 매니저에 옮긴다. 이미 노출됐으면 키를 폐기하고 재발급(Rotate)한다.",
      "주석으로 “비밀”이라고만 적고 저장소에 올린다.",
    ],
    answer: 0,
    why: "하드코딩은 열쇠를 코드에 붙이는 일이다. 금고에 두고, 유출됐으면 즉시 교체한다.",
  },
  {
    id: "schema",
    prompt: "AI가 짠 API 호출이 HTTP 400을 내는 흔한 이유와 확인 방법은?",
    choices: [
      "없거나 옛 필드명을 지어냈을 수 있으니 공식 문서와 샌드박스에서 스키마를 대조한다.",
      "400은 성공이므로 운영에 바로 넣는다.",
    ],
    answer: 0,
    why: "모델이 메뉴판에 없는 필드명을 지어낸다. 공식 문서와 샌드박스 스키마 검증이 황금 규칙이다.",
  },
  {
    id: "staging",
    prompt: "방화벽·서버 설정을 바꾸는 자동화(Ansible 등)를 실제 장비에 바로 적용하기 전에 할 일은?",
    choices: [
      "스테이징에서 모의 실행(Dry-run)을 하고, 동료 리뷰와 롤백을 준비한 뒤 배포한다.",
      "컨베이어 검사 없이 운영 장비에 즉시 적용한다.",
    ],
    answer: 0,
    why: "연습 무대 모의 실행, 보안 스캔, 사람 리뷰, 롤백이 CI/CD 검사대다.",
  },
];

export const cards: { front: string; back: string }[] = [
  { front: "API", back: "서로 다른 프로그램 사이의 웨이터. 보통 JSON 주문서를 들고 데이터를 가져온다." },
  { front: "API 3규칙", back: "공식 문서·스키마 검증, 키는 환경변수/시크릿 금고, 단순 추출은 코드·요약만 AI." },
  { front: "하드코딩 금지", back: "코드에 API 키를 적지 말 것. 유출되면 즉시 폐기하고 Rotate." },
  { front: "디버깅 증거 4", back: "최소 재현 코드, 스택 트레이스, PII 없는 샘플, 버전. 기밀·실키·실고객은 금지." },
  { front: "CI/CD", back: "코드를 올릴 때마다 조립·검사·출시하는 컨베이어. 테스트, 스캔, 스테이징, 사람 리뷰·롤백." },
  { front: "회귀 테스트", back: "리팩토링 전에 지금 기능이 그대로인지 확인하는 테스트를 먼저 만든다." },
  { front: "린트·SAST·시크릿 스캔", back: "문법, 해킹 약점, 실수로 적힌 API 키를 벨트 위에서 자동으로 잡는다." },
  { front: "Dry-run + 롤백", back: "운영 장비 전에 연습 무대에서 모의 실행. 문제면 예전 상태로 되돌릴 수 있어야 한다." },
];

const enQuestions: Question[] = [
  {
    id: "split-work",
    prompt:
      "Each day, 100,000 fixed-format network logs need dates and IPs extracted, then a plain-language risk note only for suspicious lines. Cheapest fast design?",
    choices: [
      "Send all 100,000 lines to a large LLM for extraction and the report in one prompt.",
      "Extract dates and IPs with ordinary code, and send only suspicious lines to the AI for the summary.",
    ],
    answer: 1,
    why: "Rule-based parsing is fast and cheap. Reserve the model for the smart summary.",
  },
  {
    id: "debug-pack",
    prompt: "You want AI help on a failing Python automation script. The accurate and safe package is:",
    choices: [
      "A minimal repro, the exact stack trace, a sample with PII removed, and the Python version.",
      "The production API key and the full customer database.",
    ],
    answer: 0,
    why: "Four clues: minimal code, error text, cleaned sample, version. Real keys and customer dumps are an incident.",
  },
  {
    id: "regression",
    prompt:
      "You will refactor a 10-year-old payment module with AI, and there are no automated tests. First step so current behavior does not break?",
    choices: [
      "Rewrite everything and deploy straight to the customer servers.",
      "Write regression tests for today’s behavior, see them pass, then refactor.",
    ],
    answer: 1,
    why: "Lock current behavior with regression tests before the rewrite.",
  },
  {
    id: "hardcode",
    prompt: "The generated code contains the API key in plain text. You should:",
    choices: [
      "Move it to an environment variable or secrets manager. If it already leaked, revoke and rotate it.",
      "Add a comment that says secret and commit it.",
    ],
    answer: 0,
    why: "Hardcoding hands over the key. Store it in a vault, and rotate it if it was exposed.",
  },
  {
    id: "schema",
    prompt: "An AI-written API call returns HTTP 400. A common cause and the check are:",
    choices: [
      "Invented or outdated field names. Compare with the official docs and validate the schema in a sandbox.",
      "400 means success, so ship it.",
    ],
    answer: 0,
    why: "Models invent menu items. Official docs plus a sandbox schema check are the rule.",
  },
  {
    id: "staging",
    prompt: "Before automation that changes firewalls or servers hits real gear, you should:",
    choices: [
      "Dry-run on staging, then peer-review and keep a rollback ready.",
      "Apply it to production with no conveyor checks.",
    ],
    answer: 0,
    why: "Staging dry-run, scans, human review, and rollback are the release gates.",
  },
];

const enCards: { front: string; back: string }[] = [
  { front: "API", back: "A waiter between programs. It usually carries a JSON order and brings data back." },
  { front: "Three API rules", back: "Check official docs and schema, keep keys in a vault, parse with code and summarize with AI." },
  { front: "No hardcoding", back: "Do not paste API keys into source. If one leaked, revoke and rotate it." },
  { front: "Four debug clues", back: "Minimal repro, stack trace, PII-free sample, version. No live keys or customer dumps." },
  { front: "CI/CD", back: "A conveyor that builds, checks, and ships. Tests, scans, staging, human review, rollback." },
  { front: "Regression tests", back: "Before refactoring, prove today’s behavior still passes." },
  { front: "Lint, SAST, secret scan", back: "The belt catches syntax slips, security holes, and keys left in code." },
  { front: "Dry-run + rollback", back: "Rehearse on staging. Be able to rewind if production misbehaves." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
