import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day1";

export const questions: Question[] = [
  {
    id: "agg-bias",
    prompt:
      "전국 50개 매장의 매출을 AI로 요약했더니 “전체 평균 매출이 10% 올랐다”고 나왔습니다. 실제로는 수도권만 오르고 지방 매장은 적자였습니다. 전체 평균만 보다가 숨겨진 차이를 놓친 함정은?",
    choices: ["집계 편향 (Aggregation Bias)", "프롬프트 인젝션 (Prompt Injection)"],
    answer: 0,
    why: "전체를 한 통으로 평균 내면 그룹별 문제가 숨는다. 그것이 집계 편향이다. 지역·지점별로 쪼개서 비교해야 한다.",
  },
  {
    id: "corr",
    prompt:
      "EDA 도중 “앱 업데이트 알림을 많이 보낸 날, 고객 탈퇴도 같이 늘었다”는 강한 상관관계를 발견했습니다. 가장 올바른 판단은?",
    choices: [
      "알림이 탈퇴의 직접 원인임이 100% 증명되었다.",
      "함께 움직이는 힌트일 뿐이므로, 같은 날 앱 오류 같은 다른 원인이 없었는지 추가 검증해야 한다.",
    ],
    answer: 1,
    why: "상관관계는 인과관계가 아니다. 아이스크림과 선글라스처럼 제3의 원인일 수 있어 추가 검증이 필요하다.",
  },
  {
    id: "standardize",
    prompt:
      "엑셀 날짜가 `2026/12/16`, `16-Dec-26`, `12.16.2026`처럼 섞여 있어 AI로 하나의 형식으로 맞추는 작업은?",
    choices: ["데이터 변환 및 표준화 (Data Transformation & Standardization)", "모델 파인튜닝 (Fine-Tuning)"],
    answer: 0,
    why: "제각각인 형식을 하나의 규칙으로 맞추는 것이 변환·표준화다. 파인튜닝은 모델 가중치를 바꾸는 훈련이다.",
  },
  {
    id: "gigo",
    prompt: "결측치·중복·오타를 그대로 AI 분석에 넣으면?",
    choices: [
      "Garbage In, Garbage Out — 지저분한 입력이 엉뚱한 답을 만든다.",
      "데이터가 더러울수록 모델이 알아서 더 정확해진다.",
    ],
    answer: 0,
    why: "쓰레기를 넣으면 쓰레기가 나온다. 비어 있는 칸, 중복, 오타는 정제해야 하고, AI가 정리해도 사람이 최종 확인한다.",
  },
  {
    id: "outlier",
    prompt: "평소 1만 원 결제 가게에 9,999만 원 한 줄이 툭 튀어나온 값은 EDA에서 무엇인가요?",
    choices: ["이상치 (Outlier)", "합성 테스트 데이터"],
    answer: 0,
    why: "다른 값과 동떨어진 수상한 값이 이상치다. 입력 실수이거나 사고일 수 있어 탐정이 먼저 집어낸다.",
  },
  {
    id: "draft",
    prompt: "회의 녹음·메모·메일·엑셀을 한꺼번에 주고 임원 보고서 초안을 시키는 활용과, 꼭 지킬 주의는?",
    choices: [
      "형식에 구애받지 않는 초안 작성. 수치와 인용은 원본과 대조한다.",
      "초안이 나왔으면 출처 확인 없이 그대로 발표한다.",
    ],
    answer: 0,
    why: "형식이 달라도 초안은 맡길 수 있다. 환각 때문에 최종 숫자와 인용은 원본과 맞춰야 한다.",
  },
];

