"use client";

import Link from "next/link";
import type { DayId } from "@/lib/days";
import { dayHref } from "@/lib/days";
import { shellCopy } from "@/lib/i18n/shell";
import { useLocale } from "@/lib/locale";

type ClosedDay = Exclude<DayId, "day1" | "day2" | "day3" | "day4" | "day5" | "day6" | "day7" | "day8">;

const focusByDay: Record<ClosedDay, { ko: string; en: string }> = {
  day9: { ko: "에이전틱 AI, MCP, HITL", en: "Agentic AI, MCP, HITL" },
  day10: { ko: "전 범위 함정 포인트와 최종 점검", en: "Trap review and final check" },
};

const openDays: DayId[] = ["day1", "day2", "day3", "day4", "day5", "day6", "day7", "day8"];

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
        {openDays.map((openDay) => (
          <Link
            key={openDay}
            href={dayHref(openDay)}
            className="inline-flex rounded-full bg-paper px-4 py-2 text-sm font-semibold ring-1 ring-foreground/10"
          >
            {copy[openDay].short}
          </Link>
        ))}
      </div>
      <div id="quiz" className="sr-only">
        quiz placeholder
      </div>
    </article>
  );
}
