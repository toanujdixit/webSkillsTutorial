import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import TutorialLayout from "@/components/layout/TutorialLayout";
import { getSubject } from "@/data/tutorials/navigation";

interface SubjectLayoutProps {
  children: ReactNode;
  params: Promise<{ subject: string }>;
}

async function SubjectLayoutContent({
  children,
  params,
}: SubjectLayoutProps) {
  const { subject: subjectSlug } = await params;
  const subject = getSubject(subjectSlug);
  if (!subject) notFound();

  return (
    <TutorialLayout
      subject={subject}
    >
      {children}
    </TutorialLayout>
  );
}

export default function SubjectLayout(props: SubjectLayoutProps) {
  return (
    <Suspense fallback={<div className="learning-shell-loading" role="status">Loading learning path...</div>}>
      <SubjectLayoutContent {...props} />
    </Suspense>
  );
}
