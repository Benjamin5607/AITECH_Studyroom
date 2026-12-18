import type { Locale } from "@/lib/locale";

export type Day2Chapter = {
  eyebrow: string;
  title: string;
  lede: string;
  cards: [string, string][];
  whyTitle: string;
  whyBody: string;
  whyPoints: [string, string][];
  whyClose: string;
  ragTitle: string;
  ragBody: string;
  ragStepsTitle: string;
  ragSteps: [string, string, string][];
  partsTitle: string;
  parts: [string, string][];
  ftTitle: string;
  ftBody: string;
  ftWhenTitle: string;
  ftWhen: string[];
  ftDownTitle: string;
  ftDown: string[];
  compareTitle: string;
  compareBody: string;
  compareHead: string[];
  compareRows: [string, string, string][];
  formulaTitle: string;
  formula: [string, string][];
  hybrid: string;
  trapTitle: string;
  trap: string;
  examTitle: string;
  exam: string;
  quizTitle: string;
  quizBody: string;
  cardsTitle: string;
};

const ko: Day2Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 2 · 12/12",
  title: "RAG vs 파인튜닝 — 오픈북과 특수 훈련",
  lede:
    "Domain 1(Generative AI Models, 20%)의 마지막이자 시험 단골 함정입니다. 초등학교 3학년도 한눈에 고를 수 있게, RAG는 오픈북, 파인튜닝은 학원 특수 훈련으로 정리합니다.",
  cards: [
    ["오늘 비중", "Generative AI Models 20%"],
    ["핵심 대결", "RAG vs 파인튜닝"],
    ["선택 공식", "프롬프트 → RAG → 파인튜닝"],
  ],
  whyTitle: "왜 AI에게 따로 공부를 시켜야 할까?",
  whyBody:
    "기본 AI(LLM)는 아주 똑똑하지만 두 가지 약점이 있습니다. 그 약점을 고쳐 주는 대표 방법이 RAG와 파인튜닝입니다.",
  whyPoints: [
    [
      "어제 일·회사 비밀을 모른다",
      "학습이 끝난 시점(지식 컷오프) 이후의 최신 뉴스나, 인터넷에 없는 사내 규정은 모릅니다.",
    ],
    [
      "가끔 거짓말(환각)을 한다",
      "모르는 걸 물어보면 “몰라요”보다 그럴듯하게 지어내서 대답할 때가 있습니다.",
    ],
  ],
  whyClose: "약점을 고치는 두 길이 바로 RAG(검색 증강 생성)와 파인튜닝(Fine-Tuning)입니다.",
  ragTitle: "RAG = 오픈북 시험",
  ragBody:
    "RAG(Retrieval-Augmented Generation)는 AI의 뇌를 고치지 않고, 질문을 받을 때마다 참고할 책(회사 문서·최신 자료)을 옆에서 찾아 펼쳐 주는 방식입니다.",
  ragStepsTitle: "작동 순서 3단계",
  ragSteps: [
    [
      "검색 Retrieval",
      "“올해 우리 회사 휴가 규정이 뭐야?”",
      "문서 창고에서 ‘휴가 규정’ 페이지만 쏙 찾아옵니다.",
    ],
    [
      "증강 Augmented",
      "찾은 페이지 + 질문",
      "문서와 질문을 붙여 “이 문서를 보고 대답해 줘!”라고 AI에게 건넵니다.",
    ],
    [
      "생성 Generation",
      "문서 근거 답변",
      "AI가 방금 받은 문서를 읽고 정확하게 대답합니다.",
    ],
  ],
  partsTitle: "시험에 꼭 나오는 RAG 속 부품 3가지",
  parts: [
    [
      "임베딩 Embedding",
      "글자의 뜻을 이해할 수 있게 단어·문장을 숫자 좌표로 바꾸는 번역기입니다. ‘강아지’와 ‘고양이’는 가깝고, ‘자동차’는 멀리 떨어집니다.",
    ],
    [
      "벡터 데이터베이스 Vector DB",
      "숫자로 바뀐 문서를 뜻이 비슷한 것끼리 정리해 두는 마법의 도서관입니다. 질문과 가장 관련 있는 문서를 빠르게 찾습니다.",
    ],
    [
      "그라운딩 Grounding",
      "상상력으로 거짓말하지 않도록, 실제 사실(찾아온 문서)에 발을 딱 붙이고 대답하게 만듭니다.",
    ],
  ],
  ftTitle: "파인튜닝 = 특수 훈련으로 뇌 업그레이드",
  ftBody:
    "오픈북처럼 책을 슬쩍 보는 게 아니라, 수많은 연습 문제로 AI의 뇌 속 설정값(파라미터/가중치) 자체를 새롭게 바꾸는 훈련입니다.",
  ftWhenTitle: "언제 쓰나요?",
  ftWhen: [
    "특정한 말투·형식·전문 분야의 행동 방식을 몸에 완전히 익히게 하고 싶을 때",
    "예: 법률 계약서 검토 말투, 회사만의 엄격한 코드 스타일, 의학 전문 용어 해석",
  ],
  ftDownTitle: "단점은?",
  ftDown: [
    "똑똑한 컴퓨터(GPU)와 시간·비용이 많이 듭니다.",
    "어제 바뀐 최신 정보를 넣으려면 다시 훈련해야 해서, 매일 바뀌는 정보에는 맞지 않습니다.",
  ],
  compareTitle: "한눈에 비교: RAG vs 파인튜닝",
  compareBody: "시험 단골 표입니다. “무엇을 바꾸느냐”만 기억하세요.",
  compareHead: ["비교 항목", "RAG (검색 증강 생성)", "파인튜닝 (Fine-Tuning)"],
  compareRows: [
    ["쉬운 비유", "교과서 펼쳐놓고 풀기 (오픈북)", "학원 다니며 새 기술을 몸에 익히기"],
    ["AI 뇌(파라미터)", "안 바꿈 — 외부 지식만 참고", "바꿈 — 가중치를 직접 업데이트"],
    ["가장 잘하는 일", "자주 바뀌는 최신·사내 문서 답변", "특정 말투·형식·전문 작업 행동 교정"],
    ["비용과 시간", "저렴·빠름 (문서만 교체)", "비싸고 오래 걸림 (데이터+재학습)"],
    ["환각 방지", "매우 강함 (출처 문서를 보여줄 수 있음)", "학습에 없는 건 여전히 지어낼 수 있음"],
  ],
  formulaTitle: "시험 함정 체크 — 3단계 선택 공식",
  formula: [
    ["1. 가장 먼저", "프롬프트 엔지니어링 — 질문만 잘 고쳐도 되면 돈과 시간이 0원"],
    ["2. 최신·사내·출처", "자주 바뀌는 정책 / 회사 문서 / 출처 필요 → 무조건 RAG"],
    ["3. 행동 방식 변경", "특정 도메인 말투·출력 스타일·전용 작업 수행 방식 → 파인튜닝"],
  ],
  hybrid:
    "둘은 적이 아닙니다. 실무에서는 특정 말투로 파인튜닝한 모델에 RAG를 붙여 최신 문서를 읽게 하는 하이브리드도 자주 씁니다.",
  trapTitle: "시험 함정 한 줄",
  trap:
    "매주 바뀌는 환불 규정·가격표 → RAG. JSON·팀 분석 스타일처럼 기본 행동을 바꾸려면 → 파인튜닝. 비슷한 뜻을 숫자로 모아 둔 곳 → 벡터 DB.",
  examTitle: "오늘 시험에 남길 문장",
  exam: "RAG는 오픈북, 파인튜닝은 뇌 수술식 훈련. 최신·사내는 RAG, 말투·형식은 파인튜닝. 먼저 프롬프트를 고친다.",
  quizTitle: "오늘의 3학년 미니 퀴즈",
  quizBody: "Q1·Q2·Q3가 핵심입니다. 맞히면 카드로 한 번 더 복습하세요.",
  cardsTitle: "오늘 카드",
};

