import { ComingSoon } from "@/components/coming-soon";
import { StudyApp } from "@/components/study-app";

export default function Page() {
  return (
    <StudyApp day="day2">
      <ComingSoon day="day2" />
    </StudyApp>
  );
}
