"use client";

import { usePathname } from "next/navigation";
import type { SubjectConfig } from "@/types/navigation";
import MobileNavigation from "./MobileNavigation";
import SidebarSection from "./SidebarSection";

interface TutorialSidebarProps {
  subject: SubjectConfig;
}

function SidebarContents({ subject, activeSlug }: TutorialSidebarProps & { activeSlug: string }) {
  return (
    <div className="tutorial-sidebar-content">
      <div className="tutorial-sidebar-heading">
        <span className={`subject-icon subject-${subject.slug}`} aria-hidden="true">
          {subject.label.slice(0, 2)}
        </span>
        <div>
          <strong>{subject.label} Tutorial</strong>
          <span>{subject.description}</span>
        </div>
      </div>
      {subject.navigation.map((group) => (
        <SidebarSection activeSlug={activeSlug} group={group} key={group.title} />
      ))}
    </div>
  );
}

export default function TutorialSidebar(props: TutorialSidebarProps) {
  const activeSlug = usePathname().split("/").pop() ?? "";

  return (
    <>
      <aside className="tutorial-sidebar" aria-label={`${props.subject.label} lesson navigation`}>
        <SidebarContents {...props} activeSlug={activeSlug} />
      </aside>
      <MobileNavigation subjectLabel={props.subject.label}>
        <SidebarContents {...props} activeSlug={activeSlug} />
      </MobileNavigation>
    </>
  );
}
