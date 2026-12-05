import type { TableOfContentsItem } from "@/types/tutorial";

interface TableOfContentsProps {
  items: TableOfContentsItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) return null;

  return (
    <nav className="mobile-table-of-contents" aria-label="On this page">
      <strong>On this page</strong>
      {items.map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}
    </nav>
  );
}
