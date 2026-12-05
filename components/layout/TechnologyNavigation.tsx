import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { technologyNavigation } from "@/config/site-navigation";
import type { SubjectSlug } from "@/types/navigation";

interface TechnologyNavigationProps {
  activeSubject?: SubjectSlug;
}

export default function TechnologyNavigation({
  activeSubject,
}: TechnologyNavigationProps) {
  return (
    <nav className="technology-navigation" aria-label="Technology tutorials">
      <div className="technology-navigation-list">
        {technologyNavigation.map((technology) => (
          <Link
            aria-current={technology.slug === activeSubject ? "page" : undefined}
            className={
              technology.slug === activeSubject
                ? "technology-navigation-link is-active"
                : "technology-navigation-link"
            }
            href={technology.href}
            key={technology.slug}
          >
            {technology.label}
          </Link>
        ))}
      </div>
      <span className="technology-scroll-hint" aria-hidden="true"><ChevronRight size={16} /></span>
    </nav>
  );
}
