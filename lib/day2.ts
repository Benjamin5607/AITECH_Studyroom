import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day1";

export const questions: Question[] = [
  {
    id: "refund-rag",
    prompt:
      "우리 회사 고객센터 챗봇이 매주 바뀌는 환불 규정과 신제품 가격표를 정확하게 안내하도록 만들고 싶습니다. 가장 알맞고 비용 효율적인 방법은?",
    choices: [
      "매주 모델을 새로 파인튜닝(Fine-Tuning)한다.",
      "최신 문서를 연결해 찾아 읽게 하는 RAG를 사용한다.",
    ],
    answer: 1,
    why: "자주 바뀌는 규정·가격표는 문서를 갈아끼우면 되는 RAG가 맞고 싸다. 매주 파인튜닝하면 비용·시간이 낭비다.",
  },
  {
    id: "json-style",
    prompt:
      "AI 모델이 복잡한 사내 보안 로그를 항상 정해진 특수 JSON 형식과 우리 팀만의 전문 분석 스타일로 출력하도록 모델의 기본 행동(파라미터) 자체를 바꾸고 싶습니다. 어떤 기술을 써야 할까요?",
    choices: ["파인튜닝 (Fine-Tuning)", "벡터 데이터베이스 (Vector DB)"],
    answer: 0,
    why: "말투·출력 형식·전문 작업 방식 자체를 바꾸려면 파라미터를 고치는 파인튜닝이다. 벡터 DB는 RAG가 문서를 빠르게 찾는 도서관이다.",
  },
  {
    id: "vector-db",
    prompt:
      "RAG에서 문서의 의미를 숫자 좌표로 바꾸어 비슷한 내용끼리 빠르게 찾을 수 있게 저장해 두는 곳은?",
    choices: ["벡터 데이터베이스 (Vector DB)", "구독제 요금표 (Subscription)"],
    answer: 0,
    why: "임베딩으로 바꾼 숫자 좌표 문서를 뜻이 비슷한 것끼리 모아 두는 곳이 벡터 데이터베이스다.",
  },
  {
    id: "open-book",
    prompt: "RAG를 초등학생에게 한 줄로 설명하면?",
    choices: [
      "시험 볼 때 교과서를 펼쳐놓고 푸는 오픈북",
      "뇌를 수술해서 기억력을 영구히 바꾸는 훈련",
      "토큰 요금표를 매달 구독하는 방식",
      "클라우드에만 존재하는 디퓨전 모델",
    ],
    answer: 0,
    why: "RAG는 AI 뇌를 고치지 않고, 질문할 때마다 참고 문서를 옆에 펼쳐 주는 오픈북 방식이다.",
  },
  {
    id: "grounding",
    prompt: "그라운딩(Grounding)이 하는 일은?",
    choices: [
      "GPU 가격을 계산한다",
      "실제 사실(찾아온 문서)에 발을 붙이고 대답하게 한다",
      "모델을 처음부터 다시 학습시킨다",
      "토큰을 픽셀로 바꾼다",
    ],
    answer: 1,
    why: "그라운딩은 환각을 줄이려고, 상상력이 아니라 찾아온 문서(사실)에 근거해 답하게 만드는 것이다.",
  },
  {
    id: "choice-order",
    prompt: "“어떤 방법을 써야 할까?” 시험 함정에서 가장 먼저 시도할 것은?",
    choices: [
      "무조건 파인튜닝",
      "무조건 벡터 DB만 구매",
      "프롬프트 엔지니어링",
      "매주 모델 전체를 재학습",
    ],
    answer: 2,
    why: "질문만 잘 고쳐도 되면 돈과 시간이 0원에 가깝다. 그다음이 최신·사내 문서면 RAG, 말투·행동 방식 변경이면 파인튜닝이다.",
  },
];

