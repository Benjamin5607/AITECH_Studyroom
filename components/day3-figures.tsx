"use client";

import { StudyArt } from "@/components/study-figure";
import { useLocale } from "@/lib/locale";

const copy = {
  ko: {
    recipeKicker: "STRONG PROMPT",
    recipeTitle: "심부름 주문서 4가지 재료",
    weak: "약함: “과자 사 와”",
    strong: "강함: 편의점 · 2,000원 · 초코 · 영수증",
    ingredients: [
      { n: "1", name: "역할 / 페르소나", tip: "누구처럼 일할지" },
      { n: "2", name: "상황과 맥락", tip: "지금 무슨 배경인지" },
      { n: "3", name: "지시·제약", tip: "할 일 + 지킬 규칙" },
      { n: "4", name: "출력 형식", tip: "결과물 모양" },
    ],
    techniquesKicker: "3 TECHNIQUES",
    techniquesTitle: "제로샷 · 퓨샷 · 생각의 사슬",
    techniques: [
      { name: "제로샷", metaphor: "예시 0개", when: "번역·쉬운 요약" },
      { name: "원샷/퓨샷", metaphor: "예시 1~5개", when: "말투·형식 맞추기" },
      { name: "생각의 사슬", metaphor: "풀이 과정 적기", when: "계산·장애 분석" },
    ],
    dialKicker: "TEMPERATURE",
    dialTitle: "창의성 조절 다이얼",
    low: "낮은 온도 ≈ 0",
    lowBody: "확실한 정답 · 코딩·규정",
    high: "높은 온도 ≈ 1",
    highBody: "톡톡 튀는 아이디어 · 카피·동화",
    systemKicker: "PROMPT LAYERS",
    systemTitle: "시스템 vs 사용자",
    systemLabel: "시스템 프롬프트",
    systemBody: "개발자가 미리 심는 절대 규칙서",
    userLabel: "사용자 프롬프트",
    userBody: "채팅창에 치는 질문",
    multiKicker: "MULTIMODAL + ANTI-HALLUCINATION",
    multiTitle: "글·그림·소리 + 환각 막는 제약",
    multiBody: "이미지·오디오도 프롬프트로 지시하고, 출처·정보 없음 제약을 넣습니다.",
    cite: "제공 자료만 · 출처 표기 · 없으면 ‘정보 없음’",
  },
  en: {
    recipeKicker: "STRONG PROMPT",
    recipeTitle: "Four ingredients of a clear errand order",
    weak: "Weak: “Buy snacks.”",
    strong: "Strong: convenience store · ≤$2 · chocolate · keep receipt",
    ingredients: [
      { n: "1", name: "Persona", tip: "Who should the AI act as?" },
      { n: "2", name: "Situation context", tip: "What background matters?" },
      { n: "3", name: "Task & constraints", tip: "Job + rules to obey" },
      { n: "4", name: "Output format", tip: "Shape of the result" },
    ],
    techniquesKicker: "3 TECHNIQUES",
    techniquesTitle: "Zero-shot · few-shot · chain-of-thought",
    techniques: [
      { name: "Zero-shot", metaphor: "0 examples", when: "Translate · easy summary" },
      { name: "One / few-shot", metaphor: "1–5 examples", when: "Match tone or format" },
      { name: "Chain-of-thought", metaphor: "Show the steps", when: "Math · outage analysis" },
    ],
    dialKicker: "TEMPERATURE",
    dialTitle: "Creativity dial",
    low: "Low temp ≈ 0",
    lowBody: "Safest answers · coding & policy",
    high: "High temp ≈ 1",
    highBody: "Spicy ideas · copy & stories",
    systemKicker: "PROMPT LAYERS",
    systemTitle: "System vs user",
    systemLabel: "System prompt",
    systemBody: "Absolute rulebook planted before chat",
    userLabel: "User prompt",
    userBody: "The question typed in the chat box",
    multiKicker: "MULTIMODAL + ANTI-HALLUCINATION",
    multiTitle: "Text, image, audio + citation constraints",
    multiBody: "Prompt images/audio with style details, and force “source only / say unknown.”",
    cite: "Use provided docs only · cite · else “no information”",
  },
} as const;

