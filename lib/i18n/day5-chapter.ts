import type { Locale } from "@/lib/locale";

export type Day5Chapter = {
  eyebrow: string;
  title: string;
  lede: string;
  cards: [string, string][];
  biasTitle: string;
  biasBody: string;
  biasExample: string;
  biasFixes: [string, string][];
  hallTitle: string;
  hallPoints: [string, string][];
  hallFixes: string[];
  piiTitle: string;
  piiBody: string;
  piiDef: string;
  piiWhy: string;
  piiShields: [string, string][];
  govTitle: string;
  govBody: string;
  govHead: string[];
  govRows: [string, string, string][];
  trapTitle: string;
  trap: string;
  examTitle: string;
  exam: string;
  quizTitle: string;
  quizBody: string;
  cardsTitle: string;
};

const ko: Day5Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 5 · 12/15",
  title: "편향, 환각, 프라이버시, 거버넌스",
  lede:
    "Domain 3 Ethics & Security(15%)의 마지막 시간입니다. 편식한 AI, 아는 척, 공개 챗봇에 올린 고객 정보, 그리고 책임은 사람에게 있다는 네 기둥을 정리합니다.",
  cards: [
    ["오늘 비중", "Ethics & Security 15%"],
    ["사고 단골", "공개 챗봇에 PII"],
    ["책임", "AI가 아니라 사람·조직"],
  ],
  biasTitle: "편향 = 편식한 AI는 차별한다",
  biasBody: "AI는 성격을 만들지 않고 사람이 준 교과서를 그대로 배웁니다. 교과서가 한쪽으로 치우치면 결정도 불공평해집니다.",
  biasExample:
    "지난 10년 남자 개발자만 뽑은 기록으로 채용 AI를 가르치자 “개발자는 남자”라고 배우고, 실력 있는 지원자를 떨어뜨립니다.",
  biasFixes: [
    ["다양한 데이터", "성별·나이·지역이 골고루 섞인 데이터로 학습합니다."],
    ["편향 감사", "차별적인 결과가 나오는지 정기적으로 검사합니다."],
  ],
  hallTitle: "환각과 지식 컷오프",
  hallPoints: [
    ["환각", "사실 판단이 아니라 그럴듯한 다음 단어를 붙입니다. 없는 법 조항과 가짜 출처를 자신 있게 지어냅니다."],
    ["지식 컷오프", "공부가 끝난 날짜 이후의 세법·가격은 모릅니다. 옛 답을 주거나 지어낼 위험이 큽니다."],
  ],
  hallFixes: [
    "RAG로 최신 공식 문서를 연결하고 출처(Citation)를 표시합니다.",
    "온도를 낮추고, 중요한 결과는 사람이 팩트체크합니다.",
  ],
  piiTitle: "프라이버시와 PII",
  piiBody:
    "마감이 급하다고 고객 이름·전화번호가 든 엑셀을 무료 공개 챗봇에 붙여 요약시키면 그 자체가 대형 사고입니다.",
  piiDef: "PII는 이름, 주민등록번호, 전화번호, 주소, 계좌번호처럼 특정 사람을 알아볼 수 있는 정보입니다.",
  piiWhy: "공개 AI에 넣은 내용은 업체 서버에 남거나 다음 학습에 쓰여, 다른 사람 대답으로 샐 수 있습니다.",
  piiShields: [
    ["데이터 마스킹 / 익명화", "홍길동, 010-1234-5678을 [고객A], [전화번호 삭제]처럼 가리고 보냅니다."],
    ["프라이빗 API / 기업 전용 AI", "우리 데이터는 학습에 쓰지 않는다고 보장된 회사 전용 AI를 씁니다."],
    ["샌드박싱", "새 도구를 실제 시스템에 바로 붙이지 않고, 격리된 테스트 공간에서 먼저 시험합니다."],
  ],
  govTitle: "책임감 있는 AI와 거버넌스",
  govBody: "거버넌스는 AI를 안전하고 바르게 쓰기 위한 교통법규와 관리 체계입니다. 네 기둥의 뜻을 연결할 수 있어야 합니다.",
  govHead: ["원칙", "쉬운 뜻", "실무 예시"],
  govRows: [
    ["공정성 Fairness", "누구에게나 공평하게", "채용·대출 AI가 특정 집단을 차별하지 않는지 정기 점검"],
    ["투명성·설명 가능성", "AI가 썼다고 밝히고, 왜 그런 답인지 설명", "챗봇임을 알리고, 대출 거절 이유를 사람이 이해하게 설명"],
    ["책임성 Accountability", "사고의 책임은 AI가 아니라 사람", "잘못된 계약서의 최종 책임은 검토한 담당자와 회사"],
    ["규정 준수 Compliance", "법과 회사 보안 규칙을 지킴", "개인정보보호법, EU AI Act"],
  ],
  trapTitle: "시험 함정 체크",
  trap:
    "“AI가 추천했으니 AI가 책임진다”는 오답입니다. 최종 책임은 사람과 조직입니다. 공개 챗봇에 고객 데이터를 넣어야 하면, 기업 전용 AI가 없을 때 가장 먼저 PII를 마스킹/삭제합니다.",
  examTitle: "오늘 시험에 남길 문장",
  exam: "편식은 편향, 아는 척은 환각, 공개 챗봇의 고객 정보는 마스킹 또는 프라이빗 AI, 책임은 사람.",
  quizTitle: "오늘의 3학년 미니 퀴즈",
  quizBody: "Q1·Q2·Q3가 핵심입니다. 맞히면 카드로 한 번 더 복습하세요.",
  cardsTitle: "오늘 카드",
};

