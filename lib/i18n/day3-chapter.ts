import type { Locale } from "@/lib/locale";

export type Day3Chapter = {
  eyebrow: string;
  title: string;
  lede: string;
  cards: [string, string][];
  recipeTitle: string;
  recipeBody: string;
  ingredients: [string, string, string][];
  weakStrongTitle: string;
  weak: string;
  strong: string;
  techTitle: string;
  techBody: string;
  techHead: string[];
  techRows: [string, string, string, string][];
  coreTitle: string;
  sysTitle: string;
  sysBody: string;
  userTitle: string;
  userBody: string;
  tempTitle: string;
  tempBody: string;
  tempLow: string;
  tempHigh: string;
  multiTitle: string;
  multiBody: string;
  citeTitle: string;
  citeBody: string;
  trapTitle: string;
  trap: string;
  examTitle: string;
  exam: string;
  quizTitle: string;
  quizBody: string;
  cardsTitle: string;
};

const ko: Day3Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 3 · 12/13",
  title: "프롬프트 엔지니어링 — 질문의 4재료와 3대 기법",
  lede:
    "Domain 2 Prompt Engineering(15%). AI에게 일을 찰떡같이 시키는 주문서 재료와, 시험 단골인 제로샷·퓨샷·생각의 사슬을 초등 3학년 눈높이로 정리합니다.",
  cards: [
    ["오늘 비중", "Prompt Engineering 15%"],
    ["4재료", "역할 · 맥락 · 지시 · 형식"],
    ["3기법", "제로샷 · 퓨샷 · CoT"],
  ],
  recipeTitle: "좋은 프롬프트의 4가지 재료",
  recipeBody:
    "프롬프트는 AI에게 내리는 주문서입니다. “과자 사 와”는 약하고, “편의점에서 2,000원 이하 초코과자 1개 + 영수증”은 강합니다. 시험은 약한 질문과 강한 질문을 구분합니다.",
  ingredients: [
    [
      "역할 / 페르소나",
      "Persona",
      "“너는 10년 경력의 네트워크 보안 엔지니어야.”처럼 전문가 역할을 정해 줍니다.",
    ],
    [
      "상황과 맥락",
      "Situation Context",
      "“사내 Wi‑Fi가 오후 2시마다 느려져 직원 불만이 많다”처럼 배경을 붙입니다.",
    ],
    [
      "구체적 지시와 제약",
      "Task & Constraints",
      "“원인 5가지를 찾고, 전문 용어 없이 초등학생도 이해하게”처럼 일과 규칙을 못 박습니다.",
    ],
    [
      "출력 형식",
      "Output Format",
      "“‘원인 | 해결 방법’ 2열 표로”처럼 결과물 모양을 지정합니다.",
    ],
  ],
  weakStrongTitle: "약한 질문 vs 강한 질문",
  weak: "약함: “이 데이터 분석해 줘.” (무엇을, 어떤 기준으로, 어떻게 정리할지 모름)",
  strong:
    "강함: “너는 데이터 분석가야(역할). 지난 1년 매출을 보고(맥락) 변화가 큰 5개 항목과 패턴을 찾아(지시) 마크다운 표로 요약해 줘(형식).”",
  techTitle: "시험 단골! 프롬프트 3대 기법",
  techBody: "예시가 몇 개인지, 풀이 과정을 쓰라고 했는지로 구분합니다.",
  techHead: ["기법", "쉬운 비유", "언제 쓰면 좋을까?", "예시"],
  techRows: [
    [
      "제로샷 (Zero-Shot)",
      "예시 0개! 바로 묻기",
      "번역, 쉬운 요약처럼 AI가 이미 잘 아는 단순 작업",
      "“이 문장을 영어로 번역해 줘.”",
    ],
    [
      "원샷 / 퓨샷 (One / Few-Shot)",
      "예시 1~5개 먼저 보여주기",
      "특정 말투·분류 기준·출력 형식을 정확히 따라 하게 할 때",
      "“고양이=포유류, 개구리=양서류. 그럼 고래는?”",
    ],
    [
      "생각의 사슬 (Chain-of-Thought, CoT)",
      "풀이 과정을 단계별로 적어봐!",
      "수학·논리·복잡한 장애 분석처럼 실수하기 쉬운 문제",
      "“문제를 단계별로(step by step) 추론해서 답을 구해 줘.”",
    ],
  ],
  coreTitle: "시험에 꼭 나오는 숨은 핵심 3가지",
  sysTitle: "시스템 프롬프트",
  sysBody:
    "대화가 시작되기 전, 개발자가 AI 머릿속에 미리 심어 두는 절대 규칙서입니다. 예: “항상 친절한 존댓말로, 회사 기밀은 절대 말하지 마.”",
  userTitle: "사용자 프롬프트",
  userBody: "우리가 채팅창에 직접 입력하는 질문입니다.",
  tempTitle: "온도 (Temperature) — 창의성 조절 다이얼",
  tempBody: "AI가 단어를 고를 때 얼마나 모험할지 조절하는 숫자(보통 0~1)입니다.",
  tempLow: "낮은 온도(0에 가까움): 가장 확실한 정답. 코딩·데이터 분석·고객센터 규정 안내.",
  tempHigh: "높은 온도(1에 가까움): 톡톡 튀는 단어. 마케팅 문구·동화·브레인스토밍.",
  multiTitle: "멀티모달 프롬프팅",
  multiBody:
    "글뿐만 아니라 이미지·오디오를 만들거나 분석할 때도 프롬프트를 씁니다. 그림은 화풍·색감·구도, 소리는 분위기·속도·악기를 구체적으로 적어야 정확합니다.",
  citeTitle: "환각 막는 프롬프트 공식",
  citeBody:
    "“제공된 자료에만 근거해 답하고, 반드시 출처(Citation)를 표기해. 자료에 없는 내용은 ‘정보 없음’이라고 답해.”",
  trapTitle: "시험 함정 체크",
  trap:
    "형식을 딱 맞추려면 퓨샷. 단계 추론·계산 실수 줄이려면 CoT. 환각 줄이려면 출처·정보 없음 제약. 정확성엔 낮은 온도.",
  examTitle: "오늘 시험에 남길 문장",
  exam: "강한 질문은 역할·맥락·지시·형식. 예시는 퓨샷, 풀이 과정은 CoT, 규칙은 시스템, 창의는 온도, 환각은 출처 제약.",
  quizTitle: "오늘의 3학년 미니 퀴즈",
  quizBody: "Q1·Q2·Q3가 핵심입니다. 맞히면 카드로 한 번 더 복습하세요.",
  cardsTitle: "오늘 카드",
};

