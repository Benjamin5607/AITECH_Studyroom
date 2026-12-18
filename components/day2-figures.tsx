"use client";

import { StudyArt } from "@/components/study-figure";
import { useLocale } from "@/lib/locale";

const copy = {
  ko: {
    weakKicker: "WHY EXTRA STUDY?",
    weakTitle: "똑똑해도 두 가지 약점",
    cutoff: "지식 컷오프",
    cutoffBody: "어제 뉴스·사내 비밀은 모름",
    hallu: "환각",
    halluBody: "모를 때 그럴듯하게 지어냄",
    fix: "고치는 길 → RAG · 파인튜닝",
    ragKicker: "RAG PIPELINE",
    ragTitle: "오픈북 3단계",
    steps: [
      { tag: "1 · Retrieval", title: "검색", body: "휴가 규정 페이지만 쏙" },
      { tag: "2 · Augmented", title: "증강", body: "문서 + 질문을 붙여 전달" },
      { tag: "3 · Generation", title: "생성", body: "문서 근거로 정확히 답" },
    ],
    partsKicker: "RAG PARTS",
    partsTitle: "숨은 부품 3가지",
    parts: [
      { name: "임베딩", tip: "뜻을 숫자 좌표로" },
      { name: "벡터 DB", tip: "비슷한 뜻끼리 도서관" },
      { name: "그라운딩", tip: "사실에 발 붙이기" },
    ],
    ftKicker: "FINE-TUNING",
    ftTitle: "특수 훈련으로 뇌 업그레이드",
    ftBody: "연습 문제로 파라미터(가중치) 자체를 바꿉니다. 말투·형식·전문 행동이 몸에 익습니다.",
    before: "기본 뇌",
    after: "업그레이드된 뇌",
    compareKicker: "OPEN BOOK vs GYM",
    ragSide: "RAG",
    ragSideBody: "뇌는 그대로 · 책만 펼침",
    ftSide: "파인튜닝",
    ftSideBody: "뇌 설정값을 직접 고침",
    ladderKicker: "CHOICE LADDER",
    ladderTitle: "시험 선택 공식",
    ladder: [
      { n: "1", label: "프롬프트 엔지니어링", hint: "먼저 · 비용 0원" },
      { n: "2", label: "RAG", hint: "최신 · 사내 · 출처" },
      { n: "3", label: "파인튜닝", hint: "말투 · 형식 · 행동" },
    ],
  },
  en: {
    weakKicker: "WHY EXTRA STUDY?",
    weakTitle: "Smart—but two weak spots",
    cutoff: "Knowledge cutoff",
    cutoffBody: "Misses yesterday’s news & private policies",
    hallu: "Hallucination",
    halluBody: "Inventing fluent answers when unsure",
    fix: "Fixes → RAG · fine-tuning",
    ragKicker: "RAG PIPELINE",
    ragTitle: "Open-book in 3 steps",
    steps: [
      { tag: "1 · Retrieval", title: "Retrieve", body: "Pull only the vacation page" },
      { tag: "2 · Augmented", title: "Augment", body: "Attach doc + question" },
      { tag: "3 · Generation", title: "Generate", body: "Answer from that doc" },
    ],
    partsKicker: "RAG PARTS",
    partsTitle: "Three hidden parts",
    parts: [
      { name: "Embedding", tip: "Meaning → number coords" },
      { name: "Vector DB", tip: "Library by similar meaning" },
      { name: "Grounding", tip: "Plant feet on facts" },
    ],
    ftKicker: "FINE-TUNING",
    ftTitle: "Special training upgrades the brain",
    ftBody: "Drills rewrite parameters/weights so tone, format, and specialist behavior stick.",
    before: "Base brain",
    after: "Upgraded brain",
    compareKicker: "OPEN BOOK vs GYM",
    ragSide: "RAG",
    ragSideBody: "Brain unchanged · open the book",
    ftSide: "Fine-tuning",
    ftSideBody: "Rewrite the weight settings",
    ladderKicker: "CHOICE LADDER",
    ladderTitle: "Exam choice formula",
    ladder: [
      { n: "1", label: "Prompt engineering", hint: "First · near-zero cost" },
      { n: "2", label: "RAG", hint: "Fresh · internal · cite" },
      { n: "3", label: "Fine-tuning", hint: "Tone · format · behavior" },
    ],
  },
} as const;

