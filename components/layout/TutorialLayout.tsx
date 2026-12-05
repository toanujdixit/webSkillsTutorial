import type { ReactNode } from "react";
import type { SubjectConfig } from "@/types/navigation";
import SiteHeader from "./SiteHeader";
import TechnologyNavigation from "./TechnologyNavigation";
import TutorialSidebar from "./TutorialSidebar";
import RightSidebar from "./RightSidebar";

interface TutorialLayoutProps {
  subject: SubjectConfig;
  children: ReactNode;
}

export default function TutorialLayout({
  subject,
  children,
}: TutorialLayoutProps) {
  const showPythonPlayground = subject.slug === "python";
  const rightSidebar = subject.rightSidebar;

  return (
    <div className="learning-app">
      <SiteHeader />
      <TechnologyNavigation activeSubject={subject.slug} />
      <div
        className={[
          "tutorial-workspace",
          !rightSidebar && !showPythonPlayground ? " without-right-sidebar" : "",
          showPythonPlayground ? " has-python-playground" : "",
        ].join("")}
      >
        <TutorialSidebar subject={subject} />
        {children}
        {rightSidebar || showPythonPlayground ? (
          <RightSidebar
            {...(rightSidebar ?? {})}
            showPythonPlayground={showPythonPlayground}
          />
        ) : null}
      </div>
    </div>
  );
}
