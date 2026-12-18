"use client";

export function TokenBlocks() {
  const blocks = ["안", "녕", "하", "세", "요"];
  return (
    <div className="my-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0f2f3a] via-[#1a4d5c] to-[#0d3b2e] px-5 py-6 text-white sm:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-teal-200/90">TOKEN LEGO</p>
      <p className="mt-2 max-w-xl text-sm leading-7 text-white/80">
        문장 하나가 작은 블록으로 갈라집니다. API는 이 블록(토큰) 개수로 요금을 셉니다.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {blocks.map((block, index) => (
          <span
            key={block}
            className="token-pop inline-flex min-w-12 items-center justify-center rounded-xl bg-white/10 px-3 py-3 text-lg font-bold ring-1 ring-white/20 backdrop-blur"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            {block}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-teal-100/90">
        <span className="rounded-full bg-white/10 px-3 py-1">입력 토큰</span>
        <span className="rounded-full bg-white/10 px-3 py-1">출력 토큰</span>
        <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-emerald-100">쓴 만큼 과금</span>
      </div>
    </div>
  );
}

export function CloudLocalSplit() {
  return (
    <div className="my-6 grid gap-3 md:grid-cols-2">
      <div className="cloud-rise rounded-[28px] bg-[#e8f4f7] px-5 py-6 ring-1 ring-[#9ec9d4]">
        <p className="text-xs font-bold tracking-wide text-[#1a5c6e]">CLOUD-HOSTED</p>
        <h3 className="mt-2 text-xl font-bold text-[#0f2f3a]">구름 도서관</h3>
        <p className="mt-2 text-sm leading-7 text-[#1d3a44]/80">
          멀리 있는 초대형 뇌에 전화합니다. 똑똑하고 초기 비용이 적지만, Wi-Fi가 필요하고 질문이 밖으로 나갑니다.
        </p>
        <div className="mt-5 flex h-28 items-end justify-center gap-2">
          <span className="cloud-blob h-10 w-16 rounded-full bg-[#7eb8c8]/70" />
          <span className="cloud-blob h-14 w-24 rounded-full bg-[#5a9eb2] [animation-delay:120ms]" />
          <span className="cloud-blob h-10 w-14 rounded-full bg-[#7eb8c8]/70 [animation-delay:240ms]" />
        </div>
      </div>
      <div className="local-rise rounded-[28px] bg-[#eef6ef] px-5 py-6 ring-1 ring-[#9fc5a8]">
        <p className="text-xs font-bold tracking-wide text-[#2f6b3c]">LOCALLY HOSTED</p>
        <h3 className="mt-2 text-xl font-bold text-[#14301c]">책상 위 로봇</h3>
        <p className="mt-2 text-sm leading-7 text-[#1d3324]/80">
          내 컴퓨터 안에서 바로 대답합니다. 오프라인·보안이 최고지만, 내 부품 성능과 초기 장비 비용에 묶입니다.
        </p>
        <div className="mt-5 flex h-28 items-center justify-center">
          <div className="robot-bob grid size-20 place-items-center rounded-2xl bg-[#2f6b3c] text-3xl text-white shadow-lg shadow-teal-900/10">
            AI
          </div>
        </div>
      </div>
    </div>
  );
}

export function GenAIHeroVisual() {
  return (
    <div className="relative my-6 overflow-hidden rounded-[28px] bg-[#0b1c24]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,178,172,0.35),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(45,120,160,0.4),transparent_40%),linear-gradient(160deg,#0b1c24,#123844_55%,#0d2a22)]" />
      <div className="relative grid gap-6 px-5 py-8 sm:grid-cols-[1.1fr_0.9fr] sm:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-teal-200/90">GENERATIVE AI</p>
          <p className="mt-3 max-w-md text-2xl font-bold leading-snug text-white sm:text-3xl">
            맞히기만 하는 AI에서,
            <br />
            새로 만들어 내는 AI로
          </p>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
            LLM은 끝말잇기처럼 다음 단어를 붙이고, 디퓨전은 점을 지우며 그림을 만듭니다.
          </p>
        </div>
        <div className="grid gap-3 self-end">
          <div className="type-line rounded-2xl bg-white/10 px-4 py-3 text-sm text-teal-50 ring-1 ring-white/15">
            “오늘 날씨가 참…” → <span className="font-semibold text-white">좋다</span>
          </div>
          <div className="noise-fade rounded-2xl bg-white/10 px-4 py-3 text-sm text-teal-50 ring-1 ring-white/15">
            노이즈 ··· → 선명한 그림
          </div>
        </div>
      </div>
    </div>
  );
}
