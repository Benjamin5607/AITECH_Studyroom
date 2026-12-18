"use client";

import { StudyArt } from "@/components/study-figure";
import { useLocale } from "@/lib/locale";

const copy = {
  ko: {
    apiAlt: "웨이터 로봇이 주문을 나르고, 열쇠는 금고에 있으며, 체이 로그 더미에서 수상한 쪽지만 AI에게 가는 그림",
    apiKicker: "API",
    apiTitle: "웨이터, 금고 속 열쇠, 요약만 AI",
    wait: "공식 문서 대조",
    vault: "키는 금고",
    split: "추출은 코드",
    beltAlt: "컨베이어의 X-ray, 연습 무대, 도장 찍는 사람, 되돌리는 손잡이와 디버깅 증거가 있는 그림",
    beltKicker: "CI/CD",
    beltTitle: "검사 · 연습 무대 · 사람 도장 · 되돌리기",
    scan: "스캔",
    stage: "드라이런",
    review: "사람 리뷰",
    back: "롤백",
  },
  en: {
    apiAlt: "A waiter robot carries an order, a key sits in a vault, and only a suspicious slip from a log pile reaches the AI",
    apiKicker: "API",
    apiTitle: "Waiter, vaulted key, AI only for the summary",
    wait: "Check the docs",
    vault: "Key in a vault",
    split: "Parse in code",
    beltAlt: "A conveyor with an X-ray, a rehearsal stage, a human stamp, a rewind wheel, and debug evidence on a desk",
    beltKicker: "CI/CD",
    beltTitle: "Scan, rehearse, human stamp, rewind",
    scan: "Scan",
    stage: "Dry-run",
    review: "Human review",
    back: "Rollback",
  },
} as const;

export function ApiArt() {
  const t = copy[useLocale().locale];
  return (
    <StudyArt
      file="day8-api.jpg"
      alt={t.apiAlt}
      kicker={t.apiKicker}
      title={t.apiTitle}
      chips={[
        { label: t.wait },
        { label: t.vault },
        { label: t.split },
      ]}
    />
  );
}

export function BeltArt() {
  const t = copy[useLocale().locale];
  return (
    <StudyArt
      file="day8-cicd.jpg"
      alt={t.beltAlt}
      kicker={t.beltKicker}
      title={t.beltTitle}
      chips={[{ label: t.scan }, { label: t.stage }, { label: t.review }, { label: t.back }]}
    />
  );
}
