import type { Locale } from "@/lib/locale";

export type Day6Chapter = {
  eyebrow: string;
  title: string;
  lede: string;
  cards: [string, string][];
  cleanTitle: string;
  cleanBody: string;
  cleanPoints: [string, string][];
  cleanTrap: string;
  edaTitle: string;
  edaBody: string;
  edaPoints: [string, string][];
  trapTitle: string;
  trapBody: string;
  trapHead: string[];
  trapRows: [string, string, string, string][];
  bonusTitle: string;
  bonusBody: string;
  bonusCaution: string;
  examTitle: string;
  exam: string;
  quizTitle: string;
  quizBody: string;
  cardsTitle: string;
};

const ko: Day6Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 6 · 12/16",
  title: "데이터 탐정 — 정제, EDA, 두 함정",
  lede:
    "Domain 4 Data Research & Analysis(10%). AI를 데이터 탐정으로 쓰는 3단계와, 평균에 속는 집계 편향·같이 움직인다고 원인인 줄 아는 착각을 정리합니다.",
  cards: [
    ["오늘 비중", "Data Research 10%"],
    ["첫 문장", "Garbage In, Garbage Out"],
    ["함정 둘", "집계 편향 · 상관 ≠ 인과"],
  ],
  cleanTitle: "1단계: 청소와 변신",
  cleanBody: "흙 묻은 채소를 씻고 썰어야 요리가 됩니다. 지저분한 데이터를 그대로 넣으면 AI도 엉뚱한 답을 냅니다.",
  cleanPoints: [
    ["정제 Data Cleaning", "빈칸(N/A, 결측치)을 채우거나 빼고, 중복과 오타를 지웁니다."],
    ["변환·표준화", "12/05, 2024년 12월 5일, Dec 5를 모두 2024-12-05처럼 하나의 규칙으로 맞춥니다."],
  ],
  cleanTrap: "AI가 정리해 줘도 사람이 최종 확인해야 합니다. 이름·전화번호 같은 PII는 넣기 전에 가립니다.",
  edaTitle: "2단계: EDA, 탐정 놀이",
  edaBody: "결론 전에 돋보기로 현장의 생김새를 먼저 봅니다.",
  edaPoints: [
    ["패턴과 추세", "매주 금요일 오후 접속자가 2배가 되는 것처럼 반복 규칙을 찾습니다."],
    ["이상치", "1만 원 가게에 9,999만 원 한 줄처럼, 혼자 튀어나온 수상한 값입니다."],
    ["시각화와 요약", "막대·꺾은선·산점도로 숫자 표를 한눈에 보게 합니다."],
  ],
  trapTitle: "3단계: 속지 말 함정 둘",
  trapBody: "4번 영역에서 가장 많이 틀리는 통계 함정입니다.",
  trapHead: ["함정", "쉬운 비유", "왜 위험할까", "해결"],
  trapRows: [
    [
      "집계 편향",
      "반 평균만 보고 다들 잘한다고 착각",
      "A지역 100점 + B지역 40점이 평균 70으로 가려짐",
      "지역·연령·지점별로 쪼개서 비교",
    ],
    [
      "상관 ≠ 인과",
      "아이스크림이 선글라스를 팔리게 했다고 착각",
      "같이 움직여도 원인은 더운 날씨일 수 있음",
      "힌트일 뿐, 추가 실험·검증으로 원인을 밝힘",
    ],
  ],
  bonusTitle: "리서치와 형식 무관 초안",
  bonusBody:
    "회의 녹음, 메모, 이메일, 엑셀처럼 형식이 제각각인 자료를 던져 “임원 보고서 초안”을 시키는 활용입니다. 아이디어를 넓히고 긴 글을 요약하는 데는 강합니다.",
  bonusCaution: "환각 때문에 최종 수치와 인용구는 반드시 원본과 대조합니다.",
  examTitle: "오늘 시험에 남길 문장",
  exam: "씻고 형식을 맞춘 뒤 탐정처럼 보고, 평균은 쪼개고, 같이 움직인다고 원인으로 단정하지 않는다.",
  quizTitle: "오늘의 3학년 미니 퀴즈",
  quizBody: "Q1·Q2·Q3가 핵심입니다. 맞히면 카드로 한 번 더 복습하세요.",
  cardsTitle: "오늘 카드",
};

const en: Day6Chapter = {
  eyebrow: "Cisco 810-110 AITECH · Day 6 · Dec 16",
  title: "Data detective — clean, explore, two traps",
  lede:
    "Domain 4 Data Research & Analysis (10%). Three steps for using AI as a data detective, plus aggregation bias and the correlation trap.",
  cards: [
    ["Today's weight", "Data Research 10%"],
    ["First line", "Garbage in, garbage out"],
    ["Two traps", "Aggregation bias · correlation ≠ cause"],
  ],
  cleanTitle: "Step 1: wash and reshape",
  cleanBody: "You wash vegetables before cooking. Dirty data makes the model answer nonsense.",
  cleanPoints: [
    ["Cleaning", "Fill or drop missing cells, and remove duplicates and typos."],
    ["Transformation & standardization", "Turn 12/05, “December 5, 2024”, and Dec 5 into 2024-12-05."],
  ],
  cleanTrap: "Even when AI cleans, a human verifies. Mask names and phone numbers before they go in.",
  edaTitle: "Step 2: EDA, detective work",
  edaBody: "Look at the shape of the scene before you announce a verdict.",
  edaPoints: [
    ["Patterns and trends", "Friday afternoons double the server traffic, every week."],
    ["Outliers", "A 99,990,000 charge in a shop that usually sees about 10,000."],
    ["Charts and summaries", "Bars, lines, and scatter plots so the table is visible at a glance."],
  ],
  trapTitle: "Step 3: two traps",
  trapBody: "These are the statistics mistakes this domain loves.",
  trapHead: ["Trap", "Kid metaphor", "Why it hurts", "Fix"],
  trapRows: [
    [
      "Aggregation bias",
      "Class average says everyone is fine",
      "Region A at 100 and region B at 40 become a calm 70",
      "Split by region, age, or store",
    ],
    [
      "Correlation ≠ causation",
      "Ice cream made the sunglasses sell",
      "They move together because of the heat",
      "Treat it as a hint and test the real cause",
    ],
  ],
  bonusTitle: "Research and format-agnostic drafts",
  bonusBody:
    "Throw transcripts, notes, email, and sheets at the model and ask for an executive-report draft. It is strong at brainstorming and summarizing.",
  bonusCaution: "Hallucination means final numbers and quotations still get checked against the source.",
  examTitle: "Sentence to keep for the exam",
  exam: "Clean and standardize, explore like a detective, split the average, and do not call a coincidence a cause.",
  quizTitle: "Today’s grade-3 mini quiz",
  quizBody: "Q1–Q3 are the core. Then review with cards.",
  cardsTitle: "Today’s cards",
};

export function day6Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
