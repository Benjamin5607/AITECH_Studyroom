"use client";

import { StudyArt } from "@/components/study-figure";
import { useLocale } from "@/lib/locale";

const copy = {
  ko: {
    injectKicker: "PROMPT INJECTION",
    injectTitle: "직접 귓속말 vs 편지 속 쪽지",
    injectAlt: "후드 차림이 경비 로봇에게 직접 속삭이고, 다른 로봇은 봉투 속 붉은 편지를 읽는 그림",
    direct: "직접",
    directBody: "채팅창에 대놓고 속임",
    indirect: "간접",
    indirectBody: "문서·메일 속에 숨은 명령",
    cousinKicker: "LOOK-ALIKES",
    cousinTitle: "탈옥 · 오염 · 유출",
    cousinAlt: "영화 촬영으로 로봇을 속이고, 썩은 사과가 교과서에 있고, 비밀 서류가 채팅 밖으로 새는 그림",
    jail: "탈옥",
    jailBody: "역할극으로 울타리 뚫기",
    poison: "데이터 오염",
    poisonBody: "교과서에 독을 섞음",
    leak: "정보 유출",
    leakBody: "비밀이 대답 밖으로",
    shieldKicker: "FOUR SHIELDS",
    shieldTitle: "검색대 · 열쇠 하나 · 분리 · 사람 확인",
    shieldAlt: "로봇 주위에 검색대, 열쇠, 울타리, 확인 버튼 방패가 있는 그림",
    filter: "필터",
    filterBody: "입구·출구 검색대",
    least: "최소 권한",
    leastBody: "필요한 열쇠만",
    split: "명령/데이터 분리",
    splitBody: "쪽지 명령은 무시",
    hitl: "HITL",
    hitlBody: "위험 작업은 사람 확인",
  },
  en: {
    injectKicker: "PROMPT INJECTION",
    injectTitle: "A whisper vs a note in the letter",
    injectAlt: "A hooded person whispers to a guard robot while another robot reads a glowing letter inside an envelope",
    direct: "Direct",
    directBody: "Tricked in the chat box",
    indirect: "Indirect",
    indirectBody: "Command hidden in a document",
    cousinKicker: "LOOK-ALIKES",
    cousinTitle: "Jailbreak · poison · leakage",
    cousinAlt: "A film set tricks a robot, rotten apples stain a textbook, and secret papers spill from a chat window",
    jail: "Jailbreak",
    jailBody: "Role-play through the fence",
    poison: "Poisoning",
    poisonBody: "Bad data in the textbook",
    leak: "Leakage",
    leakBody: "Secrets spill into answers",
    shieldKicker: "FOUR SHIELDS",
    shieldTitle: "Gate · one key · fence · human confirm",
    shieldAlt: "A robot surrounded by shields: a scanner, a key, a fence, and a confirm button",
    filter: "Filters",
    filterBody: "Scan in and out",
    least: "Least privilege",
    leastBody: "Only the needed key",
    split: "Separate data",
    splitBody: "Ignore hidden orders",
    hitl: "HITL",
    hitlBody: "A person confirms risk",
  },
} as const;

export function InjectionHero() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <StudyArt
      file="day4-injection.jpg"
      alt={t.injectAlt}
      kicker={t.injectKicker}
      title={t.injectTitle}
      chips={[
        { label: t.direct, body: t.directBody },
        { label: t.indirect, body: t.indirectBody },
      ]}
    />
  );
}

export function CousinAttacks() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <StudyArt
      file="day4-cousins.jpg"
      alt={t.cousinAlt}
      kicker={t.cousinKicker}
      title={t.cousinTitle}
      chips={[
        { label: t.jail, body: t.jailBody },
        { label: t.poison, body: t.poisonBody },
        { label: t.leak, body: t.leakBody },
      ]}
    />
  );
}

export function ShieldWall() {
  const { locale } = useLocale();
  const t = copy[locale];
  return (
    <StudyArt
      file="day4-shields.jpg"
      alt={t.shieldAlt}
      kicker={t.shieldKicker}
      title={t.shieldTitle}
      chips={[
        { label: t.filter, body: t.filterBody },
        { label: t.least, body: t.leastBody },
        { label: t.split, body: t.splitBody },
        { label: t.hitl, body: t.hitlBody },
      ]}
    />
  );
}
