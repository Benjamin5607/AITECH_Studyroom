import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day1";

export const questions: Question[] = [
  {
    id: "few-shot-format",
    prompt:
      "고객 리뷰를 [긍정 / 부정 / 중립] 3가지 형식으로만 딱 맞춰 분류하고 싶은데, AI가 자꾸 길게 설명을 붙입니다. 가장 빠르고 확실하게 형식을 맞추는 프롬프트 기법은?",
    choices: [
      "제로샷 (Zero-Shot) 프롬프팅",
      "퓨샷 (Few-Shot) 프롬프팅으로 정답 예시 3개를 먼저 보여준다.",
    ],
    answer: 1,
    why: "특정 출력 형식을 정확히 따르게 하려면 예시 몇 개를 먼저 보여주는 퓨샷이 가장 빠르고 확실하다.",
  },
  {
    id: "cot-outage",
    prompt:
      "복잡한 네트워크 장애 원인을 단계적으로 추론해야 하는데, AI가 성급하게 답을 내놓다가 자꾸 계산 실수를 합니다. 어떤 기법을 추가해야 할까요?",
    choices: [
      "생각의 사슬 (Chain-of-Thought, CoT) 프롬프팅",
      "온도(Temperature)를 최대로 높이기",
    ],
    answer: 0,
    why: "실수하기 쉬운 추론·계산은 “단계별로 풀어라”는 생각의 사슬(CoT)이 맞다. 온도를 높이면 더 모험적으로 골라 실수가 늘 수 있다.",
  },
  {
    id: "anti-hallucination",
    prompt:
      "사내 문서 요약 AI가 문서에 없는 내용을 그럴듯하게 지어내는(환각) 현상을 줄이려면 프롬프트에 무엇을 추가하는 것이 가장 효과적일까요?",
    choices: [
      "창의적으로 상상력을 발휘하라고 지시한다.",
      "제공된 문서에서만 답하고 출처(Citation)를 밝히며, 없으면 모른다고 답하게 제약한다.",
    ],
    answer: 1,
    why: "환각을 줄이려면 ‘제공 자료만 · 출처 표기 · 없으면 정보 없음’ 제약 조건을 넣는다. 상상력을 키우라고 하면 환각이 더 커진다.",
  },
  {
    id: "four-ingredients",
    prompt: "강한 프롬프트에 들어가는 4가지 재료가 아닌 것은?",
    choices: [
      "역할(페르소나), 상황 맥락, 지시·제약, 출력 형식",
      "토큰 요금표와 GPU 모델명만 적기",
    ],
    answer: 1,
    why: "강한 프롬프트는 역할·맥락·지시/제약·출력 형식이다. 요금표·GPU 모델명은 프롬프트 재료가 아니다.",
  },
  {
    id: "temperature-code",
    prompt: "코딩·데이터 분석처럼 정확성이 중요할 때 온도(Temperature)는?",
    choices: ["0에 가깝게 낮춘다", "1에 가깝게 최대한 높인다"],
    answer: 0,
    why: "낮은 온도는 가장 확실한 답을 고른다. 코딩·규정 안내에 맞고, 높은 온도는 브레인스토밍·카피용이다.",
  },
  {
    id: "system-vs-user",
    prompt: "대화 시작 전 개발자가 AI에 미리 심어 두는 ‘절대 규칙서’는?",
    choices: ["시스템 프롬프트 (System Prompt)", "사용자 프롬프트 (User Prompt)"],
    answer: 0,
    why: "시스템 프롬프트는 채팅 전에 심는 절대 규칙이고, 사용자 프롬프트는 채팅창에 치는 질문이다.",
  },
];

