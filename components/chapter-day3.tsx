"use client";

import {
  MultimodalCiteVisual,
  PromptRecipeHero,
  SystemUserLayers,
  TemperatureDial,
  ThreeTechniquesVisual,
} from "@/components/day3-figures";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Note } from "@/components/textbook";
import { day3Chapter } from "@/lib/i18n/day3-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay3() {
  const { locale } = useLocale();
  const c = day3Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#1a6b7a]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <PromptRecipeHero />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="recipe" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.recipeTitle}</h2>
        <p className="max-w-2xl leading-8">{c.recipeBody}</p>
        <div className="grid gap-3 md:grid-cols-2">
          {c.ingredients.map(([title, tag, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <p className="text-xs font-bold tracking-wide text-[#1a6b7a]">{tag}</p>
              <h3 className="mt-1 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <h3 className="pt-2 text-xl font-bold">{c.weakStrongTitle}</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-rose-50 px-4 py-4 ring-1 ring-rose-200">
            <p className="text-sm leading-7">{c.weak}</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 px-4 py-4 ring-1 ring-emerald-200">
            <p className="text-sm leading-7">{c.strong}</p>
          </div>
        </div>
      </section>

      <section id="techniques" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.techTitle}</h2>
        <p className="max-w-2xl leading-8">{c.techBody}</p>
        <ThreeTechniquesVisual />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[48rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.techHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.techRows.map((row) => (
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
      </section>

      <section id="core" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.coreTitle}</h2>
        <SystemUserLayers />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.sysTitle}</h3>
            <p className="mt-2 text-sm leading-7">{c.sysBody}</p>
          </div>
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.userTitle}</h3>
            <p className="mt-2 text-sm leading-7">{c.userBody}</p>
          </div>
        </div>
        <h3 className="pt-2 text-xl font-bold">{c.tempTitle}</h3>
        <p className="max-w-2xl leading-8">{c.tempBody}</p>
        <TemperatureDial />
        <ul className="space-y-2 text-sm leading-7">
          <li className="rounded-2xl bg-secondary px-4 py-3">{c.tempLow}</li>
          <li className="rounded-2xl bg-secondary px-4 py-3">{c.tempHigh}</li>
        </ul>
        <h3 className="pt-2 text-xl font-bold">{c.multiTitle}</h3>
        <p className="max-w-2xl leading-8">{c.multiBody}</p>
        <MultimodalCiteVisual />
        <Note tone="trap" title={c.citeTitle}>
          {c.citeBody}
        </Note>
        <Note tone="trap" title={c.trapTitle}>
          {c.trap}
        </Note>
        <Note tone="exam" title={c.examTitle}>
          {c.exam}
        </Note>
      </section>

      <section id="quiz" className="space-y-6">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Quiz day="day3" />
        <h3 className="pt-4 text-xl font-bold">{c.cardsTitle}</h3>
        <Flashcards day="day3" />
      </section>
    </article>
  );
}
