"use client";

import { StudyArt } from "@/components/study-figure";
import { useLocale } from "@/lib/locale";

const copy = {
  ko: {
    biasAlt: "한쪽 기록만 본 로봇이 지원자를 거절하고, 다양한 기록을 본 로봇은 공평하게 맞이하는 그림",
    biasKicker: "BIAS",
    biasTitle: "편식한 교과서 vs 골고루 배운 AI",
    skew: "치우친 데이터",
    skewBody: "한 집단 기록만 보고 차별",
    fair: "다양한 데이터",
    fairBody: "골고루 배우고 편향을 감사",
    piiAlt: "매직으로 개인정보를 가리고, 금고형 기업 AI와 격리된 모래놀이터가 있는 그림",
    piiKicker: "PII",
    piiTitle: "가리고, 전용 AI를 쓰고, 먼저 시험",
    mask: "마스킹",
    maskBody: "이름·전화를 지우고 보냄",
    priv: "기업 전용",
    privBody: "우리 데이터로 학습하지 않음",
    sand: "샌드박스",
    sandBody: "실제 시스템 전에 격리 시험",
    govAlt: "저울, 투명한 창, 책임 배지를 든 사람, 법전이 로봇 주위에 있는 그림",
    govKicker: "GOVERNANCE",
    govTitle: "공정 · 설명 · 사람 책임 · 법",
    fairP: "공정성",
    explain: "설명 가능성",
    who: "책임은 사람",
    law: "규정 준수",
  },
  en: {
    biasAlt: "A robot trained on one kind of portrait rejects an applicant, while a robot with diverse portraits welcomes people fairly",
    biasKicker: "BIAS",
    biasTitle: "A lopsided textbook versus a balanced one",
    skew: "Skewed data",
    skewBody: "One group’s history, unfair calls",
    fair: "Diverse data",
    fairBody: "Balanced training and audits",
    piiAlt: "A marker redacts personal details, beside a private vault AI and an isolated sandbox",
    piiKicker: "PII",
    piiTitle: "Redact, use a private model, test apart",
    mask: "Masking",
    maskBody: "Hide names and numbers first",
    priv: "Enterprise AI",
    privBody: "Does not train on your data",
    sand: "Sandbox",
    sandBody: "Isolate before production",
    govAlt: "A scale, a clear window, a person holding a responsibility badge, and a law book around a robot",
    govKicker: "GOVERNANCE",
    govTitle: "Fair · explain · people own it · comply",
    fairP: "Fairness",
    explain: "Explainability",
    who: "People accountable",
    law: "Compliance",
  },
} as const;

export function BiasArt() {
  const t = copy[useLocale().locale];
  return (
    <StudyArt
      file="day5-bias.jpg"
      alt={t.biasAlt}
      kicker={t.biasKicker}
      title={t.biasTitle}
      chips={[
        { label: t.skew, body: t.skewBody },
        { label: t.fair, body: t.fairBody },
      ]}
    />
  );
}

export function PrivacyArt() {
  const t = copy[useLocale().locale];
  return (
    <StudyArt
      file="day5-privacy.jpg"
      alt={t.piiAlt}
      kicker={t.piiKicker}
      title={t.piiTitle}
      chips={[
        { label: t.mask, body: t.maskBody },
        { label: t.priv, body: t.privBody },
        { label: t.sand, body: t.sandBody },
      ]}
    />
  );
}

export function GovernanceArt() {
  const t = copy[useLocale().locale];
  return (
    <StudyArt
      file="day5-governance.jpg"
      alt={t.govAlt}
      kicker={t.govKicker}
      title={t.govTitle}
      chips={[{ label: t.fairP }, { label: t.explain }, { label: t.who }, { label: t.law }]}
    />
  );
}
