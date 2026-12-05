import type { ReactNode } from "react";

interface MobileNavigationProps {
  subjectLabel: string;
  children: ReactNode;
}

export default function MobileNavigation({
  subjectLabel,
  children,
}: MobileNavigationProps) {
  return (
    <details className="mobile-tutorial-navigation">
      <summary>Browse {subjectLabel} lessons</summary>
      {children}
    </details>
  );
}
