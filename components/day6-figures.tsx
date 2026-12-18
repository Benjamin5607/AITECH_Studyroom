"use client";

import { StudyArt } from "@/components/study-figure";
import { useLocale } from "@/lib/locale";

const copy = {
  ko: {
    edaAlt: "탐정 로봇이 데이터를 씻고, 튀어나온 값을 찾고, 그래프를 그리는 그림",
    edaKicker: "EDA",
    edaTitle: "씻고, 튀어나온 값을 찾고, 그림으로 본다",
    clean: "정제",
    out: "이상치",
    chart: "시각화",
    trapAlt: "평균 그릇 안에 잘사는 마을과 힘든 마을이 숨고, 해 아래에서 아이스크림과 선글라스가 같이 있는 그림",
    trapKicker: "TWO TRAPS",
    trapTitle: "평균에 숨은 차이 · 더위라는 제3의 원인",
    agg: "집계 편향",
    aggBody: "전체를 쪼개서 비교",
    corr: "상관 ≠ 인과",
    corrBody: "힌트일 뿐, 추가 검증",
  },
  en: {
    edaAlt: "A detective robot washes data, spots one huge outlier, and sketches charts",
    edaKicker: "EDA",
    edaTitle: "Wash it, spot the odd value, then chart it",
    clean: "Clean",
    out: "Outlier",
    chart: "Visualize",
    trapAlt: "One average bowl hides a thriving town and a struggling town, while ice cream and sunglasses share the sun",
    trapKicker: "TWO TRAPS",
    trapTitle: "A hidden split, and a third cause in the sun",
    agg: "Aggregation bias",
    aggBody: "Split the average",
    corr: "Not causation",
    corrBody: "A hint that still needs a test",
  },
} as const;

export function EdaArt() {
  const t = copy[useLocale().locale];
  return (
    <StudyArt
      file="day6-eda.jpg"
      alt={t.edaAlt}
      kicker={t.edaKicker}
      title={t.edaTitle}
      chips={[{ label: t.clean }, { label: t.out }, { label: t.chart }]}
    />
  );
}

export function TrapArt() {
  const t = copy[useLocale().locale];
  return (
    <StudyArt
      file="day6-traps.jpg"
      alt={t.trapAlt}
      kicker={t.trapKicker}
      title={t.trapTitle}
      chips={[
        { label: t.agg, body: t.aggBody },
        { label: t.corr, body: t.corrBody },
      ]}
    />
  );
}