export function WeaknessHero() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div className="relative my-6 overflow-hidden rounded-[28px] bg-[#0b1c24]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_30%,rgba(244,114,182,0.28),transparent_42%),radial-gradient(circle_at_85%_20%,rgba(56,178,172,0.35),transparent_40%),linear-gradient(155deg,#0b1c24,#123844_60%,#1a2a38)]" />
      <div className="relative px-5 py-8 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-teal-200/90">{t.weakKicker}</p>
        <p className="mt-3 text-2xl font-bold text-white sm:text-3xl">{t.weakTitle}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="type-line rounded-2xl bg-rose-400/15 px-4 py-4 ring-1 ring-rose-200/25">
            <p className="text-sm font-bold text-rose-100">{t.cutoff}</p>
            <p className="mt-1 text-sm leading-6 text-white/75">{t.cutoffBody}</p>
          </div>
          <div className="noise-fade rounded-2xl bg-amber-400/15 px-4 py-4 ring-1 ring-amber-200/25">
            <p className="text-sm font-bold text-amber-100">{t.hallu}</p>
            <p className="mt-1 text-sm leading-6 text-white/75">{t.halluBody}</p>
          </div>
        </div>
        <p className="mt-5 text-sm font-semibold text-teal-100">{t.fix}</p>
      </div>
    </div>
  );
}

export function RagPipeline() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div>
      <StudyArt
        file="day2-rag.jpg"
        alt={t.ragTitle}
        kicker={t.ragKicker}
        title={t.ragTitle}
        chips={t.steps.map((step) => ({ label: step.title, body: step.body }))}
      />
    <div className="my-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0f2f3a] via-[#1a4d5c] to-[#0d3b2e] px-5 py-6 text-white sm:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-teal-200/90">{t.ragKicker}</p>
      <p className="mt-2 text-xl font-bold">{t.ragTitle}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {t.steps.map((step, index) => (
          <div
            key={step.tag}
            className="token-pop rounded-2xl bg-white/10 px-4 py-4 ring-1 ring-white/15"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            <p className="text-[11px] font-bold tracking-wide text-teal-200/90">{step.tag}</p>
            <p className="mt-2 text-lg font-bold">{step.title}</p>
            <p className="mt-1 text-sm leading-6 text-white/75">{step.body}</p>
          </div>
        ))}
      </div>
      <div className="rag-flow mt-5 hidden h-1.5 overflow-hidden rounded-full bg-white/10 md:block">
        <div className="rag-flow-bar h-full w-1/3 rounded-full bg-emerald-300/90" />
      </div>
    </div>
    </div>
  );
}