const en: Day2Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 2 · Dec 12",
  title: "RAG vs fine-tuning — open book vs special training",
  lede:
    "The last Domain 1 (Generative AI Models, 20%) trap that shows up constantly. RAG is an open-book test; fine-tuning is special academy training—clear enough for a third grader.",
  cards: [
    ["Today's weight", "Generative AI Models 20%"],
    ["Main matchup", "RAG vs fine-tuning"],
    ["Choice formula", "Prompt → RAG → fine-tune"],
  ],
  whyTitle: "Why give AI extra study?",
  whyBody:
    "A base LLM is smart but has two weak spots. RAG and fine-tuning are the main ways to fix them.",
  whyPoints: [
    [
      "It misses yesterday and company secrets",
      "After the knowledge cutoff it does not know fresh news or private internal policies.",
    ],
    [
      "It sometimes hallucinates",
      "When unsure it may invent a fluent answer instead of saying “I don’t know.”",
    ],
  ],
  whyClose: "Those fixes are RAG (retrieval-augmented generation) and fine-tuning.",
  ragTitle: "RAG = open-book test",
  ragBody:
    "RAG does not rewrite the AI brain. For each question it finds and opens reference books—company docs and fresh material—beside the model.",
  ragStepsTitle: "Three working steps",
  ragSteps: [
    [
      "Retrieval",
      "“What is our vacation policy this year?”",
      "The system pulls only the vacation-policy page from the document store.",
    ],
    [
      "Augmented",
      "Found page + question",
      "It attaches the page to the question: “Answer using this document!”",
    ],
    [
      "Generation",
      "Grounded answer",
      "The model reads the attached page and answers accurately.",
    ],
  ],
  partsTitle: "Three RAG parts the exam loves",
  parts: [
    [
      "Embedding",
      "A translator that turns words and sentences into number coordinates. “Puppy” and “cat” sit close; “car” sits far away.",
    ],
    [
      "Vector database",
      "A magic library that shelves embedded docs by similar meaning so related pages are found at lightning speed.",
    ],
    [
      "Grounding",
      "Keeps answers planted on retrieved facts so imagination does not invent lies.",
    ],
  ],
  ftTitle: "Fine-tuning = brain upgrade training",
  ftBody:
    "Not a quick peek at a book—drills that rewrite the model’s parameters/weights themselves.",
  ftWhenTitle: "When do you use it?",
  ftWhen: [
    "When you need a tone, format, or specialist workflow baked into the model",
    "Examples: legal review voice, a company’s strict coding style, medical terminology interpretation",
  ],
  ftDownTitle: "Downsides?",
  ftDown: [
    "Needs strong GPUs, time, and money.",
    "Fresh facts usually mean retraining—so it fits poorly when info changes daily.",
  ],
  compareTitle: "Side-by-side: RAG vs fine-tuning",
  compareBody: "Exam favorite table. Remember what each method changes.",
  compareHead: ["Compare", "RAG", "Fine-tuning"],
  compareRows: [
    ["Kid metaphor", "Open-book with the textbook open", "Academy drills that stick in the body"],
    ["Model parameters", "Unchanged—borrow outside knowledge", "Changed—weights updated directly"],
    ["Best at", "Fresh / internal document answers", "Tone, format, specialist behavior"],
    ["Cost & time", "Cheap and fast (swap docs)", "Expensive and slow (data + retrain)"],
    ["Hallucination curb", "Strong (can show source docs)", "Still invents what training never saw"],
  ],
  formulaTitle: "Exam trap check — 3-step choice formula",
  formula: [
    ["1. Try first", "Prompt engineering — if better questions fix it, cost is ~0"],
    ["2. Fresh / internal / cite", "Changing policies, company docs, need sources → always RAG"],
    ["3. Behavior change", "Domain tone, output style, dedicated workflow → fine-tuning"],
  ],
  hybrid:
    "They are not enemies. Teams often fine-tune for tone, then attach RAG so the same model reads fresh documents.",
  trapTitle: "Trap in one line",
  trap:
    "Weekly refund rules and prices → RAG. Change default JSON/analysis style → fine-tuning. Store similar meanings as numbers → vector DB.",
  examTitle: "Sentence to keep for the exam",
  exam: "RAG is open book; fine-tuning rewires weights. Fresh/internal → RAG. Tone/format → fine-tune. Fix prompts first.",
  quizTitle: "Today’s grade-3 mini quiz",
  quizBody: "Q1–Q3 are the core. Then review with cards.",
  cardsTitle: "Today’s cards",
};

export function day2Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
