"use client";

import {
  ChoiceLadder,
  FineTuneGym,
  RagPartsVisual,
  RagPipeline,
  RagVsFtSplit,
  WeaknessHero,
} from "@/components/day2-figures";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Note } from "@/components/textbook";
import { day2Chapter } from "@/lib/i18n/day2-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay2() {
  const { locale } = useLocale();
  const c = day2Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#1a6b7a]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <WeaknessHero />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="why" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.whyTitle}</h2>
        <p className="max-w-2xl leading-8">{c.whyBody}</p>
        <div className="grid gap-3 md:grid-cols-2">
          {c.whyPoints.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <p className="max-w-2xl leading-8 font-semibold text-[#1a6b7a]">{c.whyClose}</p>
      </section>

      <section id="rag" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.ragTitle}</h2>
        <p className="max-w-2xl leading-8">{c.ragBody}</p>
        <h3 className="text-xl font-bold">{c.ragStepsTitle}</h3>
        <RagPipeline />
        <div className="grid gap-3 md:grid-cols-3">
          {c.ragSteps.map(([title, example, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h4 className="font-bold">{title}</h4>
              <p className="mt-2 text-sm font-semibold text-[#1a6b7a]">{example}</p>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <h3 className="pt-2 text-xl font-bold">{c.partsTitle}</h3>
        <RagPartsVisual />
        <div className="grid gap-3 md:grid-cols-3">
          {c.parts.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-4">
              <h4 className="font-bold">{title}</h4>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="finetune" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.ftTitle}</h2>
        <p className="max-w-2xl leading-8">{c.ftBody}</p>
        <FineTuneGym />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.ftWhenTitle}</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-7">
              {c.ftWhen.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.ftDownTitle}</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-7">
              {c.ftDown.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="compare" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">{c.compareTitle}</h2>
        <p className="max-w-2xl leading-8">{c.compareBody}</p>
        <RagVsFtSplit />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[44rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.compareHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.compareRows.map((row) => (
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
        <h3 className="pt-2 text-xl font-bold">{c.formulaTitle}</h3>
        <ChoiceLadder />
        <ol className="space-y-3">
          {c.formula.map(([title, body]) => (
            <li key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-bold">{title}</p>
              <p className="mt-1 text-sm leading-7">{body}</p>
            </li>
          ))}
        </ol>
        <Note tone="keep" title={locale === "en" ? "Hybrid" : "하이브리드"}>
          {c.hybrid}
        </Note>
        <Note tone="trap" title={c.trapTitle}>
          {c.trap}
        </Note>
        <Note tone="exam" title={c.examTitle}>
          {c.exam}
        </Note>
      </section>

      <section id="quiz" className="space-y-6">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">06</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Quiz day="day2" />
        <h3 className="pt-4 text-xl font-bold">{c.cardsTitle}</h3>
        <Flashcards day="day2" />
      </section>
    </article>
  );
}
