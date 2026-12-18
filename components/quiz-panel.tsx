"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { cardsFor as day1Cards, questionsFor as day1Questions } from "@/lib/day1";
import { cardsFor as day2Cards, questionsFor as day2Questions } from "@/lib/day2";
import { cardsFor as day3Cards, questionsFor as day3Questions } from "@/lib/day3";
import { cardsFor as day4Cards, questionsFor as day4Questions } from "@/lib/day4";
import { cardsFor as day5Cards, questionsFor as day5Questions } from "@/lib/day5";
import { cardsFor as day6Cards, questionsFor as day6Questions } from "@/lib/day6";
import { cardsFor as day7Cards, questionsFor as day7Questions } from "@/lib/day7";
import { cardsFor as day8Cards, questionsFor as day8Questions } from "@/lib/day8";
import type { DayId } from "@/lib/days";
import { shellCopy } from "@/lib/i18n/shell";
import { useLocale, type Locale } from "@/lib/locale";
import { progressStore } from "@/lib/progress";

type ContentDay = "day1" | "day2" | "day3" | "day4" | "day5" | "day6" | "day7" | "day8";

const questionBanks = {
  day1: day1Questions,
  day2: day2Questions,
  day3: day3Questions,
  day4: day4Questions,
  day5: day5Questions,
  day6: day6Questions,
  day7: day7Questions,
  day8: day8Questions,
} as const;

const cardBanks = {
  day1: day1Cards,
  day2: day2Cards,
  day3: day3Cards,
  day4: day4Cards,
  day5: day5Cards,
  day6: day6Cards,
  day7: day7Cards,
  day8: day8Cards,
} as const;

function asContentDay(day: string): ContentDay {
  return day in questionBanks ? (day as ContentDay) : "day1";
}

function questionsForDay(day: ContentDay, locale: Locale) {
  return questionBanks[day](locale);
}

function cardsForDay(day: ContentDay, locale: Locale) {
  return cardBanks[day](locale);
}

