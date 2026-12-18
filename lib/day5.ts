import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day1";

export const questions: Question[] = [
  {
    id: "pii-mask",
    prompt:
      "영업팀 직원이 마감을 맞추려고 고객의 이름, 이메일, 결제 내역이 담긴 문서를 무료 공개 AI 챗봇에 그대로 붙여 넣어 요약하려고 합니다. 가장 안전한 대처 방법은?",
    choices: [
      "프롬프트에 “비밀로 해줘”라고 적고 그대로 붙여 넣는다.",
      "개인식별정보(PII)를 모두 가리는 데이터 마스킹(Redaction)을 하거나, 학습에 쓰이지 않는 기업 전용 프라이빗 AI를 사용한다.",
    ],
    answer: 1,
    why: "“비밀로 해줘”는 공개 챗봇 서버에 원문이 가는 것을 막지 못한다. PII를 가리거나, 학습에 쓰지 않는 기업 전용 AI를 써야 한다.",
  },
  {
    id: "explain",
    prompt:
      "은행의 AI가 어떤 고객의 대출을 거절했는데, 은행 직원조차 “AI가 왜 거절했는지 이유를 모르겠다”고 말합니다. 이 상황에서 가장 부족한 책임감 있는 AI 원칙은?",
    choices: ["투명성 및 설명 가능성 (Transparency & Explainability)", "토큰 과금제 (Pay-per-Token)"],
    answer: 0,
    why: "왜 그런 결정이 나왔는지 사람이 설명할 수 있어야 투명성·설명 가능성이다. 토큰 과금은 요금 방식일 뿐이다.",
  },
  {
    id: "accountable",
    prompt:
      "AI가 추천한 잘못된 의료 정보 때문에 환자에게 문제가 생겼습니다. 책임성(Accountability) 원칙에 따르면 최종 책임은 누구에게 있을까요?",
    choices: ["AI 모델 자체", "AI를 도입하고 최종 승인·운영한 사람과 조직"],
    answer: 1,
    why: "AI는 도구다. 사고가 나도 최종 책임은 도입·승인·운영한 사람과 조직에 있다.",
  },
  {
    id: "bias-fix",
    prompt: "남자 개발자 기록만으로 배운 채용 AI가 실력 있는 지원자를 떨어뜨릴 때, 시험이 말하는 고치는 방법은?",
    choices: [
      "다양한 데이터로 다시 학습하고, 편향 감사로 차별 결과를 정기 검사한다.",
      "온도를 최대로 올려 창의적으로 합격시킨다.",
    ],
    answer: 0,
    why: "편식한 교과서가 편향을 만든다. 다양한 데이터와 편향 감사가 정답 키워드다. 온도는 공정성을 고치지 않는다.",
  },
  {
    id: "cutoff",
    prompt: "어제 바뀐 세법이나 신제품 가격을 기본 LLM이 자신 있게 틀리게 말할 때, 가장 알맞은 대응은?",
    choices: [
      "RAG로 최신 공식 문서를 연결하고 출처를 밝히며, 온도를 낮추고 사람이 팩트체크한다.",
      "모델이 최신 정보를 이미 알고 있으니 그대로 믿는다.",
    ],
    answer: 0,
    why: "지식 컷오프 이후는 모른다. RAG·출처·낮은 온도·사람 검증이 환각과 옛 답을 막는다.",
  },
  {
    id: "sandbox",
    prompt: "새 AI 도구를 회사 실제 시스템에 바로 붙이기 전에 격리된 테스트 공간에서 먼저 시험하는 것은?",
    choices: ["샌드박싱 (Sandboxing)", "집계 편향 (Aggregation Bias)"],
    answer: 0,
    why: "샌드박싱은 모래놀이터처럼 격리된 공간에서 먼저 시험하는 안전장치다.",
  },
];

