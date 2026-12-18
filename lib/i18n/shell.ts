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
  comingBody: "1~4일차가 열려 있습니다. 5~10일차는 같은 형식으로 이어서 업데이트됩니다.",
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
    kicker: "5일차 · 12/15",
    short: "5일차",
    title: "윤리·편향·환각",
    sections: roadmapSectionsKo,
  },
  day6: {
    kicker: "6일차 · 12/16",
    short: "6일차",
    title: "데이터 분석",
    sections: roadmapSectionsKo,
  },
  day7: {
    kicker: "7일차 · 12/17",
    short: "7일차",
    title: "개발과 자동화",
    sections: roadmapSectionsKo,
  },
  day8: {
    kicker: "8일차 · 12/18",
    short: "8일차",
    title: "API·디버깅",
    sections: roadmapSectionsKo,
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
      day === "day2"
        ? "2일차 점수"
        : day === "day3"
          ? "3일차 점수"
          : day === "day4"
            ? "4일차 점수"
            : "1일차 점수",
    perfect: (day) =>
      day === "day2"
        ? "이번 라운드를 모두 맞혔다. RAG는 오픈북, 파인튜닝은 뇌 훈련—내일 한 번 더 말하면 된다."
        : day === "day3"
          ? "이번 라운드를 모두 맞혔다. 4재료·퓨샷·CoT·출처 제약만 내일 한 번 더 말하면 된다."
          : day === "day4"
            ? "이번 라운드를 모두 맞혔다. 간접 인젝션·최소 권한·데이터 오염만 내일 한 번 더 말하면 된다."
            : "이번 라운드를 모두 맞혔다. 로컬 AI·토큰·클라우드 vs 로컬만 내일 한 번 더 말하면 된다.",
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
  comingBody: "Days 1–4 are live. Days 5–10 will follow in the same format.",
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
    kicker: "Day 5 · Dec 15",
    short: "Day 5",
    title: "Ethics, bias, hallucination",
    sections: roadmapSectionsEn,
  },
  day6: {
    kicker: "Day 6 · Dec 16",
    short: "Day 6",
    title: "Data research",
    sections: roadmapSectionsEn,
  },
  day7: {
    kicker: "Day 7 · Dec 17",
    short: "Day 7",
    title: "Dev & automation",
    sections: roadmapSectionsEn,
  },
  day8: {
    kicker: "Day 8 · Dec 18",
    short: "Day 8",
    title: "API & debugging",
    sections: roadmapSectionsEn,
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
      day === "day2"
        ? "Day 2 score"
        : day === "day3"
          ? "Day 3 score"
          : day === "day4"
            ? "Day 4 score"
            : "Day 1 score",
    perfect: (day) =>
      day === "day2"
        ? "You got this round. RAG is open book, fine-tuning rewires the brain—say it once more tomorrow."
        : day === "day3"
          ? "You got this round. Four ingredients, few-shot, CoT, and citation constraints—say them once more tomorrow."
          : day === "day4"
            ? "You got this round. Indirect injection, least privilege, and data poisoning—say them once more tomorrow."
            : "You got this round. Say local AI, tokens, and cloud vs local once more tomorrow.",
    again: "The explanation on a miss is today's point. Retry only those and the sentence sticks.",
  },
};

export function shellCopy(locale: Locale) {
  return locale === "en" ? en : ko;
}