const en: Day5Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 5 · Dec 15",
  title: "Bias, hallucination, privacy, governance",
  lede:
    "Last session of Domain 3 Ethics & Security (15%). A lopsided textbook, confident inventions, customer data in a public bot, and responsibility that stays with people.",
  cards: [
    ["Today's weight", "Ethics & Security 15%"],
    ["Common incident", "PII in a public bot"],
    ["Accountability", "People and the organization"],
  ],
  biasTitle: "Bias = a picky eater discriminates",
  biasBody: "The model does not invent a personality. It copies the textbook you gave it. A skewed textbook makes unfair decisions.",
  biasExample:
    "Ten years of hiring only men teaches the model that developers are men, so it rejects qualified applicants.",
  biasFixes: [
    ["Diverse data", "Train on a mix of gender, age, and region."],
    ["Bias auditing", "Regularly test whether outcomes discriminate."],
  ],
  hallTitle: "Hallucination and knowledge cutoff",
  hallPoints: [
    ["Hallucination", "It attaches a plausible next word, so it invents laws and fake citations with confidence."],
    ["Knowledge cutoff", "It does not know tax rules or prices from after training ended."],
  ],
  hallFixes: [
    "Connect current official documents with RAG and show citations.",
    "Lower temperature and have a human fact-check anything important.",
  ],
  piiTitle: "Privacy and PII",
  piiBody: "Pasting a spreadsheet of customer names and phone numbers into a free public chatbot is the incident, not a shortcut.",
  piiDef: "PII is anything that identifies a person: name, national ID, phone, address, account number.",
  piiWhy: "A public service may store the prompt or use it for later training, so it can leak into someone else’s answer.",
  piiShields: [
    ["Masking / redaction", "Send [Customer A] and [phone removed] instead of the real name and number."],
    ["Private / enterprise AI", "Use a company deployment that promises not to train on your data."],
    ["Sandboxing", "Try a new tool in an isolated space before it touches real systems."],
  ],
  govTitle: "Responsible AI and governance",
  govBody: "Governance is the traffic law for using AI. You must match the four pillars to their meanings.",
  govHead: ["Principle", "Plain meaning", "At work"],
  govRows: [
    ["Fairness", "Treat people equitably", "Audit hiring and lending models for group harm"],
    ["Transparency & explainability", "Say an AI did it, and why", "Label the chatbot and explain a loan denial"],
    ["Accountability", "People, not the model, own the outcome", "A bad contract is on the reviewer and the company"],
    ["Compliance", "Follow law and company security rules", "Privacy statutes and the EU AI Act"],
  ],
  trapTitle: "Exam trap check",
  trap:
    "“The AI recommended it, so the AI is liable” is wrong. Accountability stays with people and the organization. If you must use a public bot, redact PII first unless you have an enterprise model.",
  examTitle: "Sentence to keep for the exam",
  exam: "Skewed data is bias. Confident invention is hallucination. Customer data in a public bot needs masking or a private model. People are accountable.",
  quizTitle: "Today’s grade-3 mini quiz",
  quizBody: "Q1–Q3 are the core. Then review with cards.",
  cardsTitle: "Today’s cards",
};

export function day5Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
