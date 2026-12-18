import type { DayId } from "@/lib/days";
import { dayHref } from "@/lib/days";
import type { Locale } from "@/lib/locale";

export type Section = { id: string; label: string };

export type DayShell = {
  kicker: string;
  short: string;
  title: string;
  sections: Section[];
};

export type ShellCopy = {
  brand: string;
  language: string;
  skip: string;
  daysNav: string;
  toc: string;
  progress: string;
  sectionCount: (seen: number, total: number) => string;
  clear: string;
  print: string;
  comingSoon: string;
  comingBody: string;
  days: { id: DayId; href: string; label: string }[];
  day1: DayShell;
  day2: DayShell;
  day3: DayShell;
  day4: DayShell;
  day5: DayShell;
  day6: DayShell;
  day7: DayShell;
  day8: DayShell;
  day9: DayShell;
  day10: DayShell;
  quiz: {
    front: string;
    back: string;
    prevCard: string;
    nextCard: string;
    correctCount: (n: number) => string;
    choices: string;
    seeScore: string;
    nextQuestion: string;
    restart: string;
    wrongOnly: string;
    best: (best: number, total: number) => string;
    score: (day: string) => string;
    perfect: (day: string) => string;
    again: string;
  };
};

function dayNav(locale: Locale): ShellCopy["days"] {
  const labels =
    locale === "en"
      ? ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7", "Day 8", "Day 9", "Day 10"]
      : ["1일차", "2일차", "3일차", "4일차", "5일차", "6일차", "7일차", "8일차", "9일차", "10일차"];
  return (["day1", "day2", "day3", "day4", "day5", "day6", "day7", "day8", "day9", "day10"] as DayId[]).map(
    (id, index) => ({
      id,
      href: dayHref(id),
      label: labels[index],
    }),
  );
}

const roadmapSectionsKo: Section[] = [
  { id: "open", label: "준비 중" },
  { id: "quiz", label: "퀴즈" },
];

const roadmapSectionsEn: Section[] = [
  { id: "open", label: "Coming soon" },
  { id: "quiz", label: "Quiz" },
];

