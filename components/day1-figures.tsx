"use client";

import { StudyArt } from "@/components/study-figure";
import { useLocale } from "@/lib/locale";

const copy = {
  ko: {
    tokenKicker: "TOKEN LEGO",
    tokenBody: "문장 하나가 작은 블록으로 갈라집니다. API는 이 블록(토큰) 개수로 요금을 셉니다.",
    blocks: ["안", "녕", "하", "세", "요"],
    inToken: "입력 토큰",
    outToken: "출력 토큰",
    pay: "쓴 만큼 과금",
    cloudKicker: "CLOUD-HOSTED",
    cloudTitle: "구름 도서관",
    cloudBody:
      "멀리 있는 초대형 뇌에 전화합니다. 똑똑하고 초기 비용이 적지만, Wi-Fi가 필요하고 질문이 밖으로 나갑니다.",
    localKicker: "LOCALLY HOSTED",
    localTitle: "책상 위 로봇",
    localBody:
      "내 컴퓨터 안에서 바로 대답합니다. 오프라인·보안이 최고지만, 내 부품 성능과 초기 장비 비용에 묶입니다.",
    heroKicker: "GENERATIVE AI",
    heroTitle: "맞히기만 하는 AI에서,\n새로 만들어 내는 AI로",
    heroBody: "LLM은 끝말잇기처럼 다음 단어를 붙이고, 디퓨전은 점을 지우며 그림을 만듭니다.",
    typeLine: "“오늘 날씨가 참…” → ",
    typeWord: "좋다",
    noiseLine: "노이즈 ··· → 선명한 그림",
  },
  en: {
    tokenKicker: "TOKEN LEGO",
    tokenBody: "One sentence splits into tiny blocks. APIs usually bill by how many of these tokens you use.",
    blocks: ["Hel", "lo", ",", " world"],
    inToken: "Input tokens",
    outToken: "Output tokens",
    pay: "Pay for what you use",
    cloudKicker: "CLOUD-HOSTED",
    cloudTitle: "Cloud library",
    cloudBody:
      "You call a giant remote brain. Powerful and cheap to start, but it needs Wi‑Fi and your question leaves the building.",
    localKicker: "LOCALLY HOSTED",
    localTitle: "Desk robot",
    localBody:
      "Answers run on your own computer. Best for offline and secrecy, but limited by your hardware and upfront cost.",
    heroKicker: "GENERATIVE AI",
    heroTitle: "From guessing labels\nto making new things",
    heroBody: "LLMs attach the next word like a word chain; diffusion clears noise into a picture.",
    typeLine: "“The weather today is…” → ",
    typeWord: "nice",
    noiseLine: "Noise ··· → a clear picture",
  },
} as const;

export function TokenBlocks() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div>
      <StudyArt
        file="day1-tokens.jpg"
        alt={t.tokenBody}
        kicker={t.tokenKicker}
        caption={t.tokenBody}
        chips={[
          { label: t.inToken },
          { label: t.outToken },
          { label: t.pay },
        ]}
      />
      <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0f2f3a] via-[#1a4d5c] to-[#0d3b2e] px-5 py-6 text-white sm:px-8">
      <div className="flex flex-wrap gap-2">
        {t.blocks.map((block, index) => (
          <span
            key={`${block}-${index}`}
            className="token-pop inline-flex min-w-12 items-center justify-center rounded-xl bg-white/10 px-3 py-3 text-lg font-bold ring-1 ring-white/20 backdrop-blur"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            {block}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-teal-100/90">
        <span className="rounded-full bg-white/10 px-3 py-1">{t.inToken}</span>
        <span className="rounded-full bg-white/10 px-3 py-1">{t.outToken}</span>
        <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-emerald-100">{t.pay}</span>
      </div>
      </div>
    </div>
  );
}

export function CloudLocalSplit() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div>
      <StudyArt
        file="day1-hosting.jpg"
        alt={`${t.cloudTitle}. ${t.localTitle}`}
        kicker="CLOUD VS LOCAL"
        chips={[
          { label: t.cloudTitle, body: t.cloudBody },
          { label: t.localTitle, body: t.localBody },
        ]}
      />
    </div>
  );
}

export function GenAIHeroVisual() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <div>
      <StudyArt
        file="day1-genai.jpg"
        alt={t.heroTitle}
        kicker={t.heroKicker}
        title={t.heroTitle}
        caption={t.heroBody}
        chips={[
          { label: `${t.typeLine}${t.typeWord}` },
          { label: t.noiseLine },
        ]}
      />
    </div>
  );
}
