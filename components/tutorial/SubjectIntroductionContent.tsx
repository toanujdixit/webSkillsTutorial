import type { ComponentType } from "react";
import type { SubjectConfig, SubjectSlug } from "@/types/navigation";
import ComingSoonIntroductionContent from "./ComingSoonIntroductionContent";
import HtmlIntroductionContent from "./HtmlIntroductionContent";

interface SubjectIntroductionContentProps {
  subject: SubjectConfig;
}

const introductionContentBySubject: Partial<
  Record<SubjectSlug, ComponentType<SubjectIntroductionContentProps>>
> = {
  html: HtmlIntroductionContent,
};

export default function SubjectIntroductionContent({
  subject,
}: SubjectIntroductionContentProps) {
  const IntroductionContent =
    introductionContentBySubject[subject.slug] ?? ComingSoonIntroductionContent;

  return <IntroductionContent subject={subject} />;
}