export const cards: { front: string; back: string }[] = [
  { front: "Garbage In, Garbage Out", back: "흙 묻은 재료를 넣으면 엉뚱한 요리가 나온다. 분석 전에 데이터를 씻는다." },
  { front: "정제", back: "빈칸(결측치), 중복, 오타를 채우거나 지운다. AI가 해도 사람이 최종 확인. PII는 넣기 전에 가린다." },
  { front: "변환·표준화", back: "12/05, 2024년 12월 5일, Dec 5를 2024-12-05처럼 하나의 규칙으로 맞춘다." },
  { front: "EDA", back: "결론 전에 돋보기로 생김새를 본다. 패턴·추세, 이상치, 그래프 요약." },
  { front: "이상치", back: "혼자 툭 튀어나온 값. 1만 원 가게의 9,999만 원 결제는 실수이거나 사고일 수 있다." },
  { front: "집계 편향", back: "전체 평균만 보면 그룹의 문제가 숨는다. 지역·연령·지점별로 쪼개서 비교." },
  { front: "상관 ≠ 인과", back: "같이 움직인다고 원인인 것은 아니다. 아이스크림과 선글라스의 공통 원인은 더위. 추가 검증." },
  { front: "형식 무관 초안", back: "녹음·메모·메일·표를 던져 보고서 초안을 맡긴다. 숫자와 인용은 원본과 대조." },
];

const enQuestions: Question[] = [
  {
    id: "agg-bias",
    prompt:
      "An AI summary says average sales across 50 stores rose 10%, but only capital-region stores rose and regional stores lost money. The hidden-difference trap is:",
    choices: ["Aggregation bias", "Prompt injection"],
    answer: 0,
    why: "One blended average hides a group’s problem. Split by region or store and compare.",
  },
  {
    id: "corr",
    prompt:
      "EDA shows app-update alerts and customer churn rising on the same days. The sound reading is:",
    choices: [
      "Alerts are proven to be the direct cause of churn.",
      "It is only a hint they move together; check other causes, such as an app bug that day.",
    ],
    answer: 1,
    why: "Correlation is not causation. A third factor may drive both, so verify further.",
  },
  {
    id: "standardize",
    prompt:
      "Dates arrive as 2026/12/16, 16-Dec-26, and 12.16.2026. Using AI to force one format is:",
    choices: ["Data transformation and standardization", "Fine-tuning"],
    answer: 0,
    why: "Unifying mixed shapes under one rule is transformation/standardization, not weight training.",
  },
  {
    id: "gigo",
    prompt: "Feeding missing cells, duplicates, and typos straight into analysis means:",
    choices: [
      "Garbage in, garbage out — messy input produces messy answers.",
      "Dirtier data automatically makes the model more accurate.",
    ],
    answer: 0,
    why: "Clean first. Even if AI cleans, a human verifies, and PII is masked before it goes in.",
  },
  {
    id: "outlier",
    prompt: "A shop that usually charges about 10,000 suddenly shows one 99,990,000 charge. In EDA that point is:",
    choices: ["An outlier", "Synthetic test data"],
    answer: 0,
    why: "An outlier sticks out from the rest and may be a typo or an incident.",
  },
  {
    id: "draft",
    prompt: "Throwing transcripts, notes, email, and sheets at AI for an exec-report draft, plus the required caution, is:",
    choices: [
      "Format-agnostic drafting. Still check figures and quotes against the originals.",
      "Publish the draft with no source check.",
    ],
    answer: 0,
    why: "Mixed raw formats can become a draft. Hallucination means numbers and citations still need the source.",
  },
];

const enCards: { front: string; back: string }[] = [
  { front: "Garbage in, garbage out", back: "Dirty ingredients make a bad dish. Wash the data before analysis." },
  { front: "Cleaning", back: "Fill or drop missing cells, duplicates, and typos. A human still verifies. Mask PII first." },
  { front: "Transform & standardize", back: "Turn mixed dates into one rule, such as 2024-12-05." },
  { front: "EDA", back: "Look at the shape before the verdict: patterns, outliers, and charts." },
  { front: "Outlier", back: "A value that sticks out—like one huge charge in a small shop. Typo or incident." },
  { front: "Aggregation bias", back: "A single average hides a group’s trouble. Split by region, age, or store." },
  { front: "Correlation ≠ causation", back: "Moving together is not cause. Ice cream and sunglasses share the heat. Verify." },
  { front: "Format-agnostic draft", back: "Notes, mail, and tables can become a draft. Check numbers and quotes against sources." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
