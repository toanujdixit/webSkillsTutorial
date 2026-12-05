import type { SubjectConfig } from "@/types/navigation";
import { getNextLesson } from "@/lib/tutorial-navigation";
import Callout from "./Callout";
import MainContent from "./MainContent";

interface ComingSoonIntroductionContentProps {
  subject: SubjectConfig;
}

export default function ComingSoonIntroductionContent({
  subject,
}: ComingSoonIntroductionContentProps) {
  return (
    <MainContent
      breadcrumbs={[
        { label: subject.label, href: `/${subject.slug}/introduction` },
        { label: "Introduction" },
      ]}
      description={subject.description}
      subject={subject.label}
      tableOfContents={[]}
      title={`${subject.label} tutorials are on the way`}
      next={getNextLesson(subject, "introduction")}
    >
      <section className="coming-soon-content">
        <p>
          We&apos;re preparing a practical, beginner-friendly introduction to {subject.label}. The
          shared lesson layout and navigation are ready for this subject.
        </p>
        <Callout title="A learning path in progress">
          This first preview includes a complete HTML introduction. More {subject.label} lessons
          will be added soon.
        </Callout>
      </section>
    </MainContent>
  );
}