export function RagPartsVisual() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div className="my-6 rounded-[28px] bg-paper px-5 py-6 ring-1 ring-foreground/10 sm:px-8">
      <p className="text-xs font-bold tracking-wide text-[#1a6b7a]">{t.partsKicker}</p>
      <p className="mt-1 text-lg font-bold">{t.partsTitle}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {t.parts.map((part, index) => (
          <div
            key={part.name}
            className="cloud-rise rounded-2xl bg-secondary px-4 py-4"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="mb-3 flex h-16 items-center justify-center gap-1">
              {index === 0
                ? [0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="embed-dot size-3 rounded-full bg-[#1a6b7a]"
                      style={{ animationDelay: `${dot * 150}ms` }}
                    />
                  ))
                : null}
              {index === 1 ? (
                <div className="grid grid-cols-3 gap-1">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <span
                      key={i}
                      className="size-2.5 rounded-sm bg-[#1a6b7a]/70"
                      style={{ opacity: 0.35 + (i % 3) * 0.2 }}
                    />
                  ))}
                </div>
              ) : null}
              {index === 2 ? (
                <div className="ground-pin relative size-10 rounded-full border-2 border-[#1a6b7a]">
                  <span className="absolute inset-2 rounded-full bg-[#1a6b7a]/80" />
                </div>
              ) : null}
            </div>
            <p className="font-bold">{part.name}</p>
            <p className="mt-1 text-sm leading-6 text-foreground/75">{part.tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FineTuneGym() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div className="my-6 grid gap-3 md:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[28px] bg-[#14301c] px-5 py-6 text-white sm:px-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-emerald-200/90">{t.ftKicker}</p>
        <p className="mt-2 text-xl font-bold">{t.ftTitle}</p>
        <p className="mt-2 text-sm leading-7 text-white/75">{t.ftBody}</p>
      </div>
      <div className="local-rise flex items-center justify-center gap-4 rounded-[28px] bg-[#eef6ef] px-5 py-6 ring-1 ring-[#9fc5a8]">
        <div className="grid place-items-center rounded-2xl bg-white px-4 py-5 text-center ring-1 ring-[#9fc5a8]">
          <span className="text-xs font-semibold text-muted-foreground">{t.before}</span>
          <span className="mt-2 text-2xl font-bold text-[#51656e]">AI</span>
        </div>
        <span className="text-2xl font-bold text-[#2f6b3c]">→</span>
        <div className="robot-bob grid place-items-center rounded-2xl bg-[#2f6b3c] px-4 py-5 text-center text-white shadow-lg shadow-teal-900/10">
          <span className="text-xs font-semibold text-emerald-100">{t.after}</span>
          <span className="mt-2 text-2xl font-bold">AI+</span>
        </div>
      </div>
    </div>
  );
}

export function RagVsFtSplit() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div className="my-6">
      <StudyArt
        file="day2-compare.jpg"
        alt={`${t.ragSide}. ${t.ftSide}`}
        kicker={t.compareKicker}
        chips={[
          { label: t.ragSide, body: t.ragSideBody },
          { label: t.ftSide, body: t.ftSideBody },
        ]}
      />
      <p className="mb-3 text-xs font-bold tracking-wide text-[#1a6b7a]">{t.compareKicker}</p>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="cloud-rise rounded-[28px] bg-[#e8f4f7] px-5 py-6 ring-1 ring-[#9ec9d4]">
          <p className="text-xs font-bold tracking-wide text-[#1a5c6e]">{t.ragSide}</p>
          <p className="mt-2 text-lg font-bold text-[#0f2f3a]">{t.ragSideBody}</p>
          <div className="mt-5 flex h-24 items-end justify-center gap-2">
            <span className="h-16 w-12 rounded-md bg-white ring-1 ring-[#9ec9d4]" />
            <span className="h-20 w-14 rounded-md bg-[#5a9eb2] text-center text-[10px] font-bold leading-[5rem] text-white">
              DOC
            </span>
            <span className="grid size-14 place-items-center rounded-xl bg-[#0f2f3a] text-sm font-bold text-white">
              AI
            </span>
          </div>
        </div>
        <div className="local-rise rounded-[28px] bg-[#eef6ef] px-5 py-6 ring-1 ring-[#9fc5a8]">
          <p className="text-xs font-bold tracking-wide text-[#2f6b3c]">{t.ftSide}</p>
          <p className="mt-2 text-lg font-bold text-[#14301c]">{t.ftSideBody}</p>
          <div className="mt-5 flex h-24 items-center justify-center">
            <div className="relative grid size-20 place-items-center rounded-2xl bg-[#2f6b3c] text-xl font-bold text-white">
              AI
              <span className="absolute -right-2 -top-2 rounded-full bg-amber-300 px-2 py-0.5 text-[10px] font-bold text-[#14301c]">
                Δw
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChoiceLadder() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div className="my-6 overflow-hidden rounded-[28px] bg-[#0b1c24] px-5 py-6 text-white sm:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-teal-200/90">{t.ladderKicker}</p>
      <p className="mt-2 text-xl font-bold">{t.ladderTitle}</p>
      <ol className="mt-5 space-y-3">
        {t.ladder.map((step, index) => (
          <li
            key={step.n}
            className="token-pop flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15"
            style={{ animationDelay: `${index * 110}ms` }}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-400/25 text-sm font-bold text-emerald-100">
              {step.n}
            </span>
            <div>
              <p className="font-bold">{step.label}</p>
              <p className="text-sm text-white/70">{step.hint}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
