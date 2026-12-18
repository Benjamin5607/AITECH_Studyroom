import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day1";

export const questions: Question[] = [
  {
    id: "synthetic",
    prompt:
      "새 결제 시스템을 테스트하려면 고객 데이터 5,000건이 필요하지만 실제 개인정보(PII)는 쓸 수 없습니다. AI를 가장 안전하고 똑똑하게 쓰는 방법은?",
    choices: [
      "실제 고객 데이터를 무료 공개 챗봇에 넣어 테스트 코드를 짠다.",
      "AI로 구조는 같고 개인정보가 없는 합성 테스트 데이터(Synthetic Test Data)를 만든다.",
    ],
    answer: 1,
    why: "진짜 고객 정보를 테스트에 넣으면 유출이다. 모양만 같은 가짜 데이터가 보안과 속도를 같이 지킨다.",
  },
  {
    id: "scaffold",
    prompt: "새 프로젝트마다 반복되는 폴더, 기본 설정, API 뼈대를 AI가 빠르게 세워 주는 작업은?",
    choices: ["코드 스캐폴딩 (Code Scaffolding)", "집계 편향 (Aggregation Bias)"],
    answer: 0,
    why: "보일러플레이트 뼈대를 세우는 일이 코드 스캐폴딩이다. 집계 편향은 평균이 그룹 차이를 숨기는 통계 함정이다.",
  },
  {
    id: "review",
    prompt: "AI가 짠 파이썬 스크립트가 오류 없이 실행되었습니다. 회사 서비스에 바로 배포해도 될까요?",
    choices: [
      "오류 없이 실행되었으니 바로 배포해도 안전하다.",
      "안 된다. 보안 취약점이나 없는 패키지가 없는지 사람의 코드 리뷰와 보안 테스트를 거쳐야 한다.",
    ],
    answer: 1,
    why: "실행된다고 안전한 것은 아니다. SQL 인젝션, 하드코딩된 비밀, 가짜 패키지를 사람이 확인해야 한다.",
  },
  {
    id: "prototype",
    prompt: "몇 달짜리 완성 앱 전에, 몇 분 만에 눌러볼 수 있는 장애 접수 화면을 AI로 만드는 것은?",
    choices: ["빠른 프로토타이핑 (Rapid Prototyping)", "지식 컷오프"],
    answer: 0,
    why: "시제품을 빨리 보여 방향을 초기에 고치는 것이 빠른 프로토타이핑이다.",
  },
  {
    id: "fake-pkg",
    prompt: "AI가 세상에 없는 라이브러리 이름을 import하라고 하면?",
    choices: [
      "처음 보는 패키지는 공식 저장소에 진짜 있는지 확인한다.",
      "이름이 그럴듯하면 바로 설치한다.",
    ],
    answer: 0,
    why: "패키지 환각이다. 없는 이름을 지어내므로 공식 패키지인지 확인해야 한다.",
  },
  {
    id: "sdlc-test",
    prompt: "SDLC에서 단위 테스트 코드와 개인정보 없는 가짜 데이터를 AI가 주로 돕는 단계는?",
    choices: ["테스트 & 검증 (Test)", "요구사항만 쓰고 테스트는 생략"],
    answer: 0,
    why: "테스트 단계에서 단위 테스트와 합성 데이터를 맡긴다. 기획·설계·구현·문서화는 다른 단계다.",
  },
];

export const cards: { front: string; back: string }[] = [
  { front: "SDLC", back: "레고 성 순서: 기획 → 설계/프로토타입 → 구현 → 테스트 → 문서·유지보수." },
  { front: "기획에서 AI", back: "회의록으로 요구사항 명세서와 사용자 스토리(User Story)를 쓴다." },
  { front: "빠른 프로토타이핑", back: "몇 분 만에 눌러보는 시제품. 잘못된 방향을 초기에 고친다." },
  { front: "코드 스캐폴딩", back: "폴더·설정·로그인 틀 같은 보일러플레이트 뼈대를 AI가 먼저 세운다." },
  { front: "합성 테스트 데이터", back: "형식은 진짜와 같고 이름·주소·결제는 가짜. PII 없이 테스트." },
  { front: "문서화", back: "복잡한 코드의 주석과 설명서를 AI가 초안으로 쓴다. 유지보수 단계." },
  { front: "패키지 환각", back: "없는 라이브러리 이름을 지어낼 수 있다. 공식 패키지인지 확인." },
  { front: "맹신 금지", back: "실행돼도 보안 구멍·가짜 부품이 있을 수 있다. 최종 리뷰와 승인은 사람." },
];

const enQuestions: Question[] = [
  {
    id: "synthetic",
    prompt:
      "A new payment system needs 5,000 customer-like rows, but real PII cannot be used. Safest smart use of AI?",
    choices: [
      "Paste real customer data into a free public chatbot to write tests.",
      "Generate synthetic test data with the same shape and no personal information.",
    ],
    answer: 1,
    why: "Real customer data in a test or public bot is a leak. Fake-but-shaped rows protect privacy and speed.",
  },
  {
    id: "scaffold",
    prompt: "AI quickly creating the repeated folders, config, and API skeleton for a new project is:",
    choices: ["Code scaffolding", "Aggregation bias"],
    answer: 0,
    why: "Scaffolding raises the boilerplate frame. Aggregation bias is a statistics trap about averages.",
  },
  {
    id: "review",
    prompt: "An AI-written Python script runs with no error. Ship it to production now?",
    choices: [
      "Yes. A clean run means it is safe.",
      "No. A human code review and security test must look for holes and fake packages.",
    ],
    answer: 1,
    why: "Running is not safety. Injection flaws, hardcoded secrets, and invented packages still need a person.",
  },
  {
    id: "prototype",
    prompt: "Asking AI for a tappable incident-intake page in minutes, before a months-long build, is:",
    choices: ["Rapid prototyping", "Knowledge cutoff"],
    answer: 0,
    why: "A quick prototype lets the team see the idea and correct direction early.",
  },
  {
    id: "fake-pkg",
    prompt: "The model tells you to import a library name you have never seen. You should:",
    choices: [
      "Check that it is a real package in the official registry.",
      "Install it because the name sounds plausible.",
    ],
    answer: 0,
    why: "Package hallucination invents names. Confirm the package exists.",
  },
  {
    id: "sdlc-test",
    prompt: "In the SDLC, unit tests and privacy-free fake data mainly belong to:",
    choices: ["Test and verify", "Skip testing after writing requirements"],
    answer: 0,
    why: "The test stage is where AI helps write unit tests and synthetic data.",
  },
];

const enCards: { front: string; back: string }[] = [
  { front: "SDLC", back: "Lego-castle order: plan → design/prototype → build → test → docs and maintain." },
  { front: "AI in planning", back: "Turn meeting notes into requirements and user stories." },
  { front: "Rapid prototyping", back: "A tappable mock in minutes so a wrong direction dies early." },
  { front: "Code scaffolding", back: "AI raises the boilerplate frame: folders, config, login shell." },
  { front: "Synthetic test data", back: "Same shape as real rows, invented names and payments. Test without PII." },
  { front: "Documentation", back: "AI drafts comments and guides for hard code during maintenance." },
  { front: "Package hallucination", back: "The model may invent a library name. Confirm it exists." },
  { front: "No blind trust", back: "A clean run can still hide holes. A person reviews and approves." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