export function PromptRecipeHero() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div>
      <StudyArt
        file="day3-prompt.jpg"
        alt={t.recipeTitle}
        kicker={t.recipeKicker}
        title={t.recipeTitle}
        chips={[
          { label: t.weak },
          { label: t.strong },
          ...t.ingredients.map((item) => ({ label: item.name, body: item.tip })),
        ]}
      />
    <div className="relative my-6 overflow-hidden rounded-[28px] bg-[#0b1c24]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(56,178,172,0.35),transparent_45%),radial-gradient(circle_at_80%_15%,rgba(251,191,36,0.25),transparent_40%),linear-gradient(160deg,#0b1c24,#123844_55%,#1a3328)]" />
      <div className="relative px-5 py-8 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-teal-200/90">{t.recipeKicker}</p>
        <p className="mt-3 max-w-xl text-2xl font-bold text-white sm:text-3xl">{t.recipeTitle}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="type-line rounded-2xl bg-rose-400/15 px-4 py-3 text-sm text-rose-50 ring-1 ring-rose-200/20">
            {t.weak}
          </div>
          <div className="noise-fade rounded-2xl bg-emerald-400/15 px-4 py-3 text-sm text-emerald-50 ring-1 ring-emerald-200/20">
            {t.strong}
          </div>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {t.ingredients.map((item, index) => (
            <div
              key={item.n}
              className="token-pop rounded-2xl bg-white/10 px-3 py-3 ring-1 ring-white/15"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <p className="text-xs font-bold text-teal-200">{item.n}</p>
              <p className="mt-1 text-sm font-bold text-white">{item.name}</p>
              <p className="mt-1 text-xs leading-5 text-white/70">{item.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}

export function ThreeTechniquesVisual() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div>
      <StudyArt
        file="day3-techniques.jpg"
        alt={t.techniquesTitle}
        kicker={t.techniquesKicker}
        title={t.techniquesTitle}
        chips={t.techniques.map((item) => ({ label: item.name, body: `${item.metaphor} · ${item.when}` }))}
      />
    <div className="my-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0f2f3a] via-[#1a4d5c] to-[#0d3b2e] px-5 py-6 text-white sm:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-teal-200/90">{t.techniquesKicker}</p>
      <p className="mt-2 text-xl font-bold">{t.techniquesTitle}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {t.techniques.map((item, index) => (
          <div
            key={item.name}
            className="token-pop rounded-2xl bg-white/10 px-4 py-4 ring-1 ring-white/15"
            style={{ animationDelay: `${index * 110}ms` }}
          >
            <div className="mb-3 flex h-12 items-center gap-1.5">
              {index === 0 ? (
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">0</span>
              ) : null}
              {index === 1
                ? [1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className="grid size-7 place-items-center rounded-lg bg-emerald-400/25 text-xs font-bold text-emerald-100"
                    >
                      {n}
                    </span>
                  ))
                : null}
              {index === 2 ? (
                <div className="flex flex-col gap-1">
                  <span className="h-1.5 w-16 rounded-full bg-teal-200/80" />
                  <span className="h-1.5 w-12 rounded-full bg-teal-200/55" />
                  <span className="h-1.5 w-20 rounded-full bg-teal-200/90" />
                </div>
              ) : null}
            </div>
            <p className="text-lg font-bold">{item.name}</p>
            <p className="mt-1 text-sm text-teal-100">{item.metaphor}</p>
            <p className="mt-2 text-sm leading-6 text-white/70">{item.when}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export function TemperatureDial() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div className="my-6 rounded-[28px] bg-paper px-5 py-6 ring-1 ring-foreground/10 sm:px-8">
      <p className="text-xs font-bold tracking-wide text-[#1a6b7a]">{t.dialKicker}</p>
      <p className="mt-1 text-lg font-bold">{t.dialTitle}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="cloud-rise rounded-2xl bg-[#e8f4f7] px-4 py-4 ring-1 ring-[#9ec9d4]">
          <p className="font-bold text-[#0f2f3a]">{t.low}</p>
          <p className="mt-1 text-sm leading-6 text-[#1d3a44]/80">{t.lowBody}</p>
        </div>
        <div className="temp-dial mx-auto grid size-24 place-items-center rounded-full border-4 border-[#1a6b7a] bg-secondary">
          <span className="temp-needle block h-8 w-1 origin-bottom rounded-full bg-[#1a6b7a]" />
        </div>
        <div className="local-rise rounded-2xl bg-[#fff7e8] px-4 py-4 ring-1 ring-amber-300/70">
          <p className="font-bold text-[#5c3d0a]">{t.high}</p>
          <p className="mt-1 text-sm leading-6 text-[#5c3d0a]/80">{t.highBody}</p>
        </div>
      </div>
    </div>
  );
}

export function SystemUserLayers() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div className="my-6 overflow-hidden rounded-[28px] bg-[#0b1c24] px-5 py-6 text-white sm:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-teal-200/90">{t.systemKicker}</p>
      <p className="mt-2 text-xl font-bold">{t.systemTitle}</p>
      <div className="mt-5 space-y-3">
        <div className="type-line rounded-2xl border border-dashed border-amber-200/40 bg-amber-400/10 px-4 py-4">
          <p className="text-sm font-bold text-amber-100">{t.systemLabel}</p>
          <p className="mt-1 text-sm leading-6 text-white/75">{t.systemBody}</p>
        </div>
        <div className="noise-fade rounded-2xl bg-white/10 px-4 py-4 ring-1 ring-white/15">
          <p className="text-sm font-bold text-teal-100">{t.userLabel}</p>
          <p className="mt-1 text-sm leading-6 text-white/75">{t.userBody}</p>
        </div>
      </div>
    </div>
  );
}

export function MultimodalCiteVisual() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div className="my-6 rounded-[28px] bg-secondary px-5 py-6 ring-1 ring-foreground/10 sm:px-8">
      <p className="text-xs font-bold tracking-wide text-[#1a6b7a]">{t.multiKicker}</p>
      <p className="mt-1 text-lg font-bold">{t.multiTitle}</p>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/80">{t.multiBody}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {["TXT", "IMG", "AUD"].map((label, index) => (
          <span
            key={label}
            className="token-pop rounded-xl bg-paper px-4 py-3 text-sm font-bold ring-1 ring-foreground/10"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            {label}
          </span>
        ))}
      </div>
      <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm leading-7 text-rose-950 ring-1 ring-rose-200">
        {t.cite}
      </p>
    </div>
  );
}