export const cards: { front: string; back: string }[] = [
  {
    front: "왜 RAG/파인튜닝이 필요할까?",
    back: "기본 LLM은 지식 컷오프 이후·사내 비밀을 모르고, 모를 때 환각(거짓말)을 할 수 있다.",
  },
  {
    front: "RAG = 오픈북",
    back: "뇌를 안 고치고, 질문마다 관련 문서를 찾아 붙여 읽게 한다. 검색 → 증강 → 생성.",
  },
  {
    front: "임베딩",
    back: "글의 뜻을 숫자 좌표로 바꾸는 번역기. 비슷한 뜻은 가까운 좌표에 모인다.",
  },
  {
    front: "벡터 DB",
    back: "숫자로 바뀐 문서를 비슷한 뜻끼리 정리해 둔 도서관. 관련 문서를 빠르게 찾는다.",
  },
  {
    front: "그라운딩",
    back: "찾아온 문서(사실)에 발을 붙이고 답하게 해서 환각을 줄인다.",
  },
  {
    front: "파인튜닝",
    back: "연습 문제로 파라미터(가중치) 자체를 바꿔, 말투·형식·전문 행동을 몸에 익힌다.",
  },
  {
    front: "RAG vs 파인튜닝",
    back: "자주 바뀌는 최신·사내 문서·출처 → RAG. 말투·형식·작업 방식 변경 → 파인튜닝.",
  },
  {
    front: "선택 공식 3단계",
    back: "1) 프롬프트 엔지니어링 → 2) 최신/사내/출처면 RAG → 3) 행동·스타일 변경이면 파인튜닝. 하이브리드도 가능.",
  },
];

const enQuestions: Question[] = [
  {
    id: "refund-rag",
    prompt:
      "You want a support chatbot to answer accurately from refund rules and product prices that change every week. What is the best cost-efficient approach?",
    choices: [
      "Fine-tune the model again every week.",
      "Use RAG so it retrieves and reads the latest documents.",
    ],
    answer: 1,
    why: "Fast-changing policies and price lists fit RAG—swap documents. Weekly fine-tuning wastes time and money.",
  },
  {
    id: "json-style",
    prompt:
      "You want the model’s default behavior (parameters) changed so security logs always come out in a special JSON shape and your team’s analysis style. Which technique?",
    choices: ["Fine-tuning", "Vector database"],
    answer: 0,
    why: "Changing tone, output format, or specialized work style means fine-tuning parameters. A vector DB is the library RAG uses to find documents fast.",
  },
  {
    id: "vector-db",
    prompt:
      "In RAG, where do you store documents turned into number coordinates so similar meanings can be found quickly?",
    choices: ["Vector database", "Subscription price list"],
    answer: 0,
    why: "A vector database keeps embedded documents clustered by meaning for fast retrieval.",
  },
  {
    id: "open-book",
    prompt: "RAG in one kid-friendly line is:",
    choices: [
      "An open-book test with the textbook beside you",
      "Brain surgery that permanently rewires memory",
      "A monthly subscription for token pricing",
      "A diffusion model that only lives in the cloud",
    ],
    answer: 0,
    why: "RAG does not rewrite the model brain; it opens reference docs next to each question.",
  },
  {
    id: "grounding",
    prompt: "What does grounding do?",
    choices: [
      "Calculate GPU prices",
      "Keep answers planted on real retrieved facts",
      "Retrain the whole model from scratch",
      "Convert tokens into pixels",
    ],
    answer: 1,
    why: "Grounding reduces hallucination by tying answers to retrieved documents, not free imagination.",
  },
  {
    id: "choice-order",
    prompt: "On exam traps asking “which method?”, what should you try first?",
    choices: [
      "Fine-tuning every time",
      "Buy only a vector DB",
      "Prompt engineering",
      "Retrain the full model every week",
    ],
    answer: 2,
    why: "If better prompts fix it, cost is near zero. Next: fresh/internal docs with citations → RAG. Style/behavior change → fine-tuning.",
  },
];

const enCards: { front: string; back: string }[] = [
  {
    front: "Why RAG / fine-tuning?",
    back: "Base LLMs miss post-cutoff and private company facts, and can hallucinate when unsure.",
  },
  {
    front: "RAG = open book",
    back: "Don’t rewrite the brain—retrieve, attach, and generate from docs each question.",
  },
  {
    front: "Embedding",
    back: "A translator that turns meaning into number coordinates; similar ideas sit nearby.",
  },
  {
    front: "Vector DB",
    back: "A library of embedded docs grouped by meaning for lightning-fast lookup.",
  },
  {
    front: "Grounding",
    back: "Plant answers on retrieved facts to cut hallucinations.",
  },
  {
    front: "Fine-tuning",
    back: "Practice drills that update weights so tone, format, and specialist behavior stick.",
  },
  {
    front: "RAG vs fine-tuning",
    back: "Changing/fresh/internal docs + citations → RAG. Tone/format/workflow change → fine-tuning.",
  },
  {
    front: "3-step choice formula",
    back: "1) Prompt engineering → 2) Fresh/internal/source needs → RAG → 3) Behavior/style change → fine-tuning. Hybrid OK.",
  },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
