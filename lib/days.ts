export type DayId =
  | "day1"
  | "day2"
  | "day3"
  | "day4"
  | "day5"
  | "day6"
  | "day7"
  | "day8"
  | "day9"
  | "day10";

export const DAY_IDS: DayId[] = [
  "day1",
  "day2",
  "day3",
  "day4",
  "day5",
  "day6",
  "day7",
  "day8",
  "day9",
  "day10",
];

export function dayHref(day: DayId) {
  if (day === "day1") return "/";
  return `/day/${day.replace("day", "")}`;
}

export function dayNumber(day: DayId) {
  return Number(day.replace("day", ""));
}
