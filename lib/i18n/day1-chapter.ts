import type { Locale } from "@/lib/locale";

export type Day1Chapter = {
  eyebrow: string;
  title: string;
  lede: string;
  cards: [string, string][];
  mapTitle: string;
  mapBody: string;
  roadmapHead: string[];
  roadmap: [string, string, string, string][];
  genTitle: string;
  genBody: string;
  llmTitle: string;
  llmBody: string;
  diffTitle: string;
  diffBody: string;
  tokenTitle: string;
  tokenBody: string;
  billingHead: string[];
  billing: [string, string][];
  hostTitle: string;
  hostBody: string;
  hostHead: string[];
  hostRows: [string, string, string][];
  trapTitle: string;
  trap: string;
  examTitle: string;
  exam: string;
  quizTitle: string;
  quizBody: string;
  cardsTitle: string;
};

const ko: Day1Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 1 · 12/11",
  title: "생성형 AI, 토큰, 클라우드 vs 로컬",
  lede:
    "60분·약 50문제. AI를 취미로 쓰는 수준을 넘어, 회사에서 안전하고 똑똑하게 업무에 쓰는 능력을 봅니다. 오늘은 시험 전체 지도와 배점이 큰 1번 영역—생성형 AI·토큰·클라우드 vs 로컬—을 초등 3학년도 바로 이해하게 정리합니다.",
  cards: [
    ["시험", "60분 · 약 50문제"],
    ["오늘 비중", "Generative AI Models 20%"],
    ["핵심 세 단어", "생성 · 토큰 · 어디에 두나"],
  ],
  mapTitle: "시험 한눈에 보기 & 10일 로드맵",
  mapBody:
    "전체 6개 영역을 12월 20일까지 10일로 나눕니다. 오늘은 지도를 펼치고, 1번 영역의 기초만 단단히 잡습니다.",
  roadmapHead: ["일차", "날짜", "시험 영역 (비중)", "오늘 배울 핵심"],
  roadmap: [
    ["Day 1", "12/11", "Generative AI Models (20%)", "생성형 AI, 토큰, 클라우드 vs 로컬"],
    ["Day 2", "12/12", "Generative AI Models (20%)", "RAG vs 파인튜닝"],
    ["Day 3", "12/13", "Prompt Engineering (15%)", "좋은 프롬프트 · 멀티모달"],
    ["Day 4", "12/14", "Ethics & Security (15%)", "AI 보안 · 프롬프트 인젝션"],
    ["Day 5", "12/15", "Ethics & Security (15%)", "윤리 · 편향 · 환각 · 프라이버시"],
    ["Day 6", "12/16", "Data Research & Analysis (10%)", "EDA · 집계 편향"],
    ["Day 7", "12/17", "Dev & Workflow Automation (20%)", "SDLC · AI 코드 생성"],
    ["Day 8", "12/18", "Dev & Workflow Automation (20%)", "API · 디버깅 · 리뷰·테스트"],
    ["Day 9", "12/19", "Agentic AI (20%)", "에이전트 · MCP · HITL"],
    ["Day 10", "12/20", "전 범위 총정리", "함정 포인트 · 최종 점검"],
  ],
  genTitle: "생성형 AI는 ‘끝말잇기 천재’",
  genBody:
    "예전 AI가 사진을 보고 ‘이건 강아지야!’라고 맞히는(분류하는) 일을 했다면, 생성형 AI는 글이나 그림을 새로 만들어 냅니다.",
  llmTitle: "LLM (대규모 언어 모델)",
  llmBody:
    "세상의 수많은 책을 미리 읽어 둔 뒤, ‘다음에 어떤 단어가 나오면 가장 자연스러울까?’를 확률로 계산해 글을 이어 씁니다. “오늘 날씨가 참…” 뒤에는 “좋다”가 올 확률이 높다는 식으로, 단어를 하나씩 붙여 문장을 완성합니다.",
  diffTitle: "디퓨전 모델 (Diffusion Model)",
  diffBody:
    "글을 쓰는 LLM과 달리, 그림을 그리는 모델입니다. 하얀 도화지에 점(노이즈)을 마구 찍어 놓고, 불필요한 점을 하나씩 지워 가며 선명한 그림을 조각해 냅니다.",
  tokenTitle: "토큰: AI가 글을 읽는 레고 블록",
  tokenBody:
    "사람은 “안녕하세요”를 한 덩어리로 읽지만, AI는 문장을 토큰이라는 작은 조각으로 쪼개서 읽습니다. 영어는 짧은 단어 1개가 대략 1토큰이고, 긴 단어나 한글은 여러 토큰으로 갈라지기도 합니다. 시험은 이 토큰을 기준으로 한 두 가지 요금 방식을 묻습니다.",
  billingHead: ["방식", "한 줄 설명"],
  billing: [
    ["토큰 기반 과금 (Pay-per-Token / API)", "물어본 양(입력)과 대답한 양(출력)만큼 쓴 만큼 낸다. 프로그램 자동화에 흔하다."],
    ["구독제 (Subscription)", "매달 정해진 금액(예: 월 20달러)으로 이용권처럼 쓴다. 직원이 챗봇 화면에서 대화할 때 흔하다."],
  ],
  hostTitle: "클라우드 AI vs 로컬 AI (시험 단골)",
  hostBody:
    "AI의 똑똑한 뇌를 어디에 두고 쓰느냐로 갈립니다. 구름 도서관에 전화할지, 책상 위 작은 로봇에게 물을지.",
  hostHead: ["구분", "클라우드 AI (Cloud-Hosted)", "로컬 AI (Locally Hosted)"],
  hostRows: [
    ["쉬운 비유", "멀리 있는 초대형 구름 도서관에 전화", "내 컴퓨터 속 작은 로봇에게 바로 물음"],
    ["인터넷", "반드시 필요 (없으면 작동 불가)", "오프라인에서도 가능"],
    ["성능 / 크기", "슈퍼컴퓨터 → 매우 똑똑함", "내 GPU·메모리에 따라 제한"],
    ["보안 / 프라이버시", "질문이 외부로 감 → 기밀 유출 주의", "데이터가 밖으로 안 나감 → 보안 최고"],
    ["비용", "초기 비용 없음, 토큰·구독료", "비싼 장비 초기 비용, 이후 사용료 거의 없음"],
  ],
  trapTitle: "시험 함정 체크",
  trap:
    "“회사의 극비 고객 정보를 인터넷이 끊긴 환경에서 안전하게 분석해야 한다” → 무조건 로컬 AI. “초기 장비 구매 비용 없이 가장 강력한 최신 모델을 바로 쓰고 싶다” → 클라우드 AI.",
  examTitle: "오늘 시험에 남길 문장",
  exam: "생성은 새로 만들기, 토큰은 요금의 레고, 비밀·오프라인은 로컬, 장비 없이 최강은 클라우드.",
  quizTitle: "오늘의 3학년 미니 퀴즈",
  quizBody: "두 문제가 핵심입니다. 맞히면 카드로 한 번 더 복습하세요.",
  cardsTitle: "오늘 카드",
};