const en: Day3Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 3 · Dec 13",
  title: "Prompt engineering — four ingredients and three techniques",
  lede:
    "Domain 2 Prompt Engineering (15%). Learn the order-form ingredients that make AI do the job right, plus exam favorites: zero-shot, few-shot, and chain-of-thought—at grade-3 clarity.",
  cards: [
    ["Today's weight", "Prompt Engineering 15%"],
    ["4 ingredients", "Persona · context · task · format"],
    ["3 techniques", "Zero · few · CoT"],
  ],
  recipeTitle: "Four ingredients of a strong prompt",
  recipeBody:
    "A prompt is an order form for the AI. “Buy snacks” is weak; “convenience store, under $2, one chocolate bar, keep the receipt” is strong. The exam contrasts weak vs strong prompts.",
  ingredients: [
    [
      "Persona",
      "Role",
      "Assign expertise: “You are a network security engineer with 10 years of experience.”",
    ],
    [
      "Situation context",
      "Background",
      "Add scene: “Office Wi‑Fi slows every day at 2 p.m. and staff complain.”",
    ],
    [
      "Task & constraints",
      "Rules",
      "Nail the job and limits: “Find the top 5 causes and explain without jargon for a child.”",
    ],
    [
      "Output format",
      "Shape",
      "Specify the deliverable: “Return a two-column table: cause | fix.”",
    ],
  ],
  weakStrongTitle: "Weak vs strong questions",
  weak: "Weak: “Analyze this data.” (No what / criteria / shape.)",
  strong:
    "Strong: “You are a data analyst (persona). Using last year’s sales (context), find the five biggest shifts and patterns (task) and summarize in a markdown table (format).”",
  techTitle: "Exam favorites: three prompt techniques",
  techBody: "Separate them by how many examples you show and whether you demand step-by-step work.",
  techHead: ["Technique", "Kid metaphor", "Best when", "Example"],
  techRows: [
    [
      "Zero-shot",
      "0 examples—just ask",
      "Simple jobs the model already knows (translate, easy summary)",
      "“Translate this sentence to English.”",
    ],
    [
      "One-shot / few-shot",
      "Show 1–5 examples first",
      "Match a tone, label scheme, or exact output format",
      "“Cat=mammal, frog=amphibian. Then whale=?”",
    ],
    [
      "Chain-of-Thought (CoT)",
      "Write the solution steps!",
      "Math, logic, tricky outage analysis that invites mistakes",
      "“Reason step by step, then give the answer.”",
    ],
  ],
  coreTitle: "Three hidden exam concepts",
  sysTitle: "System prompt",
  sysBody:
    "Absolute rulebook planted before chat starts. Example: “Always reply politely; never reveal company secrets.”",
  userTitle: "User prompt",
  userBody: "The question you type in the chat box.",
  tempTitle: "Temperature — creativity dial",
  tempBody: "How adventurous word-picking is (usually 0–1).",
  tempLow: "Low (near 0): safest answers—coding, data analysis, policy help desks.",
  tempHigh: "High (near 1): spicy variety—marketing copy, stories, brainstorming.",
  multiTitle: "Multimodal prompting",
  multiBody:
    "Prompts also drive image and audio. For pictures specify style, color, composition; for sound specify mood, tempo, instruments.",
  citeTitle: "Anti-hallucination prompt formula",
  citeBody:
    "“Answer only from the provided materials, always cite sources, and say ‘no information’ when the materials do not cover it.”",
  trapTitle: "Exam trap check",
  trap:
    "Lock a format → few-shot. Cut stepwise mistakes → CoT. Cut hallucinations → cite + “unknown.” Need accuracy → low temperature.",
  examTitle: "Sentence to keep for the exam",
  exam: "Strong prompts: persona, context, task, format. Examples = few-shot. Steps = CoT. Rules = system. Creativity = temperature. Hallucination = citation constraints.",
  quizTitle: "Today’s grade-3 mini quiz",
  quizBody: "Q1–Q3 are the core. Then review with cards.",
  cardsTitle: "Today’s cards",
};

export function day3Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
