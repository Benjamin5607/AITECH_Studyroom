import { ComingSoon } from "@/components/coming-soon";
import { StudyApp } from "@/components/study-app";

export default function Page() {
  return (
    <StudyApp day="day3">
      <ComingSoon day="day3" />
    </StudyApp>
  );
}
