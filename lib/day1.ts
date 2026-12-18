import type { Locale } from "@/lib/locale";

export type Question = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
};

export const questions: Question[] = [
  {
    id: "local-secret",
    prompt:
      "우리 회사는 아주 중요한 비밀 문서를 AI로 요약하고 싶은데, 데이터가 절대 회사 컴퓨터 밖(인터넷)으로 나가면 안 됩니다. 어떤 방식의 AI를 써야 할까요?",
    choices: ["클라우드 AI (Cloud-Hosted)", "로컬 AI (Locally Hosted)"],
    answer: 1,
    why: "데이터가 외부 서버로 나가면 안 되고, 인터넷이 끊긴 환경에서도 써야 하면 로컬 AI(Locally Hosted)다. 뇌가 내 컴퓨터 안에 있어서 질문이 밖으로 나가지 않는다.",
  },
  {
    id: "token-unit",
    prompt:
      "AI가 우리가 입력한 문장을 처리하고 API 사용료를 계산할 때 사용하는 가장 작은 글자 조각 단위를 무엇이라고 할까요?",
    choices: ["픽셀 (Pixel)", "토큰 (Token)"],
    answer: 1,
    why: "AI는 문장을 토큰이라는 레고 블록처럼 쪼개서 읽고 쓴다. API 요금도 보통 입력·출력 토큰 수로 계산한다. 픽셀은 그림의 점이다.",
  },
  {
    id: "genai",
    prompt: "생성형 AI가 예전 분류 AI와 가장 다른 점은?",
    choices: [
      "사진을 보고 강아지인지 맞히기만 한다",
      "글·그림 같은 새 결과물을 만들어 낸다",
      "인터넷 없이도 항상 동작한다",
      "토큰을 쓰지 않는다",
    ],
    answer: 1,
    why: "분류 AI는 ‘맞히는’ 일이 중심이고, 생성형 AI는 글·그림·코드처럼 새로운 결과물을 만들어 낸다.",
  },
  {
    id: "llm",
    prompt: "대규모 언어 모델(LLM)이 글을 이어 쓰는 기본 원리는?",
    choices: [
      "다음에 올 단어를 확률로 골라 붙인다",
      "사진을 점으로 쪼개 다시 그린다",
      "항상 사람이 쓴 문장을 그대로 복사한다",
      "MAC 주소로 다음 홉을 찾는다",
    ],
    answer: 0,
    why: "LLM은 많은 글을 미리 읽고, ‘다음에 어떤 단어가 가장 자연스러울까?’를 확률로 계산해 한 토큰씩 이어 붙인다.",
  },
  {
    id: "diffusion",
    prompt: "디퓨전 모델(Diffusion Model)이 주로 하는 일은?",
    choices: [
      "회사 메일을 분류한다",
      "노이즈를 지우며 그림을 만든다",
      "API 요금만 계산한다",
      "라우팅 테이블을 학습한다",
    ],
    answer: 1,
    why: "디퓨전은 하얀 도화지에 점(노이즈)을 뿌린 뒤, 불필요한 점을 지워 가며 선명한 그림을 만든다.",
  },
  {
    id: "pay-per-token",
    prompt: "프로그램에 AI API를 연결해 자동화할 때 흔히 쓰는 요금 방식은?",
    choices: [
      "매달 고정 구독료만 내는 방식",
      "입력·출력 토큰만큼 쓴 만큼 내는 방식",
      "케이블 길이로 계산하는 방식",
      "화면 픽셀 수로 계산하는 방식",
    ],
    answer: 1,
    why: "API/자동화는 보통 토큰 기반(Pay-per-Token)이다. 물어본 양(입력)과 대답한 양(출력)만큼 낸다. 구독제는 챗봇 화면에서 사람이 쓸 때 흔하다.",
  },
  {
    id: "cloud-power",
    prompt: "초기 장비 구매 비용 없이 가장 강력한 최신 모델을 바로 쓰고 싶다면?",
    choices: ["로컬 AI (Locally Hosted)", "클라우드 AI (Cloud-Hosted)"],
    answer: 1,
    why: "클라우드 AI는 멀리 있는 초대형 컴퓨터를 빌려 쓴다. 초기 장비 비용이 없고 최신·대형 모델에 바로 붙을 수 있다. 대신 인터넷과 데이터 유출 주의가 필요하다.",
  },
  {
    id: "offline",
    prompt: "인터넷이 끊긴 환경에서도 AI를 써야 한다면?",
    choices: ["클라우드 AI", "로컬 AI"],
    answer: 1,
    why: "클라우드 AI는 Wi-Fi/인터넷이 필수다. 오프라인이면 로컬 AI다.",
  },
];

