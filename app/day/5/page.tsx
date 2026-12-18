import { ComingSoon } from "@/components/coming-soon";
import { StudyApp } from "@/components/study-app";

export default function Page() {
  return (
    <StudyApp day="day5">
      <ComingSoon day="day5" />
    </StudyApp>
  );
}
