import type { SidebarGroup } from "@/types/navigation";
import SidebarLink from "./SidebarLink";

interface SidebarSectionProps {
  group: SidebarGroup;
  activeSlug: string;
}

export default function SidebarSection({ group, activeSlug }: SidebarSectionProps) {
  return (
    <details className="tutorial-sidebar-section" open>
      <summary>{group.title}</summary>
      <div className="tutorial-sidebar-items">
        {group.items.map((item) => (
          <div className="tutorial-sidebar-item-wrap" key={item.slug ?? item.label}>
            <SidebarLink item={item} activeSlug={activeSlug} />
          </div>
        ))}
      </div>
    </details>
  );
}
