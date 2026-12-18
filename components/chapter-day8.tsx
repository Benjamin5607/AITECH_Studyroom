"use client";

import { ApiArt, BeltArt } from "@/components/day8-figures";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Note } from "@/components/textbook";
import { day8Chapter } from "@/lib/i18n/day8-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay8() {
  const { locale } = useLocale();
  const c = day8Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#1a6b7a]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="api" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.apiTitle}</h2>
        <p className="max-w-2xl leading-8">{c.apiBody}</p>
        <ApiArt />
        <div className="grid gap-3 md:grid-cols-3">
          {c.apiRules.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="debug" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.debugTitle}</h2>
        <p className="max-w-2xl leading-8">{c.debugBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.debugHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.debugRows.map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="trap" title={locale === "en" ? "If a key leaked" : "키가 새면"}>
          {c.leak}
        </Note>
      </section>

      <section id="cicd" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.cicdTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cicdBody}</p>
        <BeltArt />
        <div className="grid gap-3 md:grid-cols-2">
          {c.gates.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-4">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <Note tone="exam" title={c.examTitle}>
          {c.exam}
        </Note>
      </section>

      <section id="quiz" className="space-y-6">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Quiz day="day8" />
        <h3 className="pt-4 text-xl font-bold">{c.cardsTitle}</h3>
        <Flashcards day="day8" />
      </section>
    </article>
  );
}
