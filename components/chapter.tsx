"use client";

import { CloudLocalSplit, GenAIHeroVisual, TokenBlocks } from "@/components/day1-figures";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Note } from "@/components/textbook";
import { day1Chapter } from "@/lib/i18n/day1-chapter";
import { useLocale } from "@/lib/locale";

export function Chapter() {
  const { locale } = useLocale();
  const c = day1Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#1a6b7a]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <GenAIHeroVisual />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-8 text-2xl font-bold">{c.mapTitle}</h2>
        <p className="mt-2 max-w-2xl leading-8">{c.mapBody}</p>
        <div className="mt-4 max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.roadmapHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.roadmap.map((row, index) => (
                <tr
                  key={row[0]}
                  className={`border-t border-border ${index === 0 ? "bg-teal-50/80" : ""}`}
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className={`px-3 py-3 ${cellIndex === 0 ? "font-semibold" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </header>

      <section id="generative" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.genTitle}</h2>
        <p className="max-w-2xl leading-8">{c.genBody}</p>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.llmTitle}</h3>
            <p className="mt-2 text-sm leading-7">{c.llmBody}</p>
          </div>
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.diffTitle}</h3>
            <p className="mt-2 text-sm leading-7">{c.diffBody}</p>
          </div>
        </div>
      </section>

      <section id="tokens" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.tokenTitle}</h2>
        <p className="max-w-2xl leading-8">{c.tokenBody}</p>
        <TokenBlocks />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[32rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.billingHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.billing.map(([name, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="hosting" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.hostTitle}</h2>
        <p className="max-w-2xl leading-8">{c.hostBody}</p>
        <CloudLocalSplit />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[44rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.hostHead.map((head) => (
                  <th key={head || "blank"} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.hostRows.map((row) => (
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
        <Quiz day="day1" />
        <h3 className="pt-4 text-xl font-bold">{c.cardsTitle}</h3>
        <Flashcards day="day1" />
      </section>
    </article>
  );
}