const ko: ShellCopy = {
  brand: "Cisco 810-110 AITECH",
  language: "언어",
  skip: "본문으로",
  daysNav: "일차",
  toc: "교재 목차",
  progress: "읽은 절",
  sectionCount: (seen, total) => `${seen} / ${total} 절`,
  clear: "읽은 표시 지우기",
  print: "인쇄",
  comingSoon: "아직 열리지 않은 일차",
  comingBody: "1~8일차가 열려 있습니다. 9~10일차는 같은 형식으로 이어서 업데이트됩니다.",
  days: dayNav("ko"),
  day1: {
    kicker: "1일차 교재 · 12/11",
    short: "1일차",
    title: "AITECH 1일차",
    sections: [
      { id: "open", label: "시험 지도" },
      { id: "generative", label: "생성형 AI" },
      { id: "tokens", label: "토큰과 요금" },
      { id: "hosting", label: "클라우드 vs 로컬" },
      { id: "quiz", label: "미니 퀴즈" },
    ],
  },
  day2: {
    kicker: "2일차 교재 · 12/12",
    short: "2일차",
    title: "AITECH 2일차",
    sections: [
      { id: "open", label: "오늘 지도" },
      { id: "why", label: "왜 따로 공부?" },
      { id: "rag", label: "RAG 오픈북" },
      { id: "finetune", label: "파인튜닝" },
      { id: "compare", label: "비교·선택" },
      { id: "quiz", label: "미니 퀴즈" },
    ],
  },
  day3: {
    kicker: "3일차 교재 · 12/13",
    short: "3일차",
    title: "AITECH 3일차",
    sections: [
      { id: "open", label: "오늘 지도" },
      { id: "recipe", label: "4가지 재료" },
      { id: "techniques", label: "3대 기법" },
      { id: "core", label: "온도·시스템" },
      { id: "quiz", label: "미니 퀴즈" },
    ],
  },
  day4: {
    kicker: "4일차 교재 · 12/14",
    short: "4일차",
    title: "AITECH 4일차",
    sections: [
      { id: "open", label: "말장난 해킹" },
      { id: "kinds", label: "직접 vs 간접" },
      { id: "cousins", label: "짝꿍 공격" },
      { id: "shields", label: "4가지 방패" },
      { id: "quiz", label: "미니 퀴즈" },
    ],
  },
  day5: {
    kicker: "5일차 교재 · 12/15",
    short: "5일차",
    title: "AITECH 5일차",
    sections: [
      { id: "open", label: "오늘 지도" },
      { id: "bias", label: "편향" },
      { id: "hallucination", label: "환각·컷오프" },
      { id: "privacy", label: "PII" },
      { id: "governance", label: "거버넌스" },
      { id: "quiz", label: "미니 퀴즈" },
    ],
  },
  day6: {
    kicker: "6일차 교재 · 12/16",
    short: "6일차",
    title: "AITECH 6일차",
    sections: [
      { id: "open", label: "오늘 지도" },
      { id: "clean", label: "정제·표준화" },
      { id: "eda", label: "EDA" },
      { id: "traps", label: "두 함정" },
      { id: "research", label: "초안" },
      { id: "quiz", label: "미니 퀴즈" },
    ],
  },
  day7: {
    kicker: "7일차 교재 · 12/17",
    short: "7일차",
    title: "AITECH 7일차",
    sections: [
      { id: "open", label: "오늘 지도" },
      { id: "sdlc", label: "SDLC" },
      { id: "concepts", label: "뼈대·가짜 데이터" },
      { id: "caution", label: "맹신 금지" },
      { id: "quiz", label: "미니 퀴즈" },
    ],
  },
  day8: {
    kicker: "8일차 교재 · 12/18",
    short: "8일차",
    title: "AITECH 8일차",
    sections: [
      { id: "open", label: "오늘 지도" },
      { id: "api", label: "API" },
      { id: "debug", label: "디버깅" },
      { id: "cicd", label: "CI/CD" },
      { id: "quiz", label: "미니 퀴즈" },
    ],
  },
  day9: {
    kicker: "9일차 · 12/19",
    short: "9일차",
    title: "에이전틱 AI",
    sections: roadmapSectionsKo,
  },
  day10: {
    kicker: "10일차 · 12/20",
    short: "10일차",
    title: "전 범위 총정리",
    sections: roadmapSectionsKo,
  },
  quiz: {
    front: "앞면",
    back: "뒷면",
    prevCard: "이전 카드",
    nextCard: "다음 카드",
    correctCount: (n) => `맞힌 개수 ${n}`,
    choices: "보기",
    seeScore: "점수 보기",
    nextQuestion: "다음 문제",
    restart: "처음부터 다시",
    wrongOnly: "오답만 다시",
    best: (best, total) => `이 브라우저에서 가장 높았던 점수 ${best} / ${total}`,
    score: (day) =>
      ({
        day1: "1일차 점수",
        day2: "2일차 점수",
        day3: "3일차 점수",
        day4: "4일차 점수",
        day5: "5일차 점수",
        day6: "6일차 점수",
        day7: "7일차 점수",
        day8: "8일차 점수",
      })[day] ?? "1일차 점수",
    perfect: (day) =>
      ({
        day1: "이번 라운드를 모두 맞혔다. 로컬 AI·토큰·클라우드 vs 로컬만 내일 한 번 더 말하면 된다.",
        day2: "이번 라운드를 모두 맞혔다. RAG는 오픈북, 파인튜닝은 뇌 훈련—내일 한 번 더 말하면 된다.",
        day3: "이번 라운드를 모두 맞혔다. 4재료·퓨샷·CoT·출처 제약만 내일 한 번 더 말하면 된다.",
        day4: "이번 라운드를 모두 맞혔다. 간접 인젝션·최소 권한·데이터 오염만 내일 한 번 더 말하면 된다.",
        day5: "이번 라운드를 모두 맞혔다. 마스킹·설명 가능성·사람 책임만 내일 한 번 더 말하면 된다.",
        day6: "이번 라운드를 모두 맞혔다. 집계 편향·상관은 인과가 아님·날짜 표준화만 내일 한 번 더 말하면 된다.",
        day7: "이번 라운드를 모두 맞혔다. 합성 데이터·스캐폴딩·사람 리뷰만 내일 한 번 더 말하면 된다.",
        day8: "이번 라운드를 모두 맞혔다. 코드로 추출·디버그 증거 4가지·회귀 테스트 먼저만 내일 한 번 더 말하면 된다.",
      })[day] ?? "이번 라운드를 모두 맞혔다.",
    again: "틀린 문항의 해설이 오늘 장의 핵심이다. 오답만 다시 풀면 그 문장이 남는다.",
  },
};

