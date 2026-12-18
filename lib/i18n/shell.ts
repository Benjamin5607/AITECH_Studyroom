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
  comingBody: "오늘은 1일차만 열려 있습니다. 2~10일차는 같은 형식으로 이어서 업데이트됩니다.",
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
    kicker: "2일차 · 12/12",
    short: "2일차",
    title: "RAG vs 파인튜닝",
    sections: roadmapSectionsKo,
  },
  day3: {
    kicker: "3일차 · 12/13",
    short: "3일차",
    title: "프롬프트 엔지니어링",
    sections: roadmapSectionsKo,
  },
  day4: {
    kicker: "4일차 · 12/14",
    short: "4일차",
    title: "AI 보안",
    sections: roadmapSectionsKo,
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
    score: () => "1일차 점수",
    perfect: () =>
      "이번 라운드를 모두 맞혔다. 로컬 AI·토큰·클라우드 vs 로컬만 내일 한 번 더 말하면 된다.",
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
  comingBody: "Only Day 1 is live today. Days 2–10 will follow in the same format.",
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
    kicker: "Day 2 · Dec 12",
    short: "Day 2",
    title: "RAG vs fine-tuning",
    sections: roadmapSectionsEn,
  },
  day3: {
    kicker: "Day 3 · Dec 13",
    short: "Day 3",
    title: "Prompt engineering",
    sections: roadmapSectionsEn,
  },
  day4: {
    kicker: "Day 4 · Dec 14",
    short: "Day 4",
    title: "AI security",
    sections: roadmapSectionsEn,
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
    score: () => "Day 1 score",
    perfect: () =>
      "You got this round. Say local AI, tokens, and cloud vs local once more tomorrow.",
    again: "The explanation on a miss is today's point. Retry only those and the sentence sticks.",
  },
};

export function shellCopy(locale: Locale) {
  return locale === "en" ? en : ko;
}
