import Link from "next/link";
import type { SidebarLinkItem } from "@/types/navigation";

function containsActiveItem(item: SidebarLinkItem, activeSlug: string): boolean {
  return (
    item.slug === activeSlug ||
    Boolean("children" in item && item.children?.some((child) => containsActiveItem(child, activeSlug)))
  );
}

interface SidebarLinkProps {
  item: SidebarLinkItem;
  activeSlug: string;
  depth?: number;
}

export default function SidebarLink({ item, activeSlug, depth = 0 }: SidebarLinkProps) {
  const children = item.children ?? [];
  const active = item.slug === activeSlug;
  const indentation = `${6 + depth * 13}px`;

  if (children.length > 0) {
    return (
      <details className="tutorial-sidebar-nested" open={containsActiveItem(item, activeSlug)}>
        <summary style={{ paddingLeft: indentation }}>
          <span>{item.label}</span>
          <span className="sidebar-count">{children.length}</span>
        </summary>
        <div className="tutorial-sidebar-nested-items">
          {item.href ? (
            <Link
              aria-current={active ? "page" : undefined}
              className={`tutorial-sidebar-link${active ? " is-active" : ""}`}
              href={item.href}
              style={{ paddingLeft: `${6 + (depth + 1) * 13}px` }}
            >
              {item.label} overview
            </Link>
          ) : null}
          {children.map((child) => (
            <SidebarLink
              activeSlug={activeSlug}
              depth={depth + 1}
              item={child}
              key={child.slug ?? child.label}
            />
          ))}
        </div>
      </details>
    );
  }

  if (item.comingSoon || !item.href) {
    return (
      <span
        className="tutorial-sidebar-link is-upcoming"
        aria-disabled="true"
        style={{ paddingLeft: indentation }}
      >
        <span>{item.label}</span>
        <span className="sidebar-coming-soon">Soon</span>
      </span>
    );
  }

  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={`tutorial-sidebar-link${active ? " is-active" : ""}`}
      href={item.href}
      style={{ paddingLeft: indentation }}
    >
      <span>{item.label}</span>
    </Link>
  );
}