export const cards: { front: string; back: string }[] = [
  { front: "편향 (Bias)", back: "편식한 교과서를 그대로 배운 AI가 불공평한 결정을 하는 것. 예: 남성 채용 기록만 보고 지원자를 탈락." },
  { front: "편향을 고치는 말", back: "다양한 데이터(Diverse Data)로 학습하고, 편향 감사(Bias Auditing)로 차별 결과를 정기 검사." },
  { front: "환각", back: "사실 판단이 아니라 그럴듯한 다음 단어를 붙여, 없는 법·가짜 출처를 자신 있게 지어냄." },
  { front: "지식 컷오프", back: "학습이 끝난 날짜 이후의 세법·가격은 모름. RAG·출처·낮은 온도·사람 팩트체크." },
  { front: "PII", back: "이름·주민번호·전화·주소·계좌처럼 특정 사람을 알아볼 수 있는 정보. 공개 챗봇에 그대로 넣지 말 것." },
  { front: "마스킹 / 프라이빗 / 샌드박스", back: "보내기 전에 가리고, 학습에 안 쓰는 기업 AI를 쓰며, 새 도구는 격리 공간에서 먼저 시험." },
  { front: "거버넌스 4기둥", back: "공정성 · 투명성/설명 가능성 · 책임성(사람·조직) · 규정 준수." },
  { front: "책임 함정", back: "“AI가 책임져라”는 오답. 최종 책임은 언제나 사람과 조직." },
];

const enQuestions: Question[] = [
  {
    id: "pii-mask",
    prompt:
      "Sales wants to paste a file of customer names, emails, and payments into a free public chatbot to summarize it before a deadline. Safest response?",
    choices: [
      "Add “keep this secret” and paste it anyway.",
      "Mask/redact all PII, or use a private enterprise AI that does not train on your data.",
    ],
    answer: 1,
    why: "A secrecy sentence does not stop the public service from storing the text. Redact PII or use an enterprise model that will not train on it.",
  },
  {
    id: "explain",
    prompt:
      "A bank AI denies a loan and even staff cannot say why. Which responsible-AI principle is missing?",
    choices: ["Transparency and explainability", "Pay-per-token pricing"],
    answer: 0,
    why: "People must be able to explain the decision. Token pricing is unrelated.",
  },
  {
    id: "accountable",
    prompt:
      "Bad medical advice from an AI harms a patient. Under accountability, who holds final responsibility?",
    choices: ["The model itself", "The people and organization who adopted, approved, and operate it"],
    answer: 1,
    why: "The model is a tool. Accountability stays with people and the organization.",
  },
  {
    id: "bias-fix",
    prompt: "A hiring model trained only on male developer history rejects qualified applicants. Exam fix?",
    choices: [
      "Train on diverse data and run regular bias audits.",
      "Max out temperature so hiring gets more creative.",
    ],
    answer: 0,
    why: "Skewed textbooks create bias. Diverse data and bias auditing are the keywords. Temperature does not create fairness.",
  },
  {
    id: "cutoff",
    prompt: "A base LLM confidently misstates yesterday’s tax rule or a new price. Best response?",
    choices: [
      "Connect fresh official docs with RAG and citations, lower temperature, and have a human fact-check.",
      "Trust it, because the model already knows today’s news.",
    ],
    answer: 0,
    why: "After the knowledge cutoff the model does not know. RAG, citations, low temperature, and human verification are the controls.",
  },
  {
    id: "sandbox",
    prompt: "Trying a new AI tool in an isolated test space before attaching it to real company systems is:",
    choices: ["Sandboxing", "Aggregation bias"],
    answer: 0,
    why: "Sandboxing is the isolated play space used before production.",
  },
];

const enCards: { front: string; back: string }[] = [
  { front: "Bias", back: "An AI that copies a lopsided textbook and decides unfairly—for example, hiring history that only shows men." },
  { front: "Fixing bias", back: "Diverse training data, plus regular bias audits of discriminatory outcomes." },
  { front: "Hallucination", back: "Fluent next-word guessing that invents laws or fake citations." },
  { front: "Knowledge cutoff", back: "Nothing after the training date. Use RAG, citations, low temperature, and a human check." },
  { front: "PII", back: "Name, national ID, phone, address, account—anything that identifies a person. Do not paste it into a public bot." },
  { front: "Mask / private / sandbox", back: "Redact before sending, use an enterprise model that will not train on you, test new tools in isolation." },
  { front: "Four governance pillars", back: "Fairness · transparency/explainability · accountability (people) · compliance." },
  { front: "Accountability trap", back: "“The AI should be blamed” is wrong. Final responsibility stays with people and the organization." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