export function Flashcards({ day = "day1" }: { day?: ContentDay | DayId | string }) {
  const { locale } = useLocale();
  const copy = shellCopy(locale).quiz;
  const contentDay = asContentDay(day);
  const deck = cardsForDay(contentDay, locale);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [locale, contentDay]);

  const card = deck[index] ?? deck[0];

  return (
    <div>
      <ol className="print-only space-y-3">
        {deck.map((item, cardIndex) => (
          <li key={item.front} className="question">
            <p className="font-semibold">
              {cardIndex + 1}. {item.front}
            </p>
            <p className="mt-1">{item.back}</p>
          </li>
        ))}
      </ol>
      <div className="print:hidden">
        <button
          type="button"
          onClick={() => setFlipped((value) => !value)}
          className="min-h-40 w-full rounded-2xl bg-paper px-5 py-6 text-left ring-1 ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-pressed={flipped}
        >
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            {flipped ? copy.back : copy.front} · {index + 1} / {deck.length}
          </p>
          <p className="mt-3 text-lg leading-8 font-semibold">{flipped ? card.back : card.front}</p>
        </button>
        <div className="mt-3 flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setFlipped(false);
              setIndex((value) => (value + deck.length - 1) % deck.length);
            }}
          >
            {copy.prevCard}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setFlipped(false);
              setIndex((value) => (value + 1) % deck.length);
            }}
          >
            {copy.nextCard}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function Quiz({ day = "day1" }: { day?: ContentDay | DayId | string }) {
  const { locale } = useLocale();
  const copy = shellCopy(locale).quiz;
  const contentDay = asContentDay(day);
  const bank = questionsForDay(contentDay, locale);
  const store = progressStore(contentDay);
  const fullDeck = bank.map((_, index) => index);
  const [deck, setDeck] = useState<number[]>(fullDeck);
  const [cursor, setCursor] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const best = useSyncExternalStore(store.subscribe, store.getBest, store.getServerBest);

  useEffect(() => {
    setDeck(bank.map((_, index) => index));
    setCursor(0);
    setPicked(null);
    setCorrect(0);
    setMissed([]);
    setDone(false);
  }, [locale, contentDay, bank.length]);

  const question = bank[deck[cursor]] ?? bank[0];
  const total = deck.length;

  function choose(choice: number) {
    if (picked !== null || done) return;
    setPicked(choice);
    if (choice === question.answer) {
      setCorrect((value) => value + 1);
    } else {
      setMissed((value) => [...value, deck[cursor]]);
    }
  }

  function next() {
    if (cursor + 1 >= total) {
      const score = correct;
      setDone(true);
      if (deck.length === bank.length) {
        store.saveBest(score);
      }
      return;
    }
    setCursor((value) => value + 1);
    setPicked(null);
  }

  function retry(onlyWrong: boolean) {
    const nextDeck = onlyWrong && missed.length > 0 ? missed : fullDeck;
    setDeck(nextDeck);
    setCursor(0);
    setPicked(null);
    setCorrect(0);
    setMissed([]);
    setDone(false);
  }

  const printed = (
    <ol className="print-only space-y-4">
      {bank.map((item, index) => (
        <li key={item.id} className="question">
          <p className="font-semibold">
            {index + 1}. {item.prompt}
          </p>
          <ul className="mt-1 space-y-0.5 pl-4">
            {item.choices.map((choice, choiceIndex) => (
              <li key={choice}>
                {choiceIndex + 1}. {choice}
                {choiceIndex === item.answer ? " ✓" : ""}
              </li>
            ))}
          </ul>
          <p className="mt-1 text-sm">{item.why}</p>
        </li>
      ))}
    </ol>
  );

  if (done) {
    return (
      <div>
        {printed}
        <div className="print:hidden rounded-2xl bg-paper p-5 ring-1 ring-foreground/10">
          <p className="text-sm text-muted-foreground">{copy.score(contentDay)}</p>
          <p className="mt-1 text-4xl font-bold tabular-nums">
            {correct}
            <span className="text-xl font-semibold text-muted-foreground"> / {total}</span>
          </p>
          <p className="mt-3 text-sm leading-6">
            {correct === total ? copy.perfect(contentDay) : copy.again}
          </p>
          {best !== null ? (
            <p className="mt-2 text-sm text-muted-foreground">{copy.best(best, bank.length)}</p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="button" onClick={() => retry(false)}>
              {copy.restart}
            </Button>
            {missed.length > 0 ? (
              <Button type="button" variant="outline" onClick={() => retry(true)}>
                {copy.wrongOnly}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {printed}
      <div className="print:hidden rounded-2xl bg-paper p-4 ring-1 ring-foreground/10 sm:p-5">
        <p className="text-sm text-muted-foreground">
          {cursor + 1} / {total}
          <span className="ml-3">{copy.correctCount(correct)}</span>
        </p>
        <h3 className="mt-2 text-lg leading-7 font-bold">{question.prompt}</h3>
        <div className="mt-4 grid gap-2" role="group" aria-label={copy.choices}>
          {question.choices.map((choice, index) => {
            const revealed = picked !== null;
            const isAnswer = index === question.answer;
            const isPicked = index === picked;
            return (
              <Button
                key={choice}
                type="button"
                variant="outline"
                className={`h-auto min-h-11 justify-start px-3 py-3 text-left leading-6 whitespace-normal ${
                  revealed && isAnswer
                    ? "border-emerald-800 bg-emerald-100 text-emerald-950 disabled:opacity-100"
                    : revealed && isPicked
                      ? "border-red-800 bg-red-100 text-red-950 disabled:opacity-100"
                      : ""
                }`}
                disabled={revealed}
                onClick={() => choose(index)}
              >
                <span className="mr-2 font-semibold tabular-nums">{index + 1}.</span>
                {choice}
              </Button>
            );
          })}
        </div>
        {picked !== null ? (
          <div className="mt-4">
            <p className="text-sm leading-7">{question.why}</p>
            <Button type="button" className="mt-3" onClick={next}>
              {cursor + 1 === total ? copy.seeScore : copy.nextQuestion}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