const en: ShellCopy = {
  brand: "Cisco 810-110 AITECH",
  language: "Language",
  skip: "Skip to content",
  daysNav: "Day",
  toc: "Contents",
  progress: "Sections read",
  sectionCount: (seen, total) => `${seen} / ${total} sections`,
  clear: "Clear read marks",
  print: "Print",
  comingSoon: "This day is not open yet",
  comingBody: "Days 1–8 are live. Days 9–10 will follow in the same format.",
  days: dayNav("en"),
  day1: {
    kicker: "Day 1 notes · Dec 11",
    short: "Day 1",
    title: "AITECH Day 1",
    sections: [
      { id: "open", label: "Exam map" },
      { id: "generative", label: "Generative AI" },
      { id: "tokens", label: "Tokens & pricing" },
      { id: "hosting", label: "Cloud vs local" },
      { id: "quiz", label: "Mini quiz" },
    ],
  },
  day2: {
    kicker: "Day 2 notes · Dec 12",
    short: "Day 2",
    title: "AITECH Day 2",
    sections: [
      { id: "open", label: "Today’s map" },
      { id: "why", label: "Why extra study?" },
      { id: "rag", label: "RAG open book" },
      { id: "finetune", label: "Fine-tuning" },
      { id: "compare", label: "Compare & choose" },
      { id: "quiz", label: "Mini quiz" },
    ],
  },
  day3: {
    kicker: "Day 3 notes · Dec 13",
    short: "Day 3",
    title: "AITECH Day 3",
    sections: [
      { id: "open", label: "Today’s map" },
      { id: "recipe", label: "Four ingredients" },
      { id: "techniques", label: "Three techniques" },
      { id: "core", label: "Temp & system" },
      { id: "quiz", label: "Mini quiz" },
    ],
  },
  day4: {
    kicker: "Day 4 notes · Dec 14",
    short: "Day 4",
    title: "AITECH Day 4",
    sections: [
      { id: "open", label: "Word-trick hack" },
      { id: "kinds", label: "Direct vs indirect" },
      { id: "cousins", label: "Look-alike attacks" },
      { id: "shields", label: "Four shields" },
      { id: "quiz", label: "Mini quiz" },
    ],
  },
  day5: {
    kicker: "Day 5 notes · Dec 15",
    short: "Day 5",
    title: "AITECH Day 5",
    sections: [
      { id: "open", label: "Today’s map" },
      { id: "bias", label: "Bias" },
      { id: "hallucination", label: "Hallucination" },
      { id: "privacy", label: "PII" },
      { id: "governance", label: "Governance" },
      { id: "quiz", label: "Mini quiz" },
    ],
  },
  day6: {
    kicker: "Day 6 notes · Dec 16",
    short: "Day 6",
    title: "AITECH Day 6",
    sections: [
      { id: "open", label: "Today’s map" },
      { id: "clean", label: "Clean & standardize" },
      { id: "eda", label: "EDA" },
      { id: "traps", label: "Two traps" },
      { id: "research", label: "Drafts" },
      { id: "quiz", label: "Mini quiz" },
    ],
  },
  day7: {
    kicker: "Day 7 notes · Dec 17",
    short: "Day 7",
    title: "AITECH Day 7",
    sections: [
      { id: "open", label: "Today’s map" },
      { id: "sdlc", label: "SDLC" },
      { id: "concepts", label: "Scaffold & fake data" },
      { id: "caution", label: "No blind trust" },
      { id: "quiz", label: "Mini quiz" },
    ],
  },
  day8: {
    kicker: "Day 8 notes · Dec 18",
    short: "Day 8",
    title: "AITECH Day 8",
    sections: [
      { id: "open", label: "Today’s map" },
      { id: "api", label: "API" },
      { id: "debug", label: "Debugging" },
      { id: "cicd", label: "CI/CD" },
      { id: "quiz", label: "Mini quiz" },
    ],
  },
  day9: {
    kicker: "Day 9 · Dec 19",
    short: "Day 9",
    title: "Agentic AI",
    sections: roadmapSectionsEn,
  },
  day10: {
    kicker: "Day 10 · Dec 20",
    short: "Day 10",
    title: "Full review",
    sections: roadmapSectionsEn,
  },
  quiz: {
    front: "Front",
    back: "Back",
    prevCard: "Previous card",
    nextCard: "Next card",
    correctCount: (n) => `Correct ${n}`,
    choices: "Choices",
    seeScore: "See score",
    nextQuestion: "Next question",
    restart: "Start over",
    wrongOnly: "Retry missed",
    best: (best, total) => `Best score in this browser: ${best} / ${total}`,
    score: (day) =>
      ({
        day1: "Day 1 score",
        day2: "Day 2 score",
        day3: "Day 3 score",
        day4: "Day 4 score",
        day5: "Day 5 score",
        day6: "Day 6 score",
        day7: "Day 7 score",
        day8: "Day 8 score",
      })[day] ?? "Day 1 score",
    perfect: (day) =>
      ({
        day1: "You got this round. Say local AI, tokens, and cloud vs local once more tomorrow.",
        day2: "You got this round. RAG is open book, fine-tuning rewires the brain—say it once more tomorrow.",
        day3: "You got this round. Four ingredients, few-shot, CoT, and citation constraints—say them once more tomorrow.",
        day4: "You got this round. Indirect injection, least privilege, and data poisoning—say them once more tomorrow.",
        day5: "You got this round. Masking, explainability, and human accountability—say them once more tomorrow.",
        day6: "You got this round. Aggregation bias, correlation is not cause, and date standardization—say them once more tomorrow.",
        day7: "You got this round. Synthetic data, scaffolding, and human review—say them once more tomorrow.",
        day8: "You got this round. Parse in code, four debug clues, and regression tests first—say them once more tomorrow.",
      })[day] ?? "You got this round.",
    again: "The explanation on a miss is today's point. Retry only those and the sentence sticks.",
  },
};

export function shellCopy(locale: Locale) {
  return locale === "en" ? en : ko;
}