export const cards: { front: string; back: string }[] = [
  {
    front: "생성형 AI를 한 줄로",
    back: "맞히기만 하는 AI가 아니라, 글·그림·코드처럼 새 결과물을 만들어 내는 AI.",
  },
  {
    front: "LLM",
    back: "많은 글을 읽고, 다음에 올 단어를 확률로 이어 붙이는 대규모 언어 모델.",
  },
  {
    front: "디퓨전 모델",
    back: "노이즈(점)를 지워 가며 그림을 만드는 생성 모델.",
  },
  {
    front: "토큰",
    back: "AI가 글을 읽고 쓸 때 쪼개는 레고 블록. API 요금의 단위이기도 하다.",
  },
  {
    front: "토큰 과금 vs 구독",
    back: "토큰 과금은 쓴 만큼(API). 구독은 매달 이용권처럼 챗봇 화면에 쓰기 좋다.",
  },
  {
    front: "클라우드 AI",
    back: "멀리 있는 구름 도서관에 전화. 똑똑하고 초기 비용 적음. 인터넷·기밀 유출 주의.",
  },
  {
    front: "로컬 AI",
    back: "내 컴퓨터 속 작은 로봇. 오프라인·보안 최고. 장비 초기 비용과 성능 한계.",
  },
  {
    front: "시험 함정 한 줄",
    back: "극비 + 오프라인 → 로컬. 장비 없이 최강 모델 → 클라우드.",
  },
];

const enQuestions: Question[] = [
  {
    id: "local-secret",
    prompt:
      "Your company wants AI to summarize secret documents, and the data must never leave the company computers (no internet). Which AI should you use?",
    choices: ["Cloud-hosted AI", "Locally hosted AI"],
    answer: 1,
    why: "If data must stay inside and the network may be offline, pick locally hosted AI. The model runs on your machine, so prompts do not leave.",
  },
  {
    id: "token-unit",
    prompt:
      "What is the smallest text chunk AI uses to process input and usually bill an API?",
    choices: ["Pixel", "Token"],
    answer: 1,
    why: "AI splits text into tokens, like Lego bricks. API bills are usually based on input and output tokens. Pixels are for images.",
  },
  {
    id: "genai",
    prompt: "What most sets generative AI apart from older classification AI?",
    choices: [
      "It only labels photos as dog or not",
      "It creates new outputs like text or images",
      "It always works without the internet",
      "It never uses tokens",
    ],
    answer: 1,
    why: "Classification focuses on guessing a label. Generative AI creates new text, images, or code.",
  },
  {
    id: "llm",
    prompt: "How does a large language model (LLM) usually continue writing?",
    choices: [
      "It picks the next likely word by probability",
      "It paints by removing noise dots",
      "It always copies a human sentence exactly",
      "It finds the next hop with a MAC address",
    ],
    answer: 0,
    why: "An LLM reads lots of text, then attaches the next most probable token one by one.",
  },
  {
    id: "diffusion",
    prompt: "What does a diffusion model mainly do?",
    choices: [
      "Sort company email",
      "Remove noise to form an image",
      "Only calculate API bills",
      "Learn routing tables",
    ],
    answer: 1,
    why: "Diffusion starts from noisy dots and cleans them until a clear picture appears.",
  },
  {
    id: "pay-per-token",
    prompt: "Which pricing style is common when you wire an AI API into automation?",
    choices: [
      "A flat monthly subscription only",
      "Pay for the input and output tokens you use",
      "Bill by cable length",
      "Bill by screen pixels",
    ],
    answer: 1,
    why: "API automation usually uses pay-per-token. Subscriptions fit people chatting in a UI.",
  },
  {
    id: "cloud-power",
    prompt: "You want the strongest latest model now, with no hardware purchase. Pick:",
    choices: ["Locally hosted AI", "Cloud-hosted AI"],
    answer: 1,
    why: "Cloud AI rents huge remote computers. Low upfront cost, strong models, but needs internet and careful data handling.",
  },
  {
    id: "offline",
    prompt: "If the internet is down and you still need AI, choose:",
    choices: ["Cloud-hosted AI", "Locally hosted AI"],
    answer: 1,
    why: "Cloud needs connectivity. Offline means local.",
  },
];

const enCards: { front: string; back: string }[] = [
  {
    front: "Generative AI in one line",
    back: "Not only labeling—creating new text, images, or code.",
  },
  {
    front: "LLM",
    back: "A large language model that continues text by next-token probability.",
  },
  {
    front: "Diffusion model",
    back: "An image model that forms pictures by removing noise.",
  },
  {
    front: "Token",
    back: "The Lego brick of text for AI—and often the unit of API billing.",
  },
  {
    front: "Token billing vs subscription",
    back: "Token billing = pay for use (API). Subscription = monthly pass for chat UIs.",
  },
  {
    front: "Cloud AI",
    back: "Call a giant remote library. Powerful, low upfront cost. Needs internet; watch secrets.",
  },
  {
    front: "Local AI",
    back: "A small robot on your desk PC. Offline and private. Hardware cost and size limits.",
  },
  {
    front: "Exam trap in one line",
    back: "Secret + offline → local. No hardware + strongest model → cloud.",
  },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