const en: Day1Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 1 · Dec 11",
  title: "Generative AI, tokens, cloud vs local",
  lede:
    "About 50 questions in 60 minutes. The exam checks whether you can use AI safely and smartly at work—not just as a hobby. Today we open the full map and lock Domain 1 basics: generative AI, tokens, and cloud vs local—explained so a third grader can follow.",
  cards: [
    ["Exam", "60 min · ~50 questions"],
    ["Today's weight", "Generative AI Models 20%"],
    ["Three words", "Create · Token · Where it runs"],
  ],
  mapTitle: "Exam map & 10-day roadmap",
  mapBody:
    "Six domains, finished in ten days by December 20. Today we unfold the map and nail Domain 1 foundations.",
  roadmapHead: ["Day", "Date", "Domain (weight)", "Focus"],
  roadmap: [
    ["Day 1", "12/11", "Generative AI Models (20%)", "Generative AI, tokens, cloud vs local"],
    ["Day 2", "12/12", "Generative AI Models (20%)", "RAG vs fine-tuning"],
    ["Day 3", "12/13", "Prompt Engineering (15%)", "Good prompts · multimodal"],
    ["Day 4", "12/14", "Ethics & Security (15%)", "AI security · prompt injection"],
    ["Day 5", "12/15", "Ethics & Security (15%)", "Ethics · bias · hallucination · privacy"],
    ["Day 6", "12/16", "Data Research & Analysis (10%)", "EDA · aggregation bias"],
    ["Day 7", "12/17", "Dev & Workflow Automation (20%)", "SDLC · AI code generation"],
    ["Day 8", "12/18", "Dev & Workflow Automation (20%)", "API · debugging · review & test"],
    ["Day 9", "12/19", "Agentic AI (20%)", "Agents · MCP · HITL"],
    ["Day 10", "12/20", "Full review", "Traps · final check"],
  ],
  genTitle: "Generative AI is a word-chain genius",
  genBody:
    "Older AI often labeled a photo—“that's a dog!” Generative AI creates new text or images instead.",
  llmTitle: "LLM (Large Language Model)",
  llmBody:
    "After reading huge amounts of text, it asks “what word comes next most naturally?” and attaches tokens one by one. After “The weather today is…”, “nice” is often likely.",
  diffTitle: "Diffusion model",
  diffBody:
    "Unlike LLMs that write, diffusion paints. It starts with noisy dots on a blank page and erases the wrong ones until a clear picture appears.",
  tokenTitle: "Tokens: Lego bricks of text",
  tokenBody:
    "People read “hello” as one piece. AI splits text into tokens. Short English words are often one token; long words and many Korean strings split into several. The exam asks about two pricing styles built on tokens.",
  billingHead: ["Style", "One-line meaning"],
  billing: [
    ["Pay-per-token / API", "Pay for input and output volume. Common for automation."],
    ["Subscription", "A monthly pass (e.g. $20). Common when staff chat in a UI."],
  ],
  hostTitle: "Cloud AI vs local AI (exam favorite)",
  hostBody:
    "It depends where the “brain” lives—calling a giant cloud library, or asking a small robot on your desk.",
  hostHead: ["", "Cloud-hosted", "Locally hosted"],
  hostRows: [
    ["Metaphor", "Phone a huge remote library", "Ask a robot on your PC"],
    ["Internet", "Required", "Works offline"],
    ["Power / size", "Supercomputers → very strong", "Limited by your GPU/RAM"],
    ["Security", "Data leaves → watch secrets", "Stays local → strongest privacy"],
    ["Cost", "No hardware upfront; token/sub fees", "Hardware upfront; later use mostly free"],
  ],
  trapTitle: "Exam trap check",
  trap:
    "“Analyze secret customer data safely with no internet” → local AI. “Strongest latest model now, no hardware purchase” → cloud AI.",
  examTitle: "Sentence to keep for the exam",
  exam: "Generate = create new. Token = billing Lego. Secret + offline = local. No hardware + strongest = cloud.",
  quizTitle: "Grade-3 mini quiz",
  quizBody: "Two core questions. Then flip the cards once more.",
  cardsTitle: "Today's cards",
};

export function day1Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
