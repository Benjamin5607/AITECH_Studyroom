"use client";

import { StudyArt } from "@/components/study-figure";
import { useLocale } from "@/lib/locale";

const copy = {
  ko: {
    sdlcAlt: "로봇이 설계도, 찰흙 성, 블록 조립, 흔들어 테스트, 설명서를 순서대로 만드는 그림",
    sdlcKicker: "SDLC",
    sdlcTitle: "설계도 · 미니어처 · 조립 · 흔들기 · 설명서",
    codeAlt: "빠른 시제품, 철골 뼈대, 가짜 고객 카드와 사람이 코드를 검토하는 그림",
    codeKicker: "BUILD WITH CARE",
    codeTitle: "시제품, 뼈대, 가짜 데이터, 사람 검토",
    proto: "프로토타입",
    frame: "스캐폴딩",
    fake: "합성 데이터",
    human: "사람 리뷰",
  },
  en: {
    sdlcAlt: "A robot draws a blueprint, shapes a clay castle, builds blocks, shake-tests it, and writes a booklet",
    sdlcKicker: "SDLC",
    sdlcTitle: "Blueprint, miniature, build, shake, instructions",
    codeAlt: "A quick mock, a steel frame, fake customer cards, and a human reviewing code",
    codeKicker: "BUILD WITH CARE",
    codeTitle: "Prototype, frame, fake rows, human review",
    proto: "Prototype",
    frame: "Scaffold",
    fake: "Synthetic data",
    human: "Human review",
  },
} as const;

export function SdlcArt() {
  const t = copy[useLocale().locale];
  return <StudyArt file="day7-sdlc.jpg" alt={t.sdlcAlt} kicker={t.sdlcKicker} title={t.sdlcTitle} />;
}

export function CodeArt() {
  const t = copy[useLocale().locale];
  return (
    <StudyArt
      file="day7-code.jpg"
      alt={t.codeAlt}
      kicker={t.codeKicker}
      title={t.codeTitle}
      chips={[{ label: t.proto }, { label: t.frame }, { label: t.fake }, { label: t.human }]}
    />
  );
}