export const cards: { front: string; back: string }[] = [
  {
    front: "프롬프트란?",
    back: "AI에게 내리는 주문서. 심부름도 구체적으로 시켜야 원하는 결과가 온다.",
  },
  {
    front: "강한 프롬프트 4재료",
    back: "역할(페르소나) · 상황 맥락 · 지시와 제약 · 출력 형식.",
  },
  {
    front: "제로샷",
    back: "예시 0개. 번역·쉬운 요약처럼 AI가 이미 잘하는 단순 작업.",
  },
  {
    front: "원샷 / 퓨샷",
    back: "예시 1~5개. 말투·분류 기준·출력 형식을 정확히 따라 하게 할 때.",
  },
  {
    front: "생각의 사슬 (CoT)",
    back: "“단계별로 풀어라.” 계산·논리·장애 분석처럼 실수하기 쉬운 문제.",
  },
  {
    front: "시스템 vs 사용자 프롬프트",
    back: "시스템은 미리 심는 절대 규칙서. 사용자는 채팅창 질문.",
  },
  {
    front: "온도 (Temperature)",
    back: "낮음 ≈ 정확(코딩·규정). 높음 ≈ 창의(카피·브레인스토밍).",
  },
  {
    front: "환각 막는 프롬프트",
    back: "제공 자료만 · 출처(Citation) · 없으면 ‘정보 없음’.",
  },
];

const enQuestions: Question[] = [
  {
    id: "few-shot-format",
    prompt:
      "You want reviews labeled only as [positive / negative / neutral], but the AI keeps adding long explanations. Fastest way to lock the format?",
    choices: [
      "Zero-shot prompting",
      "Few-shot prompting with three correct examples first",
    ],
    answer: 1,
    why: "To force a exact label format, show a few examples first—few-shot is fastest and most reliable.",
  },
  {
    id: "cot-outage",
    prompt:
      "You need stepwise reasoning for a complex network outage, but the AI jumps to answers and keeps making calculation mistakes. What should you add?",
    choices: [
      "Chain-of-Thought (CoT) prompting",
      "Raise temperature to the maximum",
    ],
    answer: 0,
    why: "Error-prone reasoning needs “solve step by step” (CoT). Higher temperature makes answers more adventurous and riskier.",
  },
  {
    id: "anti-hallucination",
    prompt:
      "An internal-doc summarizer invents content that is not in the document. What prompt addition helps most?",
    choices: [
      "Tell it to use creative imagination",
      "Answer only from provided docs, cite sources, and say unknown if missing",
    ],
    answer: 1,
    why: "Anti-hallucination needs constraints: provided docs only, citations, and “no information” when absent. More imagination makes it worse.",
  },
  {
    id: "four-ingredients",
    prompt: "Which is NOT one of the four ingredients of a strong prompt?",
    choices: [
      "Persona, situation context, task & constraints, output format",
      "Only a token price list and GPU model name",
    ],
    answer: 1,
    why: "Strong prompts use persona, context, task/constraints, and output format—not billing sheets or GPU SKUs.",
  },
  {
    id: "temperature-code",
    prompt: "When accuracy matters (coding, data analysis), temperature should be:",
    choices: ["Lower, near 0", "Raised as high as possible toward 1"],
    answer: 0,
    why: "Low temperature picks safer answers for code and policy. High temperature fits brainstorming and creative copy.",
  },
  {
    id: "system-vs-user",
    prompt: "The absolute rulebook developers plant before the chat starts is the:",
    choices: ["System prompt", "User prompt"],
    answer: 0,
    why: "System prompts are preloaded rules; user prompts are what you type in the chat box.",
  },
];

const enCards: { front: string; back: string }[] = [
  {
    front: "What is a prompt?",
    back: "An order form for the AI. Specific errands get the result you want.",
  },
  {
    front: "Four strong-prompt ingredients",
    back: "Persona · situation context · task & constraints · output format.",
  },
  {
    front: "Zero-shot",
    back: "Zero examples. Simple jobs the model already knows, like translation.",
  },
  {
    front: "One-shot / few-shot",
    back: "1–5 examples. Force tone, labels, or exact output shape.",
  },
  {
    front: "Chain-of-Thought (CoT)",
    back: "“Show the steps.” For math, logic, and tricky outage analysis.",
  },
  {
    front: "System vs user prompt",
    back: "System = planted rulebook. User = chat-box question.",
  },
  {
    front: "Temperature",
    back: "Low ≈ accurate (code/policy). High ≈ creative (copy/brainstorm).",
  },
  {
    front: "Anti-hallucination prompt",
    back: "Provided sources only · cite · else “no information.”",
  },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
