"use client";

import Link from "next/link";
import type { DayId } from "@/lib/days";
import { shellCopy } from "@/lib/i18n/shell";
import { useLocale } from "@/lib/locale";

type ClosedDay = Exclude<DayId, "day1" | "day2" | "day3" | "day4">;

const focusByDay: Record<ClosedDay, { ko: string; en: string }> = {
  day5: { ko: "윤리, 편향, 환각, 프라이버시", en: "Ethics, bias, hallucination, privacy" },
  day6: { ko: "EDA와 집계 편향", en: "EDA and aggregation bias" },
  day7: { ko: "SDLC와 AI 코드 생성", en: "SDLC and AI code generation" },
  day8: { ko: "API 연동, 디버깅, 리뷰·테스트", en: "APIs, debugging, review and tests" },
  day9: { ko: "에이전틱 AI, MCP, HITL", en: "Agentic AI, MCP, HITL" },
  day10: { ko: "전 범위 함정 포인트와 최종 점검", en: "Trap review and final check" },
};

export function ComingSoon({ day }: { day: ClosedDay }) {
  const { locale } = useLocale();
  const copy = shellCopy(locale);
  const page = copy[day];
  const focus = focusByDay[day][locale];

  return (
    <article id="open" className="rounded-[28px] bg-paper px-5 py-10 ring-1 ring-foreground/10 sm:px-8">
      <p className="text-sm font-semibold tracking-wide text-[#1a6b7a]">{page.kicker}</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{page.title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{copy.comingBody}</p>
      <div className="mt-6 rounded-2xl bg-secondary px-4 py-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">{copy.comingSoon}</p>
        <p className="mt-2 font-semibold">{focus}</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/"
          className="inline-flex rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          {locale === "en" ? "Open Day 1" : "1일차 열기"}
        </Link>
        <Link
          href="/day/2/"
          className="inline-flex rounded-full bg-paper px-4 py-2 text-sm font-semibold ring-1 ring-foreground/10"
        >
          {locale === "en" ? "Open Day 2" : "2일차 열기"}
        </Link>
        <Link
          href="/day/3/"
          className="inline-flex rounded-full bg-paper px-4 py-2 text-sm font-semibold ring-1 ring-foreground/10"
        >
          {locale === "en" ? "Open Day 3" : "3일차 열기"}
        </Link>
        <Link
          href="/day/4/"
          className="inline-flex rounded-full bg-paper px-4 py-2 text-sm font-semibold ring-1 ring-foreground/10"
        >
          {locale === "en" ? "Open Day 4" : "4일차 열기"}
        </Link>
      </div>
      <div id="quiz" className="sr-only">
        quiz placeholder
      </div>
    </article>
  );
}
